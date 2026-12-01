import ReactSelect, { type MultiValue } from 'react-select';
import { useState } from "react";
import type { Ingredient } from "@models/Ingredient";
import type { Bundle } from "@models/Bundle";
import type { Cake } from "@models/Cake";
import type { Size } from "@models/Size";
import { helpers } from "@helpers/helpers";
import { FormGroup } from "@components/form/FormGroup";
import { HelperText } from "@components/form/FormText";
import { Label } from "@components/form/Label";
import { Input } from "@components/atoms/Input";
import { Select } from "@components/atoms/Select";
import * as S from "./CakeForm.styled";

type Option = { value: string; label: string };

type CakeFormProps = {
  /** Cake being edited, or the source of a duplicate (its id is ignored). Remount (key) to reset. */
  initialValues?: Cake | null;
  ingredients: Ingredient[];
  /** Hydrated bundles (with recipe) */
  bundles: Bundle[];
  sizes: Size[];
  /** Receives the cake data ready to be saved (no id, no hydrated fields). */
  onSubmit: (cake: Cake) => Promise<void>;
};

const selectStyles = { menuPortal: (base: object) => ({ ...base, zIndex: 9999 }) };

function sortedOptions(items: Array<{ id?: string; name: string }>): Option[] {
  return items
    .map(item => ({ value: item.id!, label: item.name }))
    .sort((a, b) => a.label.localeCompare(b.label, "pt-BR"));
}

