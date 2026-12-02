import type { Bundle } from "@models/Bundle";
import Select, { type MultiValue } from 'react-select';
import { useEffect, useState } from "react";
import { FormGroup } from "@components/form/FormGroup";
import { Label } from "@components/form/Label";
import { FormActions } from "@components/form/FormActions";
import { Input } from "@components/atoms/Input";
import { Button } from "@components/atoms/Button";
import type { Ingredient } from "@models/Ingredient";
import { helpers } from "@helpers/helpers";
import * as S from "./CakeForm.styled";

type BundleFormProps = {
    initialValues?: Bundle | null;
    onSubmit: (data: Bundle) => Promise<void>;
    onCancel: () => void;
    handleOptionsChange: (selectedOptions: MultiValue<{ value: string; label: string }>) => void;
    getIngredientOptionsForSelect: () => { label: string; value: string }[];
    selectedIngredientIds: string[];
    ingredientsById: Map<string, Ingredient>;
    quantities: Map<string, number>;
    onQuantityChange: (ingredientId: string, quantity: number) => void;
    isEditing?: boolean;
    hideActions?: boolean;
};

export function BundleForm({
    initialValues,
    onSubmit,
    onCancel,
    handleOptionsChange,
    getIngredientOptionsForSelect,
    selectedIngredientIds,
    ingredientsById,
    quantities,
    onQuantityChange,
    isEditing = false,
    hideActions = false
}: BundleFormProps) {
    const [formData, setFormData] = useState({
        name: ""
    });

    useEffect(() => {
        setFormData({ name: initialValues?.name ?? "" });
    }, [initialValues]);

    function handleInputChange(field: keyof typeof formData, value: string) {
        setFormData(prev => ({ ...prev, [field]: value }));
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        await onSubmit({
            name: formData.name
        } as Bundle);
    }

    return (
        <form id="bundle-form" onSubmit={handleSubmit}>
            <FormGroup>
                <Label htmlFor="bundle-name" required>Nome</Label>
                <Input
                    id="bundle-name"
                    name="bundle-name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    fullWidth
                />
            </FormGroup>

            <FormGroup>
                <Label htmlFor="bundle-ingredients" required>Ingredientes</Label>
                <Select
                    options={getIngredientOptionsForSelect()}
                    value={getIngredientOptionsForSelect().filter(opt => selectedIngredientIds.includes(opt.value))}
                    onChange={handleOptionsChange}
                    isMulti
                    inputId="bundle-ingredients"
                    placeholder="Selecione"
                    menuPortalTarget={document.body}
                    styles={{ menuPortal: (base) => ({ ...base, zIndex: 9999 }) }}
                />
            </FormGroup>

            {selectedIngredientIds.length > 0 && (
                <FormGroup>
                    <Label>Receita-base (g, ml ou un)</Label>
                    <S.QuantitiesSection>
                        {selectedIngredientIds.map(ingredientId => {
                            const ingredient = ingredientsById.get(ingredientId);
                            return (
                                <S.QuantityRow key={ingredientId}>
                                    <S.QuantityLabel htmlFor={`recipe-${ingredientId}`}>{ingredient?.name}:</S.QuantityLabel>
                                    <S.QuantityInput
                                        id={`recipe-${ingredientId}`}
                                        type="number"
                                        min="0"
                                        step="0.01"
                                        value={quantities.get(ingredientId) ?? 0}
                                        onChange={(e) => onQuantityChange(ingredientId, parseFloat(e.target.value) || 0)}
                                    />
                                    <S.Unit>{helpers.convertUnitForDisplay(ingredient?.unit || '')}</S.Unit>
                                </S.QuantityRow>
                            );
                        })}
                    </S.QuantitiesSection>
                </FormGroup>
            )}

            {!hideActions && (
                <FormActions>
                    <Button type="button" variant="secondary" onClick={onCancel}>
                        Cancelar
                    </Button>
                    <Button type="submit" variant="primary">
                        {isEditing ? "Salvar Alterações" : "Adicionar Conjunto"}
                    </Button>
                </FormActions>
            )}
        </form>
    );
}
