import type { Price } from "@models/Price";
import { helpers } from "@helpers/helpers";
import { useEffect, useMemo } from "react";
import { Loading } from "@components/Loading";
import { useCatalog, useConfigQuery } from "@hooks/useCatalog";
import { useColumnSort } from "@hooks/useColumnSort";
import { useColumnVisibility } from "@hooks/useColumnVisibility";
import { ColumnFilterMenu } from "@components/ColumnFilterMenu";
import { useToastContext } from "@hooks/useToastContext";
import { calculateCakePrices, formatPrice, validateConfig } from "@domain/pricing";
import * as Page from "@components/PageLayout.styled";
import * as Table from "@components/table";

const columns: Array<{ key: keyof Price; label: string }> = [
  { key: 'name', label: 'Nome' },
  { key: 'base', label: 'Preço base' },
  { key: 'baseWithPackaging', label: 'Preço com embalagem' },
  { key: 'baseSlice', label: 'Preço base Fatia' },
  { key: 'baseSliceWithPackaging', label: 'Preço Fatia com embalagem' },
  { key: 'converted', label: 'Preço Bolo convertido' },
  { key: 'convertedWithPackaging', label: 'Preço convertido com embalagem' },
  { key: 'convertedSlice', label: 'Preço Fatia convertido' },
  { key: 'convertedSliceWithPackaging', label: 'Preço Fatia convertido com embalagem' },
  { key: 'sellingBasePrice', label: 'Preço Bolo praticado' },
  { key: 'sellingSlicePrice', label: 'Preço Fatia praticado' },
  { key: 'ifoodSellingBasePrice', label: 'Preço Bolo Ifood' },
  { key: 'ifoodSellingSlicePrice', label: 'Preço Fatia Ifood' },
];

// Columns visible by default (hide intermediate calculation columns)
const defaultVisibleColumns = [
  'name',
  'base',
  'baseSlice',
  'converted',
  'convertedSlice',
  'sellingBasePrice',
  'sellingSlicePrice',
  'ifoodSellingBasePrice',
  'ifoodSellingSlicePrice'
];

const columnFilterOptions = columns.map(c => ({ key: c.key as string, label: c.label }));

export function DashboardCalculator() {
  const { cakes, isLoading: catalogLoading, error: catalogError } = useCatalog();
  const { data: config, isPending: configLoading, error: configError } = useConfigQuery();
  const loading = catalogLoading || configLoading;
  const loadError = catalogError ?? configError;
  const toast = useToastContext();

  const { visibleColumns, toggleColumn, isColumnVisible } = useColumnVisibility(
    defaultVisibleColumns
  );

  const configErrors = useMemo(() => (config ? validateConfig(config) : []), [config]);

  const prices: Price[] = useMemo(() => {
    if (!config || configErrors.length > 0) return [];

    return cakes.flatMap(cake => {
      try {
        const p = calculateCakePrices(cake, config);
        // Get frame size number only (remove "cm" suffix)
        const frameSize = helpers.getFrameName(cake.frame).replace('cm', '');

        return [{
          id: cake.id!,
          name: `${cake.name} - Aro ${frameSize}`,
          base: formatPrice(p.base),
          baseWithPackaging: formatPrice(p.baseWithPackaging),
          baseSlice: formatPrice(p.baseSlice),
          baseSliceWithPackaging: formatPrice(p.baseSliceWithPackaging),
          converted: formatPrice(p.converted),
          convertedWithPackaging: formatPrice(p.convertedWithPackaging),
          convertedSlice: formatPrice(p.convertedSlice),
          convertedSliceWithPackaging: formatPrice(p.convertedSliceWithPackaging),
          sellingBasePrice: formatPrice(p.sellingBasePrice),
          sellingSlicePrice: formatPrice(p.sellingSlicePrice),
          ifoodSellingBasePrice: formatPrice(p.ifoodSellingBasePrice),
          ifoodSellingSlicePrice: formatPrice(p.ifoodSellingSlicePrice),
        }];
      } catch (err) {
        console.error(`Erro ao calcular o bolo "${cake.name}":`, err);
        return [];
      }
    });
  }, [cakes, config, configErrors]);

  const skippedCakes = cakes.length - prices.length;

  useEffect(() => {
    if (configErrors.length > 0) {
      toast.error("Configurações inválidas. Revise-as no menu Configurações.");
    }
  }, [configErrors, toast]);

  useEffect(() => {
    if (configErrors.length === 0 && skippedCakes > 0) {
      toast.error(`${skippedCakes} bolo(s) não puderam ser calculados (tamanho inválido).`);
    }
  }, [skippedCakes, configErrors, toast]);

  const { data, sortColumn, sortDirection, handleSort } = useColumnSort<Price>(prices);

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
              {columns.filter(col => isColumnVisible(col.key as string)).map(col => (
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
            {data.map(priceTable => (
              <Table.TableRow key={priceTable.id}>
                {columns.filter(col => isColumnVisible(col.key as string)).map(col => (
                  <td key={col.key}>
                    {col.key === 'name' ? priceTable[col.key] : `R$ ${priceTable[col.key]}`}
                  </td>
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
          <ColumnFilterMenu
            columns={columnFilterOptions}
            visibleColumns={visibleColumns}
            onToggle={toggleColumn}
          />
        </Page.PageActions>
      </Page.PageHeader>

      {renderContent()}
    </Page.PageContainer>
  );
}
