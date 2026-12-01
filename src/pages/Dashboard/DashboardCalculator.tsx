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

const columnFilterOptions = columns.map(c => ({ key: c.key, label: c.label }));

function formatCell(row: PriceRow, key: keyof PriceRow): string {
  if (key === "name" || key === "sizeName" || key === "id") return row[key];
  return `R$ ${formatPrice(row[key])}`;
}

export function DashboardCalculator() {
  const { cakes, ingredients, bundles, sizesById, config, isLoading: loading, error: loadError } = useCatalog();
  const [showSimulator, setShowSimulator] = useState(false);
  const toast = useToastContext();

  const { visibleColumns, toggleColumn, isColumnVisible } = useColumnVisibility(defaultVisibleColumns);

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
      <Table.TableContainer>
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
                  <td key={col.key}>{formatCell(row, col.key)}</td>
                ))}
              </Table.TableRow>
            ))}
          </tbody>
        </table>
      </Table.TableContainer>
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
