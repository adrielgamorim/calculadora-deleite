import { useState } from "react";
import styled from "styled-components";
import { useTheme } from "@hooks/useTheme";
import { formatPrice } from "@domain/pricing";

/**
 * Horizontal stacked bars: production cost per cake, split into ingredients and indirect
 * costs (labor, overhead, waste). Colors validated with the dataviz palette validator
 * against the app's light (#fafcfb) and dark (#2A1B12) surfaces.
 */
const SERIES = {
  light: { ingredients: "#2a78d6", indirect: "#eb6834" },
  dark: { ingredients: "#3987e5", indirect: "#d95926" },
};

export interface CostChartRow {
  key: string;
  label: string;
  ingredients: number;
  indirect: number;
  total: number;
}

const Legend = styled.div`
  display: flex;
  gap: ${props => props.theme.spacing.md};
  margin-bottom: ${props => props.theme.spacing.sm};
  font-size: ${props => props.theme.typography.fontSize.sm};
  color: ${props => props.theme.colors.textSecondary};
`;

const Swatch = styled.span<{ $color: string }>`
  display: inline-block;
  width: 10px;
  height: 10px;
  margin-right: 6px;
  border-radius: 2px;
  background: ${props => props.$color};
`;

const Rows = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: ${props => props.theme.spacing.sm};
`;

const RowItem = styled.li`
  display: grid;
  grid-template-columns: minmax(90px, 30%) 1fr auto;
  align-items: center;
  gap: ${props => props.theme.spacing.sm};
  font-size: ${props => props.theme.typography.fontSize.sm};
  color: ${props => props.theme.colors.textPrimary};
`;

const Name = styled.span`
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const Track = styled.div`
  display: flex;
  gap: 2px; /* surface gap between stacked segments */
  height: 14px;
`;

const Segment = styled.span<{ $color: string; $width: number; $last: boolean }>`
  width: ${props => props.$width}%;
  min-width: ${props => (props.$width > 0 ? "2px" : "0")};
  background: ${props => props.$color};
  border-radius: ${props => (props.$last ? "0 4px 4px 0" : "0")};

  &:hover {
    filter: brightness(1.1);
  }
`;

const Value = styled.span`
  text-align: right;
  font-variant-numeric: tabular-nums;
  color: ${props => props.theme.colors.textSecondary};
`;

/** Ingredients + indirect split, visible without hover (touch screens) */
const Split = styled.small`
  display: block;
  font-size: ${props => props.theme.typography.fontSize.xs};
  opacity: 0.8;
`;

const Toggle = styled.button`
  all: unset;
  cursor: pointer;
  margin-top: ${props => props.theme.spacing.sm};
  font-size: ${props => props.theme.typography.fontSize.sm};
  text-decoration: underline;
  color: ${props => props.theme.colors.textSecondary};

  &:focus-visible {
    outline: 2px solid ${props => props.theme.colors.primary};
  }
`;

const DataTable = styled.table`
  width: 100%;
  margin-top: ${props => props.theme.spacing.sm};
  font-size: ${props => props.theme.typography.fontSize.sm};
  border-collapse: collapse;

  th, td { padding: 2px 4px; text-align: right; }
  th:first-child, td:first-child { text-align: left; }
`;

export function CostChart({ rows }: { rows: CostChartRow[] }) {
  const { themeMode } = useTheme();
  const [showTable, setShowTable] = useState(false);
  const colors = SERIES[themeMode];
  const max = Math.max(...rows.map(r => r.total), 0);
  const hasIndirect = rows.some(r => r.indirect > 0.005);

  if (rows.length === 0 || max === 0) return <p>Nenhum bolo com custo calculado.</p>;

  return (
    <figure style={{ margin: 0 }}>
      {/* A single series needs no legend: the title names it */}
      {hasIndirect && (
        <Legend aria-hidden>
          <span><Swatch $color={colors.ingredients} />Ingredientes</span>
          <span><Swatch $color={colors.indirect} />Custos indiretos</span>
        </Legend>
      )}

      {!showTable && (
        <Rows aria-label="Custo de produção por bolo">
          {rows.map(row => {
            const segments = [
              { key: "ingredients", label: "Ingredientes", value: row.ingredients, color: colors.ingredients },
              ...(hasIndirect ? [{ key: "indirect", label: "Custos indiretos", value: row.indirect, color: colors.indirect }] : []),
            ].filter(s => s.value > 0.005);
            return (
              <RowItem
                key={row.key}
                aria-label={`${row.label}: R$ ${formatPrice(row.total)}${hasIndirect ? ` (ingredientes R$ ${formatPrice(row.ingredients)}, indiretos R$ ${formatPrice(row.indirect)})` : ""}`}
              >
                <Name title={row.label}>{row.label}</Name>
                <Track>
                  {segments.map((segment, i) => (
                    <Segment
                      key={segment.key}
                      $color={segment.color}
                      $width={(segment.value / max) * 100}
                      $last={i === segments.length - 1}
                      title={`${row.label} · ${segment.label}: R$ ${formatPrice(segment.value)}`}
                    />
                  ))}
                </Track>
                <Value>
                  R$ {formatPrice(row.total)}
                  {hasIndirect && (
                    <Split aria-hidden>{formatPrice(row.ingredients)} + {formatPrice(row.indirect)}</Split>
                  )}
                </Value>
              </RowItem>
            );
          })}
        </Rows>
      )}

      {showTable && (
        <DataTable aria-label="Custo de produção por bolo (tabela)">
          <thead>
            <tr>
              <th scope="col">Bolo</th>
              <th scope="col">Ingredientes</th>
              {hasIndirect && <th scope="col">Indiretos</th>}
              <th scope="col">Total</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(row => (
              <tr key={row.key}>
                <td>{row.label}</td>
                <td>R$ {formatPrice(row.ingredients)}</td>
                {hasIndirect && <td>R$ {formatPrice(row.indirect)}</td>}
                <td>R$ {formatPrice(row.total)}</td>
              </tr>
            ))}
          </tbody>
        </DataTable>
      )}

      <Toggle type="button" onClick={() => setShowTable(v => !v)}>
        {showTable ? "Ver gráfico" : "Ver tabela"}
      </Toggle>
    </figure>
  );
}