export function CakeForm({ initialValues, ingredients, bundles, sizes, onSubmit }: CakeFormProps) {
  const ingredientIds = new Set(ingredients.map(i => i.id));
  const bundlesById = new Map(bundles.map(b => [b.id!, b]));

  // Ignore references to deleted ingredients/bundles
  const initialIngredients = (initialValues?.ingredients ?? []).filter(i => ingredientIds.has(i.ingredientId));
  const initialBundles = (initialValues?.bundles ?? []).filter(b => bundlesById.has(b.id));

  const [name, setName] = useState(initialValues?.name ?? "");
  const [sizeId, setSizeId] = useState(initialValues?.frame ?? "");
  const [prepMinutes, setPrepMinutes] = useState(initialValues?.prepMinutes ? String(initialValues.prepMinutes) : "");
  const [selectedIngredientIds, setSelectedIngredientIds] = useState(initialIngredients.map(i => i.ingredientId));
  const [ingredientQuantities, setIngredientQuantities] = useState(
    () => new Map(initialIngredients.map(i => [i.ingredientId, i.quantity]))
  );
  const [selectedBundleIds, setSelectedBundleIds] = useState(initialBundles.map(b => b.id));
  // Effective quantities per bundle: recipe with the cake's overrides applied
  const [bundleQuantities, setBundleQuantities] = useState(() => new Map(
    initialBundles.map(b => {
      const overrides = new Map(b.quantityOverrides.map(o => [o.ingredientId, o.quantity]));
      const recipe = bundlesById.get(b.id)!.ingredients;
      return [b.id, new Map(recipe.map(i => [i.ingredientId, overrides.get(i.ingredientId) ?? i.quantity]))];
    })
  ));

  const ingredientOptions = sortedOptions(ingredients);
  const bundleOptions = sortedOptions(bundles);

  function handleIngredientSelection(selected: MultiValue<Option>): void {
    setSelectedIngredientIds(selected.map(option => option.value));
  }

  function handleBundleSelection(selected: MultiValue<Option>): void {
    const ids = selected.map(option => option.value);
    setSelectedBundleIds(ids);
    setBundleQuantities(prev => {
      const next = new Map(prev);
      for (const id of ids) {
        // Start from the bundle's base recipe
        if (!next.has(id)) next.set(id, new Map(bundlesById.get(id)?.ingredients.map(i => [i.ingredientId, i.quantity]) ?? []));
      }
      return next;
    });
  }

  function updateIngredientQuantity(ingredientId: string, value: number): void {
    setIngredientQuantities(prev => new Map(prev).set(ingredientId, value));
  }

  function updateBundleQuantity(bundleId: string, ingredientId: string, value: number): void {
    setBundleQuantities(prev => {
      const next = new Map(prev);
      next.set(bundleId, new Map(next.get(bundleId) ?? []).set(ingredientId, value));
      return next;
    });
  }

  async function handleFormSubmit(e: React.FormEvent): Promise<void> {
    e.preventDefault();
    const minutes = helpers.parseDecimal(prepMinutes);

    await onSubmit({
      name: name.trim(),
      frame: sizeId,
      prepMinutes: Number.isFinite(minutes) && minutes > 0 ? minutes : undefined,
      ingredients: selectedIngredientIds.map(ingredientId => ({
        ingredientId,
        quantity: ingredientQuantities.get(ingredientId) ?? 0,
      })),
      // Only quantities that differ from the bundle's recipe are stored (overrides)
      bundles: selectedBundleIds.map(bundleId => {
        const recipe = bundlesById.get(bundleId)?.ingredients ?? [];
        const quantities = bundleQuantities.get(bundleId);
        return {
          id: bundleId,
          quantityOverrides: recipe.flatMap(item => {
            const quantity = quantities?.get(item.ingredientId) ?? item.quantity;
            return quantity !== item.quantity ? [{ ingredientId: item.ingredientId, quantity }] : [];
          }),
        };
      }),
    });
  }

  return (
    <form id="cake-form" onSubmit={handleFormSubmit}>
      <FormGroup>
        <Label htmlFor="cake-name" required>Nome</Label>
        <Input id="cake-name" name="cake-name" type="text" value={name} onChange={(e) => setName(e.target.value)} fullWidth />
      </FormGroup>

      <FormGroup>
        <Label htmlFor="cake-frame" required>Tamanho</Label>
        <Select id="cake-frame" name="cake-frame" value={sizeId} onChange={(e) => setSizeId(e.target.value)}>
          <option value="" disabled>Selecione</option>
          {sizes.map(size => (
            <option key={size.id} value={size.id}>{size.name} ({size.slices} fatias)</option>
          ))}
        </Select>
      </FormGroup>

      <FormGroup>
        <Label htmlFor="cake-prep">Tempo de preparo (min)</Label>
        <Input id="cake-prep" type="number" min="0" step="1" value={prepMinutes} onChange={(e) => setPrepMinutes(e.target.value)} placeholder="Ex: 90" />
        <HelperText>Usado no custo de mão de obra (valor da hora definido nas Configurações).</HelperText>
      </FormGroup>

      {/* Bundles Section */}
      <FormGroup>
        <Label htmlFor="cake-bundles">Conjuntos</Label>
        <ReactSelect
          inputId="cake-bundles"
          options={bundleOptions}
          value={bundleOptions.filter(opt => selectedBundleIds.includes(opt.value))}
          onChange={handleBundleSelection}
          isMulti
          placeholder="Selecione conjuntos"
          menuPortalTarget={document.body}
          styles={selectStyles}
        />
      </FormGroup>

      {selectedBundleIds.length > 0 && (
        <FormGroup>
          <Label>Quantidades dos Conjuntos (receita-base, ajuste se precisar)</Label>
          <S.BundlesSection>
            {selectedBundleIds.map(bundleId => {
              const bundle = bundlesById.get(bundleId);
              if (!bundle?.hydratedIngredients) return null;

              return (
                <S.BundleCard key={bundleId}>
                  <S.BundleTitle>{bundle.name}:</S.BundleTitle>
                  <S.BundleIngredients>
                    {bundle.hydratedIngredients.map(item => {
                      const value = bundleQuantities.get(bundleId)?.get(item.ingredientId) ?? item.quantity;
                      const unit = helpers.convertUnitForDisplay(item.ingredient.unit);
                      const isAdjusted = value !== item.quantity;
                      return (
                        <S.QuantityRow key={item.ingredientId}>
                          <S.QuantityLabel htmlFor={`cake-${bundleId}-${item.ingredientId}`}>{item.ingredient.name}:</S.QuantityLabel>
                          <S.QuantityInput
                            id={`cake-${bundleId}-${item.ingredientId}`}
                            type="number"
                            min="0"
                            step="0.01"
                            value={value}
                            onChange={(e) => updateBundleQuantity(bundleId, item.ingredientId, parseFloat(e.target.value) || 0)}
                          />
                          <S.Unit>{unit}</S.Unit>
                          {isAdjusted && (
                            <S.Unit title="Quantidade ajustada só para este bolo">
                              (receita: {item.quantity}{unit}){" "}
                              <button type="button" onClick={() => updateBundleQuantity(bundleId, item.ingredientId, item.quantity)}>
                                Restaurar
                              </button>
                            </S.Unit>
                          )}
                        </S.QuantityRow>
                      );
                    })}
                  </S.BundleIngredients>
                </S.BundleCard>
              );
            })}
          </S.BundlesSection>
        </FormGroup>
      )}

      {/* Extra ingredients (specific to this cake) */}
      <FormGroup>
        <Label htmlFor="cake-ingredients">Ingredientes extras</Label>
        <ReactSelect
          inputId="cake-ingredients"
          options={ingredientOptions}
          value={ingredientOptions.filter(opt => selectedIngredientIds.includes(opt.value))}
          onChange={handleIngredientSelection}
          isMulti
          placeholder="Selecione ingredientes"
          menuPortalTarget={document.body}
          styles={selectStyles}
        />
      </FormGroup>

      {selectedIngredientIds.length > 0 && (
        <FormGroup>
          <Label>Quantidades (g, ml ou un)</Label>
          <S.QuantitiesSection>
            {selectedIngredientIds.map(ingredientId => {
              const ingredient = ingredients.find(i => i.id === ingredientId);
              return (
                <S.QuantityRow key={ingredientId}>
                  <S.QuantityLabel htmlFor={`cake-ingredient-${ingredientId}`}>{ingredient?.name}:</S.QuantityLabel>
                  <S.QuantityInput
                    id={`cake-ingredient-${ingredientId}`}
                    type="number"
                    min="0"
                    step="0.01"
                    value={ingredientQuantities.get(ingredientId) ?? 0}
                    onChange={(e) => updateIngredientQuantity(ingredientId, parseFloat(e.target.value) || 0)}
                  />
                  <S.Unit>{helpers.convertUnitForDisplay(ingredient?.unit || '')}</S.Unit>
                </S.QuantityRow>
              );
            })}
          </S.QuantitiesSection>
        </FormGroup>
      )}
    </form>
  );
}
