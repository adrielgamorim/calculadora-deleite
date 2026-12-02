import type { PriceRow } from "@models/Price";
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { RiFileExcel2Line, RiBookOpenLine, RiFlaskLine } from "react-icons/ri";
import { Loading } from "@components/Loading";
import { Button } from "@components/atoms/Button";
import { useColumnSort } from "@hooks/useColumnSort";
import { useColumnVisibility } from "@hooks/useColumnVisibility";
import { ColumnFilterMenu } from "@components/ColumnFilterMenu";
import { PriceSimulator } from "@components/PriceSimulator";
import { useToastContext } from "@hooks/useToastContext";
import { useCatalog } from "@hooks/useCatalog";
import { helpers } from "@helpers/helpers";
import { calculateCakePrices, formatPrice, roundUpToCents, validateConfig } from "@domain/pricing";
import { toCsv } from "@domain/csv";
import styled from "styled-components";
import * as Page from "@components/PageLayout.styled";
import * as Table from "@components/table";

const columns: Array<{ key: keyof PriceRow; label: string }> = [
  { key: 'name', label: 'Nome' },
  { key: 'sizeName', label: 'Tamanho' },
  { key: 'ingredientsCost', label: 'Custo ingredientes' },
  { key: 'indirectCost', label: 'Custos indiretos' },
  { key: 'base', label: 'Custo total' },
  { key: 'baseWithPackaging', label: 'Custo com embalagem' },
  { key: 'baseSlice', label: 'Custo Fatia' },
  { key: 'baseSliceWithPackaging', label: 'Custo Fatia com embalagem' },
  { key: 'converted', label: 'Preço Bolo convertido' },
  { key: 'convertedWithPackaging', label: 'Preço convertido com embalagem' },
  { key: 'convertedSlice', label: 'Preço Fatia convertido' },
  { key: 'convertedSliceWithPackaging', label: 'Preço Fatia convertido com embalagem' },
  { key: 'sellingBasePrice', label: 'Preço Bolo praticado' },
  { key: 'sellingSlicePrice', label: 'Preço Fatia praticado' },
  { key: 'profitBase', label: 'Lucro Bolo' },
  { key: 'profitSlice', label: 'Lucro Fatia' },
  { key: 'ifoodSellingBasePrice', label: 'Preço Bolo Ifood' },
  { key: 'ifoodSellingSlicePrice', label: 'Preço Fatia Ifood' },
  { key: 'ifoodProfitBase', label: 'Lucro Bolo Ifood' },
  { key: 'ifoodProfitSlice', label: 'Lucro Fatia Ifood' },
];

// Columns visible by default (hide intermediate calculation columns)
const defaultVisibleColumns = [
  'name',
  'sizeName',
  'base',
  'sellingBasePrice',
  'sellingSlicePrice',
  'profitBase',
  'ifoodSellingBasePrice',
  'ifoodSellingSlicePrice',
];

/**
 * On narrow screens each row becomes a card: the first column (name) is the card title and
 * the other cells show "label: value", instead of a wide table with horizontal scrolling.
 */
const ResponsiveTable = styled.div`
  @media (max-width: 640px) {
    width: 100%;
    padding: 0;
    background: transparent;
    box-shadow: none;

    table, tbody, tr, td { display: block; width: 100%; }
    thead { display: none; }

    tr {
      margin-bottom: ${props => props.theme.spacing.sm};
      padding: ${props => props.theme.spacing.sm} ${props => props.theme.spacing.md};
      border: 1px solid ${props => props.theme.colors.border};
      border-radius: 8px;
      background: ${props => props.theme.colors.surface};
    }

    td {
      display: flex;
      justify-content: space-between;
      gap: ${props => props.theme.spacing.md};
      padding: 2px 0;
      border: none;
      text-align: right;
    }

    td::before {
      content: attr(data-label);
      text-align: left;
      opacity: 0.75;
    }

    td:first-child {
      font-weight: 600;
      text-align: left;
      &::before { content: none; }
    }
  }
`;

/** Sorting control for the card layout (the table header with sort buttons is hidden there) */
const MobileSort = styled.div`
  display: none;

  @media (max-width: 640px) {
    display: flex;
    align-items: center;
    gap: ${props => props.theme.spacing.sm};
    margin-bottom: ${props => props.theme.spacing.sm};
  }
`;

const columnFilterOptions = columns.map(c => ({ key: c.key, label: c.label }));
const columnKeys: string[] = columns.map(c => c.key);

function formatCell(row: PriceRow, key: keyof PriceRow): string {
  if (key === "name" || key === "sizeName" || key === "id") return row[key];
  return `R$ ${formatPrice(row[key])}`;
}

