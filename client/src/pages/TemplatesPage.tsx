/**
 * Página de Modelos de Orçamento - Templates pré-configurados
 */

import { useState } from 'react';
import { useLocation } from 'wouter';
import { ArrowLeft, Plus, Copy } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { useBudgetContext } from '@/contexts/BudgetContext';
import { ClientData, SelectedBudgetItem } from '@/types';

interface Template {
  id: string;
  name: string;
  description: string;
  icon: string;
  defaultEventType: string;
  suggestedItems: {
    category: string;
    itemNames: string[];
  }[];
}

const TEMPLATES: Template[] = [
  {
    id: 'casamento-basico',
    name: 'Casamento Básico',
    description: 'Template para casamentos com itens essenciais',
    icon: '💍',
    defaultEventType: 'Casamento',
    suggestedItems: [
      { category: 'entrada', itemNames: ['Entrada Clássica', 'Entrada Especial'] },
      { category: 'prato_principal', itemNames: ['Prato Principal Tradicional'] },
      { category: 'sobremesa', itemNames: ['Bolo de Casamento', 'Docinhos'] },
      { category: 'bebida', itemNames: ['Bebida Refrescante'] },
      { category: 'special_line', itemNames: ['Champagne'] },
    ],
  },
  {
    id: 'evento-corporativo',
    name: 'Evento Corporativo',
    description: 'Template para eventos e reuniões empresariais',
    icon: '🏢',
    defaultEventType: 'Evento Corporativo',
    suggestedItems: [
      { category: 'entrada', itemNames: ['Entrada Executiva'] },
      { category: 'prato_principal', itemNames: ['Prato Principal Premium'] },
      { category: 'sobremesa', itemNames: ['Sobremesa Elegante'] },
      { category: 'bebida', itemNames: ['Bebida Refrescante', 'Café'] },
      { category: 'extra', itemNames: ['Serviço de Garçom'] },
    ],
  },
  {
    id: 'aniversario-adulto',
    name: 'Aniversário Adulto',
    description: 'Template para festas de aniversário de adultos',
    icon: '🎂',
    defaultEventType: 'Aniversário',
    suggestedItems: [
      { category: 'entrada', itemNames: ['Entrada Festiva'] },
      { category: 'prato_principal', itemNames: ['Prato Principal Saboroso'] },
      { category: 'sobremesa', itemNames: ['Bolo de Aniversário'] },
      { category: 'bebida', itemNames: ['Bebida Refrescante', 'Vinho'] },
      { category: 'special_line', itemNames: ['Champagne'] },
    ],
  },
  {
    id: 'aniversario-infantil',
    name: 'Aniversário Infantil',
    description: 'Template para festas de aniversário de crianças',
    icon: '🎉',
    defaultEventType: 'Aniversário Infantil',
    suggestedItems: [
      { category: 'entrada', itemNames: ['Entrada Infantil'] },
      { category: 'prato_principal', itemNames: ['Prato Principal Infantil'] },
      { category: 'sobremesa', itemNames: ['Bolo Infantil', 'Docinhos Coloridos'] },
      { category: 'bebida', itemNames: ['Suco Natural', 'Refrigerante'] },
      { category: 'extra', itemNames: ['Decoração Temática'] },
    ],
  },
  {
    id: 'formatura',
    name: 'Formatura',
    description: 'Template para festas de formatura',
    icon: '🎓',
    defaultEventType: 'Formatura',
    suggestedItems: [
      { category: 'entrada', itemNames: ['Entrada Elegante'] },
      { category: 'prato_principal', itemNames: ['Prato Principal Premium'] },
      { category: 'sobremesa', itemNames: ['Bolo de Formatura'] },
      { category: 'bebida', itemNames: ['Bebida Refrescante', 'Vinho'] },
      { category: 'special_line', itemNames: ['Champagne'] },
    ],
  },
  {
    id: 'confraternizacao',
    name: 'Confraternização',
    description: 'Template para confraternizações e happy hours',
    icon: '🍽️',
    defaultEventType: 'Confraternização',
    suggestedItems: [
      { category: 'entrada', itemNames: ['Entrada Casual'] },
      { category: 'prato_principal', itemNames: ['Prato Principal Variado'] },
      { category: 'sobremesa', itemNames: ['Doces Variados'] },
      { category: 'bebida', itemNames: ['Bebida Refrescante', 'Cerveja'] },
      { category: 'extra', itemNames: ['Petiscos'] },
    ],
  },
];

