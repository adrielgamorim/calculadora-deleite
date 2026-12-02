import { useState, useRef } from "react";
import type { Config as ConfigModel, RoundingStrategy } from "@models/Config";
import { addDocument, updateDocument } from "@requests/requests";
import { Endpoints } from "@data/Endpoints";
import { helpers } from "@helpers/helpers";
import { DEFAULT_CONFIG, markupMultiplier, validateConfig } from "@domain/pricing";
import { useQueryClient } from "@tanstack/react-query";
import { queryKeys, useConfigQuery } from "@hooks/useCatalog";
import { useToastContext } from "@hooks/useToastContext";
import { Modal } from "@components/Modal";
import { FormGroup } from "@components/form/FormGroup";
import { Label } from "@components/form/Label";
import { HelperText } from "@components/form/FormText";
import { FormActions } from "@components/form/FormActions";
import { Input } from "@components/atoms/Input";
import { Select } from "@components/atoms/Select";
import { Button } from "@components/atoms/Button";
import { DataMigration } from "@components/DataMigration";

interface ConfigModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type NumericField =
  | "conversionRate" | "ifoodTax" | "slicePackagingPrice"
  | "laborCostPerHour" | "overheadPercentage" | "wastePercentage" | "priceStaleDays";

const NUMERIC_FIELDS: Array<{ field: NumericField; label: string; placeholder: string; help?: string }> = [
  {
    field: "conversionRate",
    label: "Custo sobre o preço / CMV (%)",
    placeholder: "Ex: 33,33",
    help: "Quanto do preço de venda é custo. Ex.: 33,33 → preço = custo × 3 (100 = sem margem).",
  },
  {
    field: "ifoodTax",
    label: "Taxa do iFood (%)",
    placeholder: "Ex: 27",
    help: "Comissão da plataforma sobre o preço final. O preço é ajustado para você receber o valor praticado.",
  },
  { field: "slicePackagingPrice", label: "Embalagem fatia (R$)", placeholder: "Ex: 1,50", help: "Embalagens dos bolos inteiros ficam em Tamanhos." },
  {
    field: "laborCostPerHour",
    label: "Mão de obra (R$/hora)",
    placeholder: "Ex: 25",
    help: "Multiplicado pelo tempo de preparo de cada bolo. 0 = não considerar.",
  },
  { field: "overheadPercentage", label: "Gás/energia (% dos ingredientes)", placeholder: "Ex: 10" },
  { field: "wastePercentage", label: "Perdas (% dos ingredientes)", placeholder: "Ex: 5" },
  { field: "priceStaleDays", label: "Preço desatualizado após (dias)", placeholder: "Ex: 90" },
];

type FormData = Record<NumericField, string> & { roundingStrategy: RoundingStrategy };

function toInput(value: number | undefined): string {
  return value === undefined ? "" : String(value).replace(".", ",");
}

export function ConfigModal({ isOpen, onClose }: ConfigModalProps) {
  const [savedConfig, setSavedConfig] = useState<ConfigModel>(DEFAULT_CONFIG);
  const [formData, setFormData] = useState<FormData | null>(null);
  const [saving, setSaving] = useState(false);
  const savingRef = useRef(false);
  const toast = useToastContext();
  const queryClient = useQueryClient();
  const { data: currentConfig } = useConfigQuery();

  // Load the saved config into the form when the modal opens (or the config arrives/changes
  // while open). Adjusted during render instead of in an effect (no extra render pass).
  const source = isOpen ? currentConfig ?? null : null;
  const [loadedFrom, setLoadedFrom] = useState<ConfigModel | null>(null);
  if (source !== loadedFrom) {
    setLoadedFrom(source);
    if (source) {
      const config = { ...DEFAULT_CONFIG, ...source };
      setSavedConfig(config);
      setFormData({
        ...Object.fromEntries(NUMERIC_FIELDS.map(({ field }) => [field, toInput(config[field])])) as Record<NumericField, string>,
        roundingStrategy: config.roundingStrategy,
      });
    }
  }

  async function handleSave() {
    // A second click while saving would create a second config document (no id yet)
    // (a ref, so two clicks before the next render are also caught)
    if (!formData || savingRef.current) return;

    const newConfig: ConfigModel = { ...savedConfig, roundingStrategy: formData.roundingStrategy };
    const invalid: string[] = [];
    for (const { field, label } of NUMERIC_FIELDS) {
      const value = helpers.parseDecimal(formData[field] || "0");
      if (Number.isNaN(value)) invalid.push(`${label}: valor inválido.`);
      else newConfig[field] = value;
    }

    const errors = invalid.length > 0 ? invalid : validateConfig(newConfig);
    if (errors.length > 0) {
      errors.forEach(message => toast.error(message));
      return;
    }

    savingRef.current = true;
    setSaving(true);
    try {
      const { id, ...data } = newConfig;
      if (savedConfig.id) {
        await updateDocument(Endpoints.config, savedConfig.id, data);
      } else {
        await addDocument(Endpoints.config, data);
      }
      await queryClient.invalidateQueries({ queryKey: queryKeys.config });
    } catch (err) {
      console.error(err);
      toast.error("Erro ao salvar as configurações.");
      return;
    } finally {
      savingRef.current = false;
      setSaving(false);
    }

    toast.success("Configurações salvas com sucesso!");
    onClose();
  }

  const multiplier = formData ? markupMultiplier(helpers.parseDecimal(formData.conversionRate || "0")) : 0;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="⚙️ Configurações" size="medium">
      {formData && (
        <form onSubmit={(e) => { e.preventDefault(); void handleSave(); }}>
          {NUMERIC_FIELDS.map(({ field, label, placeholder, help }) => (
            <FormGroup horizontal key={field}>
              <Label htmlFor={`config-${field}`}>{label}</Label>
              <Input
                type="text"
                id={`config-${field}`}
                value={formData[field]}
                onChange={(e) => setFormData({ ...formData, [field]: e.target.value })}
                placeholder={placeholder}
              />
              {help && <HelperText>{help}</HelperText>}
              {field === "conversionRate" && multiplier > 0 && Number.isFinite(multiplier) && (
                <HelperText>Equivale a multiplicar o custo por {multiplier.toFixed(2).replace(".", ",")}.</HelperText>
              )}
            </FormGroup>
          ))}

          <FormGroup horizontal>
            <Label htmlFor="rounding-strategy">Estratégia de arredondamento</Label>
            <Select
              id="rounding-strategy"
              value={formData.roundingStrategy}
              onChange={(e) => setFormData({ ...formData, roundingStrategy: e.target.value as RoundingStrategy })}
            >
              <option value="none">Nenhum</option>
              <option value="to_90">Próximo ,90</option>
              <option value="to_50">Próximo ,50</option>
              <option value="to_integer">Próximo inteiro</option>
            </Select>
            <HelperText>Os preços finais são sempre arredondados para cima</HelperText>
          </FormGroup>

          <HelperText>
            Custos indiretos entram no custo antes da margem. Se o seu CMV atual já cobre esses custos
            (ex.: ×3), aumente o CMV (reduzindo o multiplicador) ao lançá-los aqui, para não cobrar duas vezes.
          </HelperText>

          <FormActions>
            <Button type="button" onClick={onClose} variant="secondary">
              Cancelar
            </Button>
            <Button type="submit" variant="primary" disabled={saving}>
              {saving ? "Salvando..." : "Salvar Configurações"}
            </Button>
          </FormActions>
        </form>
      )}

      <DataMigration />
    </Modal>
  );
}
