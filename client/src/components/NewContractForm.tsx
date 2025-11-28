/**
 * Formulário para criar novo contrato com 29 campos organizados em 3 categorias
 */

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useBudgetContext } from '@/contexts/BudgetContext';
import { Operator } from '@/types';
import { toast } from 'sonner';

interface ContractFormData {
  [key: string]: string;
}

export default function NewContractForm({ onClose }: { onClose: () => void }) {
  const { state } = useBudgetContext();
  const [formData, setFormData] = useState<ContractFormData>({});

  const categoryA = [
    { code: '*@1', label: 'Data do evento', placeholder: 'dd/mm/aa' },
    { code: '*@2', label: 'Horário', placeholder: 'hh:mm' },
    { code: '*@3', label: 'Contratante', placeholder: 'Nome completo' },
    { code: '*@4', label: 'Endereço', placeholder: 'Rua, número, complemento' },
    { code: '*@5', label: 'Telefone', placeholder: '(00) 0000-0000' },
    { code: '*@6', label: 'CPF/ CNPJ', placeholder: '000.000.000-00' },
    { code: '*@7', label: 'Número de convidados', placeholder: '100' },
    { code: '*@8', label: 'Duração do Evento', placeholder: 'hh:mm' },
    { code: '*@9', label: 'Valor total', placeholder: 'R$ 0.000,00' },
    { code: '*@10', label: 'Valor Entrada', placeholder: 'R$ 0.000,00' },
    { code: '*@11', label: 'Tempo total de locação', placeholder: 'hh:mm' },
    { code: '*@12', label: 'Hora Início da locação', placeholder: 'hh:mm' },
    { code: '*@13', label: 'Data Início da locação', placeholder: 'dd/mm/aa' },
    { code: '*@14', label: 'Hora Término da locação', placeholder: 'hh:mm' },
    { code: '*@15', label: 'Data Término da locação', placeholder: 'dd/mm/aa' },
    { code: '*@16', label: 'Cidade sede', placeholder: 'Nome da cidade' },
    { code: '*@17', label: 'Data do contrato por extenso', placeholder: 'Ex: 15 de dezembro de 2024' },
  ];

  const categoryB = [
    { code: '*@18', label: 'Local do evento', placeholder: 'Nome do local' },
    { code: '*@19', label: 'Prato Principal', placeholder: 'Descrição do prato' },
  ];

  const categoryC = [
    { code: '*@20', label: 'Prato jantar', placeholder: 'Descrição' },
    { code: '*@21', label: 'Prato sobremesa', placeholder: 'Descrição' },
    { code: '*@22', label: 'Sousplat', placeholder: 'Descrição' },
    { code: '*@23', label: 'Talheres (soma)', placeholder: 'Quantidade' },
    { code: '*@24', label: 'Copo comum', placeholder: 'Quantidade' },
    { code: '*@25', label: 'Copos especiais', placeholder: 'Quantidade' },
    { code: '*@26', label: 'Prato de petiscos', placeholder: 'Quantidade' },
    { code: '*@27', label: 'Ramequim/ finger food recipients', placeholder: 'Quantidade' },
    { code: '*@28', label: 'Gamelas', placeholder: 'Quantidade' },
    { code: '*@29', label: 'Rechaud', placeholder: 'Quantidade' },
  ];

  const handleInputChange = (code: string, value: string) => {
    setFormData(prev => ({ ...prev, [code]: value }));
  };

  const handleSave = () => {
    // Validar se todos os campos foram preenchidos
    const allCodes = [...categoryA, ...categoryB, ...categoryC].map(f => f.code);
    const emptyFields = allCodes.filter(code => !formData[code]?.trim());

    if (emptyFields.length > 0) {
      toast.error(`Preencha todos os ${emptyFields.length} campos obrigatórios`);
      return;
    }

    // Atualizar operadores com os valores preenchidos
    const updatedOperators = state.operators.map(op => ({
      ...op,
      value: formData[op.code] || op.value,
    }));

    // Aqui você salvaria o contrato com os operadores atualizados
    toast.success('Contrato criado com sucesso!');
    onClose();
  };

  const renderFields = (fields: typeof categoryA) => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {fields.map(field => (
        <div key={field.code} className="space-y-2">
          <label className="block text-sm font-semibold text-foreground">
            {field.label}
          </label>
          <p className="text-xs text-muted-foreground mb-2">
            Operador: <code className="bg-muted px-2 py-1 rounded">{field.code}</code>
          </p>
          <Input
            placeholder={field.placeholder}
            value={formData[field.code] || ''}
            onChange={(e) => handleInputChange(field.code, e.target.value)}
            className="w-full"
          />
        </div>
      ))}
    </div>
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-primary mb-2">Novo Contrato</h2>
        <p className="text-muted-foreground">
          Preencha os 29 campos abaixo para gerar um novo contrato. Cada campo corresponde a um operador que será substituído no contrato base.
        </p>
      </div>

      <Tabs defaultValue="categoria-a" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="categoria-a">A - Dados Principais</TabsTrigger>
          <TabsTrigger value="categoria-b">B - Anexo</TabsTrigger>
          <TabsTrigger value="categoria-c">C - Aluguéis</TabsTrigger>
        </TabsList>

        <TabsContent value="categoria-a" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Categoria A - Dados Principais</CardTitle>
              <CardDescription>
                Informações essenciais do evento (17 campos)
              </CardDescription>
            </CardHeader>
            <CardContent>
              {renderFields(categoryA)}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="categoria-b" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Categoria B - Dados Iniciais do Anexo</CardTitle>
              <CardDescription>
                Informações do anexo do contrato (2 campos)
              </CardDescription>
            </CardHeader>
            <CardContent>
              {renderFields(categoryB)}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="categoria-c" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Categoria C - Aluguéis</CardTitle>
              <CardDescription>
                Itens de aluguel e equipamentos (10 campos)
              </CardDescription>
            </CardHeader>
            <CardContent>
              {renderFields(categoryC)}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <div className="flex gap-4 justify-end">
        <Button variant="outline" onClick={onClose}>
          Cancelar
        </Button>
        <Button onClick={handleSave} className="bg-primary">
          Salvar Contrato
        </Button>
      </div>
    </div>
  );
}
