import { useMemo } from "react";
import { useCatalog } from "@hooks/useCatalog";
import { formatPrice } from "@domain/pricing";
import { computeOverview } from "@domain/overview";
import { sizeName } from "@domain/sizes";
import { Skeleton } from "@components/atoms/Skeleton";
import { SalesOverview } from "./SalesOverview";
import { CostChart } from "@components/CostChart";
import * as S from "./DashboardOverview.styled";

export function DashboardOverview() {
  const { ingredients, bundles, cakes, sizes, sizesById, config, isLoading: loading } = useCatalog();

  const stats = useMemo(
    () => computeOverview(cakes, ingredients, bundles, sizes, config),
    [cakes, ingredients, bundles, sizes, config]
  );
  const { averageCost, topCakes, mostUsedIngredients, mostUsedBundles, costRange, sizeDistribution, costComposition } = stats;

  if (loading) {
    return (
      <S.Container>
        <h1>Visão Geral</h1>
        <Skeleton height="120px" />
        <Skeleton height="320px" />
      </S.Container>
    );
  }

  return (
    <S.Container>
      <h1>Visão Geral</h1>

      <SalesOverview />

      <h2>Catálogo e custos</h2>

      {/* Metrics Section */}
      <S.MetricsSection>
        <S.MetricCard>
          <S.MetricIcon>🥚</S.MetricIcon>
          <S.MetricLabel>Ingredientes</S.MetricLabel>
          <S.MetricValue>{ingredients.length}</S.MetricValue>
        </S.MetricCard>
        <S.MetricCard>
          <S.MetricIcon>🎁</S.MetricIcon>
          <S.MetricLabel>Conjuntos</S.MetricLabel>
          <S.MetricValue>{bundles.length}</S.MetricValue>
        </S.MetricCard>
        <S.MetricCard>
          <S.MetricIcon>🎂</S.MetricIcon>
          <S.MetricLabel>Bolos</S.MetricLabel>
          <S.MetricValue>{cakes.length}</S.MetricValue>
        </S.MetricCard>
        <S.MetricCard>
          <S.MetricIcon>💰</S.MetricIcon>
          <S.MetricLabel>Custo Médio</S.MetricLabel>
          <S.MetricValue>R$ {formatPrice(averageCost)}</S.MetricValue>
        </S.MetricCard>
      </S.MetricsSection>

      {/* Content Section */}
      <S.StatsBox>
        <h2>Custo de produção por bolo</h2>
        <CostChart
          rows={costComposition.map(c => ({
            key: c.cake.id ?? c.cake.name,
            label: `${c.cake.name} - ${sizeName(c.sizeId, sizesById)}`,
            ingredients: c.ingredients,
            indirect: c.indirect,
            total: c.total,
          }))}
        />
      </S.StatsBox>

      <S.ContentSection>
        {/* Top 3 Cakes */}
        <S.StatsBox>
          <h2>Top 3 Bolos de Maior Custo</h2>
          {topCakes.length === 0 ? (
            <p>Nenhum bolo cadastrado</p>
          ) : (
            <S.TopCakesList>
              {topCakes.map((item, index) => (
                <S.CakeItem key={item.cake.id}>
                  <S.Medal>{index === 0 ? "🥇" : index === 1 ? "🥈" : "🥉"}</S.Medal>
                  <S.CakeInfo>
                    <S.CakeName>{item.cake.name}</S.CakeName>
                    <S.CakeDetails>
                      {sizeName(item.cake.frame, sizesById)} - R$ {formatPrice(item.cost)}
                    </S.CakeDetails>
                  </S.CakeInfo>
                </S.CakeItem>
              ))}
            </S.TopCakesList>
          )}
        </S.StatsBox>

        {/* Stats Section */}
        <S.StatsColumn>
          {/* Most Used Ingredients */}
          <S.StatsBox>
            <h2>Ingredientes Mais Usados</h2>
            {mostUsedIngredients.length === 0 ? (
              <p>Nenhum ingrediente usado ainda</p>
            ) : (
              <S.IngredientList>
                {mostUsedIngredients.map(item => (
                  <S.IngredientItem key={item.ingredient.id}>
                    {item.ingredient.name} ({item.count} {item.count === 1 ? 'bolo' : 'bolos'})
                  </S.IngredientItem>
                ))}
              </S.IngredientList>
            )}
          </S.StatsBox>

          {/* Most Used Bundles */}
          <S.StatsBox>
            <h2>Conjuntos Mais Usados</h2>
            {mostUsedBundles.length === 0 ? (
              <p>Nenhum conjunto usado ainda</p>
            ) : (
              <S.IngredientList>
                {mostUsedBundles.map(item => (
                  <S.IngredientItem key={item.bundle.id}>
                    {item.bundle.name} ({item.count} {item.count === 1 ? 'bolo' : 'bolos'})
                  </S.IngredientItem>
                ))}
              </S.IngredientList>
            )}
          </S.StatsBox>

          {/* Price Range */}
          <S.StatsBox>
            <h2>Faixa de Custos</h2>
            {cakes.length === 0 ? (
              <p>Nenhum bolo cadastrado</p>
            ) : (
              <S.PriceRange>
                <S.PriceItem>
                  <S.PriceLabel>Mais barato:</S.PriceLabel>
                  <S.PriceValue>R$ {formatPrice(costRange.min)}</S.PriceValue>
                </S.PriceItem>
                <S.PriceItem>
                  <S.PriceLabel>Mais caro:</S.PriceLabel>
                  <S.PriceValue>R$ {formatPrice(costRange.max)}</S.PriceValue>
                </S.PriceItem>
                <S.PriceItem>
                  <S.PriceLabel>Diferença:</S.PriceLabel>
                  <S.PriceValue>R$ {formatPrice(costRange.diff)}</S.PriceValue>
                </S.PriceItem>
              </S.PriceRange>
            )}
          </S.StatsBox>

          {/* Frame Distribution */}
          <S.StatsBox>
            <h2>Distribuição por Tamanho</h2>
            {cakes.length === 0 ? (
              <p>Nenhum bolo cadastrado</p>
            ) : (
              <S.FrameDistribution>
                {sizeDistribution.map(item => (
                  <S.FrameItem key={item.size.id}>
                    <S.FrameLabel>{item.size.name}:</S.FrameLabel>
                    <S.FrameValue>
                      {item.count} {item.count === 1 ? 'bolo' : 'bolos'} ({item.percentage.toFixed(0)}%)
                    </S.FrameValue>
                  </S.FrameItem>
                ))}
              </S.FrameDistribution>
            )}
          </S.StatsBox>
        </S.StatsColumn>
      </S.ContentSection>
    </S.Container>
  );
}