import { useMemo, useState } from "react";
import styled from "styled-components";
import { RiPrinterLine } from "react-icons/ri";
import { Button } from "@components/atoms/Button";
import { Loading } from "@components/Loading";
import { useCatalog } from "@hooks/useCatalog";
import { calculateCakePrices, formatPrice, validateConfig } from "@domain/pricing";
import * as Page from "@components/PageLayout.styled";

const MenuSheet = styled.div`
  max-width: 720px;
  margin: 0 auto;
  font-size: 1.05rem;

  h2 {
    margin: ${props => props.theme.spacing.lg} 0 ${props => props.theme.spacing.sm};
    border-bottom: 2px solid ${props => props.theme.colors.primary};
  }

  table {
    width: 100%;
    border-collapse: collapse;
  }

  th, td {
    padding: ${props => props.theme.spacing.xs} ${props => props.theme.spacing.sm};
    text-align: left;
  }

  th:not(:first-child), td:not(:first-child) {
    text-align: right;
    white-space: nowrap;
  }

  tr + tr td {
    border-top: 1px dashed ${props => props.theme.colors.border};
  }

  @media print {
    font-size: 12pt;
    h2 { break-after: avoid; }
    table { break-inside: avoid; }
  }
`;

const Options = styled.label`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing.xs};
`;

/** Clean price list (selling prices only) to print or save as PDF. */
export function Menu() {
  const { cakes, sizes, sizesById, config, isLoading, error } = useCatalog();
  const [showIfood, setShowIfood] = useState(false);
  const [showSlices, setShowSlices] = useState(true);
  const configValid = validateConfig(config).length === 0;

  const groups = useMemo(() => {
    if (!configValid) return [];
    return sizes
      .map(size => ({
        size,
        items: cakes
          .filter(cake => cake.frame === size.id)
          .map(cake => ({ cake, prices: calculateCakePrices(cake, config, sizesById.get(cake.frame)!) }))
          .sort((a, b) => a.cake.name.localeCompare(b.cake.name, "pt-BR")),
      }))
      .filter(group => group.items.length > 0);
  }, [cakes, sizes, sizesById, config, configValid]);

  if (isLoading) return <Loading />;
  if (error) return <Page.EmptyState>Erro ao carregar o cardápio. Recarregue a página.</Page.EmptyState>;
  if (!configValid) return <Page.EmptyState>Configurações inválidas. Revise-as no menu Configurações.</Page.EmptyState>;

  return (
    <Page.PageContainer>
      <Page.PageHeader className="no-print">
        <Page.PageTitle>Cardápio</Page.PageTitle>
        <Page.PageActions>
          <Options>
            <input type="checkbox" checked={showSlices} onChange={e => setShowSlices(e.target.checked)} />
            Preço da fatia
          </Options>
          <Options>
            <input type="checkbox" checked={showIfood} onChange={e => setShowIfood(e.target.checked)} />
            Preços iFood
          </Options>
          <Button variant="primary" onClick={() => window.print()}>
            <RiPrinterLine size={18} />
            Imprimir / PDF
          </Button>
        </Page.PageActions>
      </Page.PageHeader>

      {groups.length === 0 ? (
        <Page.EmptyState>Nenhum bolo cadastrado.</Page.EmptyState>
      ) : (
        <MenuSheet>
          {groups.map(({ size, items }) => (
            <section key={size.id}>
              <h2>{size.name}</h2>
              <table>
                <thead>
                  <tr>
                    <th>Sabor</th>
                    <th>Inteiro</th>
                    {showSlices && <th>Fatia</th>}
                    {showIfood && <th>iFood</th>}
                    {showIfood && showSlices && <th>Fatia iFood</th>}
                  </tr>
                </thead>
                <tbody>
                  {items.map(({ cake, prices }) => (
                    <tr key={cake.id}>
                      <td>{cake.name}</td>
                      <td>R$ {formatPrice(prices.sellingBasePrice)}</td>
                      {showSlices && <td>R$ {formatPrice(prices.sellingSlicePrice)}</td>}
                      {showIfood && <td>R$ {formatPrice(prices.ifoodSellingBasePrice)}</td>}
                      {showIfood && showSlices && <td>R$ {formatPrice(prices.ifoodSellingSlicePrice)}</td>}
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          ))}
        </MenuSheet>
      )}
    </Page.PageContainer>
  );
}