export default function TemplatesPage() {
  const [, navigate] = useLocation();
  const { state, addNewBudget, getItemsByCategory } = useBudgetContext();
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);
  const [clientName, setClientName] = useState('');
  const [guestCount, setGuestCount] = useState(0);

  const handleUseTemplate = (template: Template) => {
    setSelectedTemplate(template);
    setClientName('');
    setGuestCount(0);
  };

  const handleCreateBudgetFromTemplate = () => {
    if (!selectedTemplate || !clientName || guestCount === 0) {
      alert('Por favor, preencha o nome do cliente e número de convidados.');
      return;
    }

    // Coletar itens sugeridos
    const selectedItems: SelectedBudgetItem[] = [];

    selectedTemplate.suggestedItems.forEach((suggestion) => {
      const categoryItems = getItemsByCategory(suggestion.category);
      
      // Tentar encontrar itens com os nomes sugeridos
      suggestion.itemNames.forEach((itemName) => {
        const matchedItem = categoryItems.find(
          (item) => item.name.toLowerCase().includes(itemName.toLowerCase())
        );

        if (matchedItem && !selectedItems.find(si => si.itemId === matchedItem.id)) {
          const newItem: SelectedBudgetItem = {
            itemId: matchedItem.id,
            category: matchedItem.category,
            name: matchedItem.name,
            costPerUnit: matchedItem.costPerUnit,
            quantity: guestCount,
            subtotal: matchedItem.costPerUnit * guestCount,
          };
          selectedItems.push(newItem);
        }
      });
    });

    if (selectedItems.length === 0) {
      alert('Nenhum item cadastrado corresponde ao template. Por favor, cadastre os itens necessários em "Cadastros".');
      return;
    }

    // Calcular totais
    const subtotal = selectedItems.reduce((sum, item) => sum + item.subtotal, 0);
    const profitAmount = (subtotal * state.company.profitMargin) / 100;
    const total = subtotal + profitAmount;

    // Criar orçamento
    addNewBudget({
      clientData: {
        name: clientName,
        eventType: selectedTemplate.defaultEventType,
        eventDate: '',
        guestCount,
        location: '',
      },
      selectedItems,
      subtotal,
      profitAmount,
      total,
    });

    alert(`Orçamento criado a partir do template "${selectedTemplate.name}"!`);
    navigate('/consult-budgets');
  };

  if (selectedTemplate) {
    return (
      <div className="min-h-screen bg-background p-4 md:p-8">
        <div className="max-w-2xl mx-auto">
          {/* Cabeçalho */}
          <div className="flex items-center gap-4 mb-8">
            <button
              onClick={() => setSelectedTemplate(null)}
              className="p-2 hover:bg-muted rounded-lg transition-colors"
            >
              <ArrowLeft className="w-6 h-6 text-primary" />
            </button>
            <h1 className="text-3xl font-bold text-primary">
              {selectedTemplate.icon} {selectedTemplate.name}
            </h1>
          </div>

          <Card className="card-wine p-6">
            <p className="text-muted-foreground mb-6">
              {selectedTemplate.description}
            </p>

            <div className="space-y-4 mb-6">
              <div>
                <label className="label-wine">Nome do Cliente</label>
                <input
                  type="text"
                  className="input-wine"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="Ex: João Silva"
                />
              </div>

              <div>
                <label className="label-wine">Número de Convidados</label>
                <input
                  type="number"
                  className="input-wine"
                  value={guestCount}
                  onChange={(e) => setGuestCount(parseInt(e.target.value) || 0)}
                  placeholder="0"
                  min="1"
                />
              </div>

              <div>
                <label className="label-wine">Tipo de Evento</label>
                <input
                  type="text"
                  className="input-wine"
                  value={selectedTemplate.defaultEventType}
                  disabled
                />
              </div>
            </div>

            <div className="bg-muted p-4 rounded-lg mb-6">
              <h3 className="font-semibold text-primary mb-3">Itens Sugeridos:</h3>
              <div className="space-y-2">
                {selectedTemplate.suggestedItems.map((suggestion) => (
                  <div key={suggestion.category}>
                    <p className="text-sm font-medium text-foreground">
                      {suggestion.category.replace(/_/g, ' ')}:
                    </p>
                    <p className="text-sm text-muted-foreground ml-2">
                      {suggestion.itemNames.join(', ')}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={handleCreateBudgetFromTemplate}
              className="btn-wine w-full"
            >
              <Plus className="w-4 h-4 inline mr-2" />
              Criar Orçamento com Este Template
            </button>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Cabeçalho */}
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => navigate('/')}
            className="p-2 hover:bg-muted rounded-lg transition-colors"
          >
            <ArrowLeft className="w-6 h-6 text-primary" />
          </button>
          <h1 className="text-3xl font-bold text-primary">Modelos de Orçamento</h1>
        </div>

        <p className="text-muted-foreground mb-8">
          Escolha um modelo pré-configurado para acelerar a criação de orçamentos
        </p>

        {/* Grid de Templates */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TEMPLATES.map((template) => (
            <Card
              key={template.id}
              className="card-wine p-6 hover:shadow-lg transition-all duration-300 cursor-pointer"
              onClick={() => handleUseTemplate(template)}
            >
              <div className="text-4xl mb-4">{template.icon}</div>
              <h3 className="text-xl font-bold text-primary mb-2">
                {template.name}
              </h3>
              <p className="text-muted-foreground text-sm mb-4">
                {template.description}
              </p>

              <div className="bg-muted p-3 rounded-lg mb-4">
                <p className="text-xs font-semibold text-primary mb-2">
                  Itens Inclusos:
                </p>
                <ul className="text-xs text-muted-foreground space-y-1">
                  {template.suggestedItems.map((item) => (
                    <li key={item.category}>
                      • {item.itemNames.length} item(ns) de{' '}
                      {item.category.replace(/_/g, ' ')}
                    </li>
                  ))}
                </ul>
              </div>

              <button className="btn-wine w-full flex items-center justify-center gap-2">
                <Copy className="w-4 h-4" />
                Usar Este Template
              </button>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
