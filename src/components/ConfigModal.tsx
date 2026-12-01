import { useState, useEffect } from "react";
import type { Config as ConfigModel } from "@models/Config";
import { addDocument, updateDocument } from "@requests/requests";
import { Endpoints } from "@data/Endpoints";
import { helpers } from "@helpers/helpers";
import { DEFAULT_CONFIG, validateConfig } from "@domain/pricing";
import { useQueryClient } from "@tanstack/react-query";
import { queryKeys, useConfigQuery } from "@hooks/useCatalog";
import { useToastContext } from "@hooks/useToastContext";
import { Modal } from "@components/Modal";
import { FormGroup } from "@components/form/FormGroup";
import { Label } from "@components/form/Label";
import { HelperText } from "@components/form/FormText";
import { FormActions } from "@components/form/FormActions";
import { Input } from "@components/atoms/Input";
import { Select } from "@components/atoms/Select";
import { Button } from "@components/atoms/Button";
import { DataMigration } from "@components/DataMigration";

interface ConfigModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ConfigModal({ isOpen, onClose }: ConfigModalProps) {
  const [savedConfig, setSavedConfig] = useState<ConfigModel | null>(null);
  const [formData, setFormData] = useState({
    conversionRate: "",
    frame15PackagingPrice: "",
    frame25PackagingPrice: "",
    frame35PackagingPrice: "",
    slicePackagingPrice: "",
    ifoodTax: "",
    roundingStrategy: "none" as ConfigModel["roundingStrategy"]
  });
  const toast = useToastContext();
  const queryClient = useQueryClient();
  const { data: currentConfig } = useConfigQuery();

  useEffect(() => {
    if (isOpen && currentConfig) {
      loadConfig(currentConfig);
    }
  }, [isOpen, currentConfig]);

  function loadConfig(config: ConfigModel = DEFAULT_CONFIG) {
    setSavedConfig(config);
    setFormData({
      conversionRate: config.conversionRate.toString().replace('.', ','),
      frame15PackagingPrice: config.frame15PackagingPrice.toString().replace('.', ','),
      frame25PackagingPrice: config.frame25PackagingPrice.toString().replace('.', ','),
      frame35PackagingPrice: config.frame35PackagingPrice.toString().replace('.', ','),
      slicePackagingPrice: config.slicePackagingPrice.toString().replace('.', ','),
      ifoodTax: config.ifoodTax.toString().replace('.', ','),
      roundingStrategy: config.roundingStrategy
    });
  }

  function handleInputChange(field: keyof typeof formData, value: string) {
    setFormData(prev => ({ ...prev, [field]: value }));
  }

  async function handleSave() {
    if (!savedConfig) return;

    const newConfig: ConfigModel = {
      name: savedConfig.name,
      conversionRate: helpers.parseDecimal(formData.conversionRate),
      frame15PackagingPrice: helpers.parseDecimal(formData.frame15PackagingPrice),
      frame25PackagingPrice: helpers.parseDecimal(formData.frame25PackagingPrice),
      frame35PackagingPrice: helpers.parseDecimal(formData.frame35PackagingPrice),
      slicePackagingPrice: helpers.parseDecimal(formData.slicePackagingPrice),
      ifoodTax: helpers.parseDecimal(formData.ifoodTax),
      roundingStrategy: formData.roundingStrategy
    };

    // Validação NaN simplificada com loop
    const numberFields: (keyof ConfigModel)[] = [
      'conversionRate', 'frame15PackagingPrice', 'frame25PackagingPrice',
      'frame35PackagingPrice', 'slicePackagingPrice', 'ifoodTax'
    ];
    
    numberFields.forEach(field => {
      const value = newConfig[field];
      if (typeof value === 'number' && isNaN(value)) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (newConfig as any)[field] = savedConfig[field];
      }
    });

    const errors = validateConfig(newConfig);
    if (errors.length > 0) {
      errors.forEach(message => toast.error(message));
      return;
    }

