import { useMemo } from "react";
import { Link } from "react-router-dom";
import styled from "styled-components";
import { useConfigQuery, useOrdersQuery } from "@hooks/useCatalog";
import { DEFAULT_CONFIG, formatPrice } from "@domain/pricing";
import { CHANNEL_LABELS, toISODate, withDefaultMarketplaceFee } from "@domain/orders";
import { computeSalesStats, monthRange, percentChange, receivable } from "@domain/salesStats";
import { Skeleton } from "@components/atoms/Skeleton";
import * as S from "./DashboardOverview.styled";

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: ${props => props.theme.spacing.md};
  margin-top: ${props => props.theme.spacing.lg};

  h2 { margin: 0; }
`;

const Change = styled.small<{ $positive: boolean }>`
  display: block;
  color: ${props => (props.$positive ? props.theme.colors.success : props.theme.colors.error)};
`;

const MONTHS = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];

/** Sales of the current month (Visão Geral). */
export function SalesOverview() {
  const { data: orders, isPending, error } = useOrdersQuery();
  const ifoodTax = (useConfigQuery().data ?? DEFAULT_CONFIG).ifoodTax;
  const today = toISODate(new Date());

  const { current, previous, toReceive } = useMemo(() => {
    const list = withDefaultMarketplaceFee(orders ?? [], ifoodTax);
    return {
      current: computeSalesStats(list, monthRange(today)),
      previous: computeSalesStats(list, monthRange(today, -1)),
      toReceive: receivable(list),
    };
  }, [orders, today, ifoodTax]);

  const month = MONTHS[Number(today.slice(5, 7)) - 1];
  const change = percentChange(current.revenue, previous.revenue);

  if (isPending) return <Skeleton height="120px" />;
  if (error) return <p>Não foi possível carregar as vendas.</p>;

  return (
    <section aria-label="Vendas do mês">
      <Header>
        <h2>Vendas de {month}</h2>
        <Link to="/vendas">Ver vendas →</Link>
      </Header>

      <S.MetricsSection>
        <S.MetricCard>
          <S.MetricIcon>💵</S.MetricIcon>
          <S.MetricLabel>Faturamento</S.MetricLabel>
          <S.MetricValue>R$ {formatPrice(current.revenue)}</S.MetricValue>
          {change !== null && (
            <Change $positive={change >= 0} title={`Mês passado: R$ ${formatPrice(previous.revenue)}`}>
              {change >= 0 ? "▲" : "▼"} {Math.abs(change).toFixed(0)}% vs. mês passado
            </Change>
          )}
        </S.MetricCard>
        <S.MetricCard title={current.hasUnknownCost ? "Há itens sem custo informado; o lucro está superestimado." : undefined}>
          <S.MetricIcon>📈</S.MetricIcon>
          <S.MetricLabel>Lucro estimado{current.hasUnknownCost ? "*" : ""}</S.MetricLabel>
          <S.MetricValue>R$ {formatPrice(current.profit)}</S.MetricValue>
        </S.MetricCard>
        <S.MetricCard>
          <S.MetricIcon>🧾</S.MetricIcon>
          <S.MetricLabel>Pedidos · ticket médio</S.MetricLabel>
          <S.MetricValue>{current.count} · R$ {formatPrice(current.averageTicket)}</S.MetricValue>
        </S.MetricCard>
        <S.MetricCard>
          <S.MetricIcon>⏳</S.MetricIcon>
          <S.MetricLabel title="Pedidos não pagos de todos os meses">A receber, todos os meses ({toReceive.count})</S.MetricLabel>
          <S.MetricValue>R$ {formatPrice(toReceive.total)}</S.MetricValue>
        </S.MetricCard>
      </S.MetricsSection>

      <S.ContentSection>
        <S.StatsBox>
          <h2>Mais vendidos no mês</h2>
          {current.topItems.length === 0 ? (
            <p>Nenhuma venda neste mês</p>
          ) : (
            <S.IngredientList>
              {current.topItems.map(item => (
                <S.IngredientItem key={item.key}>
                  {item.description}: {item.quantity} un. · R$ {formatPrice(item.revenue)}
                </S.IngredientItem>
              ))}
            </S.IngredientList>
          )}
        </S.StatsBox>
        <S.StatsBox>
          <h2>Por canal</h2>
          {current.byChannel.length === 0 ? (
            <p>Nenhuma venda neste mês</p>
          ) : (
            <S.IngredientList>
              {current.byChannel.map(entry => (
                <S.IngredientItem key={entry.channel}>
                  {CHANNEL_LABELS[entry.channel]}: {entry.count} {entry.count === 1 ? "pedido" : "pedidos"} · R$ {formatPrice(entry.revenue)}
                </S.IngredientItem>
              ))}
            </S.IngredientList>
          )}
        </S.StatsBox>
      </S.ContentSection>
    </section>
  );
}
