import { useMemo, useState } from "react";
import styled from "styled-components";
import type { Bundle } from "@models/Bundle";
import type { Cake } from "@models/Cake";
import type { Config } from "@models/Config";
import type { Ingredient } from "@models/Ingredient";
import type { Size } from "@models/Size";
import { helpers } from "@helpers/helpers";
import { Input } from "@components/atoms/Input";
import { Select } from "@components/atoms/Select";
import { FormGroup } from "@components/form/FormGroup";
import { HelperText } from "@components/form/FormText";
import { Label } from "@components/form/Label";
import { formatPrice } from "@domain/pricing";
import { simulateIngredientPrice } from "@domain/simulation";
import * as Table from "@components/table";

const Panel = styled.section`
  margin-bottom: ${props => props.theme.spacing.lg};
  padding: ${props => props.theme.spacing.md};
  border: 1px solid ${props => props.theme.colors.border};
  border-radius: 8px;
  background: ${props => props.theme.colors.surface};
`;

const Fields = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${props => props.theme.spacing.md};
  align-items: flex-end;
`;

interface PriceSimulatorProps {
  cakes: Cake[];
  ingredients: Ingredient[];
  bundles: Bundle[];
  sizesById: Map<string, Size>;
  config: Config;
}

function formatDiff(value: number): string {
  if (Math.abs(value) < 0.005) return "—";
  return `${value > 0 ? "+" : "−"} R$ ${formatPrice(Math.abs(value))}`;
}

/** "What if" panel: change one ingredient's price and see the impact on every cake. Nothing is saved. */
export function PriceSimulator({ cakes, ingredients, bundles, sizesById, config }: PriceSimulatorProps) {
  const [ingredientId, setIngredientId] = useState("");
  const [newPrice, setNewPrice] = useState("");
  const ingredient = ingredients.find(i => i.id === ingredientId);
  const price = helpers.parseDecimal(newPrice);

  const rows = useMemo(() => {
    if (!ingredientId || !Number.isFinite(price) || price < 0) return [];
    return simulateIngredientPrice(cakes, ingredients, bundles, sizesById, config, ingredientId, price);
  }, [cakes, ingredients, bundles, sizesById, config, ingredientId, price]);

  const options = helpers.getIngredientOptionsForSelect(ingredients);

  return (
    <Panel aria-label="Simulador de preço">
      <Fields>
        <FormGroup>
          <Label htmlFor="sim-ingredient">Ingrediente</Label>
          <Select id="sim-ingredient" value={ingredientId} onChange={e => { setIngredientId(e.target.value); setNewPrice(""); }}>
            <option value="" disabled>Selecione</option>
            {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
          </Select>
        </FormGroup>
        <FormGroup>
          <Label htmlFor="sim-price">Novo preço do pacote (R$)</Label>
          <Input id="sim-price" value={newPrice} onChange={e => setNewPrice(e.target.value)} placeholder={ingredient ? formatPrice(ingredient.price) : "Ex: 12,90"} disabled={!ingredient} />
        </FormGroup>
      </Fields>
      {ingredient && (
        <HelperText>
          Hoje: R$ {formatPrice(ingredient.price)} por {ingredient.quantity}{ingredient.unit}. A simulação não altera nenhum dado.
        </HelperText>
      )}

      {ingredient && newPrice.trim() && !(Number.isFinite(price) && price >= 0) && (
        <HelperText role="alert">Informe um preço válido (0 ou mais).</HelperText>
      )}

      {ingredient && Number.isFinite(price) && price >= 0 && (
        rows.length === 0 ? (
          <HelperText>Nenhum bolo usa este ingrediente.</HelperText>
        ) : (
          <Table.TableContainer>
            <table>
              <thead>
                <tr>
                  <th>Bolo</th>
                  <th>Preço bolo atual</th>
                  <th>Preço bolo simulado</th>
                  <th>Diferença</th>
                  <th>Fatia atual</th>
                  <th>Fatia simulada</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(row => (
                  <tr key={row.cake.id}>
                    <td>{row.cake.name} - {row.size.name}</td>
                    <td>R$ {formatPrice(row.currentPrice)}</td>
                    <td>R$ {formatPrice(row.simulatedPrice)}</td>
                    <td>{formatDiff(row.simulatedPrice - row.currentPrice)}</td>
                    <td>R$ {formatPrice(row.currentSlicePrice)}</td>
                    <td>R$ {formatPrice(row.simulatedSlicePrice)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Table.TableContainer>
        )
      )}
    </Panel>
  );
}
