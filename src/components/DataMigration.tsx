import { useState } from "react";
import styled from "styled-components";
import { useQueryClient } from "@tanstack/react-query";
import type { Bundle } from "@models/Bundle";
import type { Cake } from "@models/Cake";
import type { Ingredient } from "@models/Ingredient";
import type { Size } from "@models/Size";
import type { Config } from "@models/Config";
import { Endpoints } from "@data/Endpoints";
import { getDocuments, replaceDocuments } from "@requests/requests";
import { planMigration, type MigrationPlan } from "@domain/migration";
import { formatPrice } from "@domain/pricing";
import { toISODate } from "@domain/orders";
import { useToastContext } from "@hooks/useToastContext";
import { helpers } from "@helpers/helpers";
import { Button } from "@components/atoms/Button";
import { HelperText } from "@components/form/FormText";

const Section = styled.section`
  margin-top: ${props => props.theme.spacing.lg};
  padding-top: ${props => props.theme.spacing.md};
  border-top: 1px solid ${props => props.theme.colors.border};
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.spacing.sm};
`;

const List = styled.ul`
  max-height: 160px;
  overflow-y: auto;
  margin: 0;
  padding-left: ${props => props.theme.spacing.lg};
  font-size: ${props => props.theme.typography.fontSize.sm};
  color: ${props => props.theme.colors.textPrimary};
`;

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${props => props.theme.spacing.sm};
`;

/** Collections saved in the backup file (the access list stays in the console) */
const BACKUP_COLLECTIONS = [
  ["ingredients", Endpoints.ingredients],
  ["bundles", Endpoints.bundles],
  ["cakes", Endpoints.cakes],
  ["sizes", Endpoints.sizes],
  ["config", Endpoints.config],
  ["orders", Endpoints.orders],
  ["customers", Endpoints.customers],
] as const;

/**
 * Full backup, plus the migration tool that rewrites stored data in the current format (bundle recipes + per-cake overrides),
 * using the logged-in user's permissions. Requires downloading a backup first.
 */
export function DataMigration() {
  const [plan, setPlan] = useState<MigrationPlan | null>(null);
  const [backupDone, setBackupDone] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState(false);
  const toast = useToastContext();
  const queryClient = useQueryClient();

  async function check() {
    setBusy(true);
    try {
      const [ingredients, bundles, cakes, sizes, configs] = await Promise.all([
        getDocuments<Ingredient>(Endpoints.ingredients),
        getDocuments<Bundle>(Endpoints.bundles),
        getDocuments<Cake>(Endpoints.cakes),
        getDocuments<Size>(Endpoints.sizes),
        getDocuments<Config>(Endpoints.config),
      ]);
      const data = { ingredients, bundles, cakes, sizes, config: configs[0] ?? null };
      setPlan(planMigration(data));
      setConfirming(false);
    } catch (err) {
      console.error(err);
      toast.error("Erro ao verificar os dados.");
    } finally {
      setBusy(false);
    }
  }

  /** Every collection of the app (catalog, sales and customers) as one JSON file. */
  async function downloadBackup() {
    setBusy(true);
    try {
      const entries = await Promise.all(
        BACKUP_COLLECTIONS.map(async ([key, endpoint]) => [key, await getDocuments(endpoint)] as const)
      );
      const data: Record<string, unknown> = Object.fromEntries(entries);
      // Same shape as older backups: the single config document (or null)
      data.config = (data.config as unknown[])[0] ?? null;
      const json = JSON.stringify({ exportedAt: new Date().toISOString(), ...data }, null, 2);
      helpers.downloadTextFile(`backup-calculadora-deleite-${toISODate(new Date())}.json`, json, "application/json");
      setBackupDone(true);
    } catch (err) {
      console.error(err);
      toast.error("Erro ao gerar o backup.");
    } finally {
      setBusy(false);
    }
  }

  async function migrate() {
    if (!plan) return;
    setBusy(true);
    try {
      await replaceDocuments(plan.updates);
      await queryClient.invalidateQueries();
      toast.success(`${plan.updates.length} documento(s) migrado(s) com sucesso!`);
      // The data changed: a new migration needs a new backup
      setBackupDone(false);
      await check();
    } catch (err) {
      console.error(err);
      toast.error("Erro durante a migração. Os dados já gravados estão corretos; verifique e rode de novo.");
      setBusy(false);
    }
  }

  const count = (collection: string) => plan?.updates.filter(u => u.collection === collection).length ?? 0;

  return (
    <Section>
      <strong>Manutenção de dados</strong>
      <HelperText>
        Backup: baixa um arquivo JSON com todos os dados (ingredientes, conjuntos, bolos, tamanhos,
        configurações, vendas e clientes). Guarde-o fora do computador de vez em quando.
      </HelperText>
      <Actions>
        <Button type="button" variant="secondary" onClick={() => void downloadBackup()} disabled={busy}>
          Baixar backup completo (JSON)
        </Button>
      </Actions>
      <HelperText>
        Converte os dados antigos para o formato atual: cada conjunto passa a ter a receita-base
        (quantidade mais usada pelos bolos), cada bolo guarda só as quantidades ajustadas e os
        aros 15/25/35 viram tamanhos cadastrados (com as embalagens atuais).
      </HelperText>

      <Actions>
        <Button type="button" variant="secondary" onClick={check} disabled={busy}>
          {plan ? "Verificar de novo" : "Verificar dados"}
        </Button>
      </Actions>

      {plan && plan.updates.length === 0 && (
        <HelperText>✅ Os dados já estão no formato atual. Nada a migrar.</HelperText>
      )}

      {plan && plan.updates.length > 0 && (
        <>
          <HelperText>
            {plan.updates.length} documento(s) para atualizar: {count(Endpoints.ingredients)} ingrediente(s),{" "}
            {count(Endpoints.bundles)} conjunto(s), {count(Endpoints.cakes)} bolo(s), {count(Endpoints.sizes)} tamanho(s).
          </HelperText>

          {plan.costChanges.length > 0 ? (
            <>
              <strong>⚠ Custos que vão mudar (dados inconsistentes hoje):</strong>
              <List>
                {plan.costChanges.map((c, i) => (
                  <li key={i}>
                    {c.cakeName}: R$ {formatPrice(c.before)} → R$ {formatPrice(c.after)}
                  </li>
                ))}
              </List>
            </>
          ) : (
            <HelperText>O custo de todos os bolos continua o mesmo.</HelperText>
          )}

          {plan.warnings.length > 0 && (
            <>
              <strong>Avisos ({plan.warnings.length}):</strong>
              <List>
                {plan.warnings.map((w, i) => <li key={i}>{w}</li>)}
              </List>
            </>
          )}

          <Actions>
            <Button type="button" variant="secondary" onClick={() => void downloadBackup()} disabled={busy}>
              1. Baixar backup (JSON)
            </Button>
            {!confirming ? (
              <Button
                type="button"
                variant="primary"
                onClick={() => setConfirming(true)}
                disabled={!backupDone || busy}
                title={backupDone ? undefined : "Baixe o backup antes de migrar"}
              >
                2. Migrar {plan.updates.length} documento(s)
              </Button>
            ) : (
              <>
                <Button type="button" variant="danger" onClick={migrate} disabled={busy}>
                  {busy ? "Migrando..." : "Confirmar migração"}
                </Button>
                <Button type="button" variant="secondary" onClick={() => setConfirming(false)} disabled={busy}>
                  Cancelar
                </Button>
              </>
            )}
          </Actions>
        </>
      )}
    </Section>
  );
}