    // Salvar no Firebase
    try {
      if (savedConfig.id) {
        await updateDocument(Endpoints.config, savedConfig.id, newConfig);
      } else {
        const newId = await addDocument(Endpoints.config, newConfig);
        newConfig.id = newId;
      }
    } catch (err) {
      console.error(err);
      toast.error("Erro ao salvar as configurações.");
      return;
    }
    
    setSavedConfig(newConfig);
    await queryClient.invalidateQueries({ queryKey: queryKeys.config });
    toast.success("Configurações salvas com sucesso!");
    onClose();
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="⚙️ Configurações"
      size="medium"
    >
      <form onSubmit={(e) => { e.preventDefault(); handleSave(); }}>
        <FormGroup horizontal>
          <Label htmlFor="conversion-rate">Custo sobre o preço / CMV (%)</Label>
          <Input
            type="text"
            id="conversion-rate"
            value={formData.conversionRate}
            onChange={(e) => handleInputChange('conversionRate', e.target.value)}
            placeholder="Ex: 30"
          />
          <HelperText>Quanto do preço de venda é custo de ingredientes. Ex.: 30 → preço = custo ÷ 0,30 (100 = sem margem)</HelperText>
        </FormGroup>

        <FormGroup horizontal>
          <Label htmlFor="ifood-tax">Taxa do iFood (%)</Label>
          <Input
            type="text"
            id="ifood-tax"
            value={formData.ifoodTax}
            onChange={(e) => handleInputChange('ifoodTax', e.target.value)}
            placeholder="Ex: 15"
          />
          <HelperText>Comissão da plataforma sobre o preço final. O preço é ajustado para você receber o valor praticado.</HelperText>
        </FormGroup>

        <FormGroup horizontal>
          <Label htmlFor="rounding-strategy">Estratégia de arredondamento</Label>
          <Select
            id="rounding-strategy"
            value={formData.roundingStrategy}
            onChange={(e) => handleInputChange('roundingStrategy', e.target.value as ConfigModel["roundingStrategy"])}
          >
            <option value="none">Nenhum</option>
            <option value="to_90">Próximo ,90</option>
            <option value="to_50">Próximo ,50</option>
            <option value="to_integer">Próximo inteiro</option>
          </Select>
          <HelperText>Os preços finais são sempre arredondados para cima</HelperText>
        </FormGroup>

        <FormGroup horizontal>
          <Label htmlFor="frame15-packaging-price">Embalagem aro 15 (R$)</Label>
          <Input
            type="text"
            id="frame15-packaging-price"
            value={formData.frame15PackagingPrice}
            onChange={(e) => handleInputChange('frame15PackagingPrice', e.target.value)}
            placeholder="Ex: 5,00"
          />
        </FormGroup>

        <FormGroup horizontal>
          <Label htmlFor="frame25-packaging-price">Embalagem aro 25 (R$)</Label>
          <Input
            type="text"
            id="frame25-packaging-price"
            value={formData.frame25PackagingPrice}
            onChange={(e) => handleInputChange('frame25PackagingPrice', e.target.value)}
            placeholder="Ex: 7,00"
          />
        </FormGroup>

        <FormGroup horizontal>
          <Label htmlFor="frame35-packaging-price">Embalagem aro 35 (R$)</Label>
          <Input
            type="text"
            id="frame35-packaging-price"
            value={formData.frame35PackagingPrice}
            onChange={(e) => handleInputChange('frame35PackagingPrice', e.target.value)}
            placeholder="Ex: 10,00"
          />
        </FormGroup>

        <FormGroup horizontal>
          <Label htmlFor="slice-packaging-price">Embalagem fatia (R$)</Label>
          <Input
            type="text"
            id="slice-packaging-price"
            value={formData.slicePackagingPrice}
            onChange={(e) => handleInputChange('slicePackagingPrice', e.target.value)}
            placeholder="Ex: 1,50"
          />
        </FormGroup>

        <FormActions>
          <Button type="button" onClick={onClose} variant="secondary">
            Cancelar
          </Button>
          <Button type="submit" variant="primary">
            Salvar Configurações
          </Button>
        </FormActions>
      </form>

      <DataMigration />
    </Modal>
  );
}