export function DashboardCalculator() {
  const { cakes, ingredients, bundles, sizesById, config, isLoading: loading, error: loadError } = useCatalog();
  const [showSimulator, setShowSimulator] = useState(false);
  const toast = useToastContext();

  const { visibleColumns, toggleColumn, isColumnVisible } = useColumnVisibility(defaultVisibleColumns, "calculator.columns", columnKeys);

  const configErrors = useMemo(() => validateConfig(config), [config]);

  const prices: PriceRow[] = useMemo(() => {
    if (configErrors.length > 0) return [];

    return cakes.flatMap(cake => {
      const size = sizesById.get(cake.frame);
      if (!size) return [];
      try {
        return [{ id: cake.id!, name: cake.name, sizeName: size.name, ...calculateCakePrices(cake, config, size) }];
      } catch (err) {
        console.error(`Erro ao calcular o bolo "${cake.name}":`, err);
        return [];
      }
    });
  }, [cakes, config, configErrors, sizesById]);

  const skippedCakes = cakes.length - prices.length;

  useEffect(() => {
    if (configErrors.length > 0) {
      toast.error("Configurações inválidas. Revise-as no menu Configurações.");
    }
  }, [configErrors, toast]);

  useEffect(() => {
    if (configErrors.length === 0 && skippedCakes > 0) {
      toast.error(`${skippedCakes} bolo(s) não puderam ser calculados (tamanho inválido ou removido).`);
    }
  }, [skippedCakes, configErrors, toast]);

  const { data, sortColumn, sortDirection, handleSort } = useColumnSort<PriceRow>(prices);
  const shownColumns = columns.filter(col => isColumnVisible(col.key));

  function exportCsv() {
    const csvColumns = shownColumns;
    const csv = toCsv(
      csvColumns.map(c => c.label),
      data.map(row => csvColumns.map(c => (c.key === "name" || c.key === "sizeName" || c.key === "id" ? row[c.key] : roundUpToCents(row[c.key]))))
    );
    helpers.downloadTextFile(`precos-${new Date().toISOString().slice(0, 10)}.csv`, csv, "text/csv;charset=utf-8");
  }

  function renderContent() {
    if (loading) return <Loading />;

    if (loadError) {
      return <Page.EmptyState>Erro ao carregar os dados da calculadora. Recarregue a página.</Page.EmptyState>;
    }

    if (configErrors.length > 0) {
      return (
        <Page.EmptyState>
          Não é possível calcular os preços: {configErrors.join(" ")}
        </Page.EmptyState>
      );
    }

    if (prices.length === 0) {
      return <Page.EmptyState>Nenhum bolo encontrado.</Page.EmptyState>;
    }

    return (
      <ResponsiveTable as={Table.TableContainer}>
        <table>
          <thead>
            <Table.TableRow>
              {shownColumns.map(col => (
                <Table.TableHeader
                  key={col.key}
                  column={{ key: col.key, label: col.label }}
                  sortColumn={sortColumn}
                  sortDirection={sortDirection}
                  onSort={handleSort}
                />
              ))}
            </Table.TableRow>
          </thead>
          <tbody>
            {data.map(row => (
              <Table.TableRow key={row.id}>
                {shownColumns.map(col => (
                  <td key={col.key} data-label={col.label}>{formatCell(row, col.key)}</td>
                ))}
              </Table.TableRow>
            ))}
          </tbody>
        </table>
      </ResponsiveTable>
    );
  }

  return (
    <Page.PageContainer>
      <Page.PageHeader>
        <Page.PageTitle>Calculadora</Page.PageTitle>

        <Page.PageActions>
          <Button variant="secondary" onClick={() => setShowSimulator(v => !v)} disabled={prices.length === 0}>
            <RiFlaskLine size={18} />
            Simular preço
          </Button>
          <Button variant="secondary" onClick={exportCsv} disabled={prices.length === 0}>
            <RiFileExcel2Line size={18} />
            Exportar CSV
          </Button>
          <Link to="/cardapio">
            <Button variant="secondary" tabIndex={-1}>
              <RiBookOpenLine size={18} />
              Cardápio
            </Button>
          </Link>
          <ColumnFilterMenu
            columns={columnFilterOptions}
            visibleColumns={visibleColumns}
            onToggle={toggleColumn}
          />
        </Page.PageActions>
      </Page.PageHeader>

      {prices.length > 0 && (
        <MobileSort>
          <label htmlFor="calc-sort">Ordenar por</label>
          <select
            id="calc-sort"
            value={(sortColumn as string | null) ?? ""}
            onChange={e => e.target.value && handleSort(e.target.value as keyof PriceRow)}
          >
            <option value="">Padrão</option>
            {shownColumns.map(col => <option key={col.key} value={col.key}>{col.label}</option>)}
          </select>
          {sortColumn && (
            <button type="button" onClick={() => handleSort(sortColumn)} aria-label="Inverter ordem">
              {sortDirection === "ascending" ? "↑ crescente" : "↓ decrescente"}
            </button>
          )}
        </MobileSort>
      )}

      {showSimulator && prices.length > 0 && (
        <PriceSimulator
          cakes={cakes}
          ingredients={ingredients}
          bundles={bundles}
          sizesById={sizesById}
          config={config}
        />
      )}

      {renderContent()}
    </Page.PageContainer>
  );
}
