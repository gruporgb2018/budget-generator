/**
 * Página de Novo Orçamento - Criação de orçamento com dados do cliente e seleção de itens
 */

import { useState } from 'react';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowLeft, Plus, Trash2 } from 'lucide-react';
import { useBudgetContext } from '@/contexts/BudgetContext';
import { ClientData, SelectedBudgetItem, ItemCategory } from '@/types';

const CATEGORIES: { id: ItemCategory; label: string }[] = [
  { id: 'entrada', label: 'Entradas' },
  { id: 'prato_principal', label: 'Prato Principal' },
  { id: 'sobremesa', label: 'Sobremesa' },
  { id: 'bebida', label: 'Bebidas' },
  { id: 'special_line', label: 'Special Line' },
  { id: 'materiais_locados', label: 'Materiais Locados' },
  { id: 'fixo', label: 'Itens Fixos' },
  { id: 'equipe', label: 'Equipe' },
];

export default function NewBudgetPage() {
  const [, navigate] = useLocation();
  const { state, addNewBudget, getItemsByCategory } = useBudgetContext();

  // Estado do formulário de cliente
  const [clientData, setClientData] = useState<ClientData>({
    name: '',
    eventType: '',
    eventDate: '',
    guestCount: 0,
    location: '',
  });

  // Estado dos itens selecionados
  const [selectedItems, setSelectedItems] = useState<SelectedBudgetItem[]>([]);

  // Estado do desconto
  const [discountType, setDiscountType] = useState<'percentage' | 'fixed'>('percentage');
  const [discountValue, setDiscountValue] = useState(0);

  // Função para adicionar item
  const handleAddItem = (itemId: string) => {
    const item = state.items.find(i => i.id === itemId);
    if (item) {
      const multiplier = item.multiplier || 1;
      const quantity = (clientData.guestCount || 1) * multiplier;
      const subtotal = item.costPerUnit * quantity;
      
      const existingItem = selectedItems.find(si => si.itemId === itemId);
      if (existingItem) {
        // Atualizar quantidade
        setSelectedItems(
          selectedItems.map(si =>
            si.itemId === itemId
              ? {
                  ...si,
                  multiplier,
                  quantity,
                  subtotal,
                }
              : si
          )
        );
      } else {
        // Adicionar novo item
        const newItem: SelectedBudgetItem = {
          itemId,
          category: item.category,
          name: item.name,
          costPerUnit: item.costPerUnit,
          multiplier,
          quantity,
          subtotal,
        };
        setSelectedItems([...selectedItems, newItem]);
      }
    }
  };

  // Função para remover item
  const handleRemoveItem = (itemId: string) => {
    setSelectedItems(selectedItems.filter(si => si.itemId !== itemId));
  };

  // Função para calcular totais
  const calculateTotals = () => {
    const subtotal = selectedItems.reduce((sum, item) => sum + item.subtotal, 0);
    
    // Calcular desconto
    let discountAmount = 0;
    if (discountValue > 0) {
      if (discountType === 'percentage') {
        discountAmount = (subtotal * discountValue) / 100;
      } else {
        discountAmount = discountValue;
      }
    }

    const subtotalAfterDiscount = subtotal - discountAmount;
    const profitAmount = (subtotalAfterDiscount * state.company.profitMargin) / 100;
    const total = subtotalAfterDiscount + profitAmount;

    return { subtotal, discountAmount, profitAmount, total };
  };

  // Função para salvar orçamento
  const handleSaveBudget = () => {
    if (!clientData.name || selectedItems.length === 0) {
      alert('Por favor, preencha o nome do cliente e selecione pelo menos um item.');
      return;
    }

    const { subtotal, discountAmount, profitAmount, total } = calculateTotals();

    addNewBudget({
      clientData,
      selectedItems,
      subtotal,
      discountType: discountValue > 0 ? discountType : undefined,
      discountValue: discountValue > 0 ? discountValue : undefined,
      discountAmount: discountAmount > 0 ? discountAmount : undefined,
      profitAmount,
      total,
    });

    alert('Orçamento salvo com sucesso!');
    navigate('/consult-budgets');
  };

  const { subtotal, discountAmount, profitAmount, total } = calculateTotals();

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
          <h1 className="text-3xl font-bold text-primary">Novo Orçamento</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Coluna Esquerda - Dados do Cliente */}
          <div className="lg:col-span-1">
            <Card className="card-wine p-6">
              <h2 className="text-xl font-bold text-primary mb-4">
                Dados do Cliente
              </h2>

              <div className="space-y-4">
                <div>
                  <label className="label-wine">Nome do Cliente</label>
                  <input
                    type="text"
                    className="input-wine"
                    value={clientData.name}
                    onChange={(e) =>
                      setClientData({ ...clientData, name: e.target.value })
                    }
                    placeholder="Ex: João Silva"
                  />
                </div>

                <div>
                  <label className="label-wine">Tipo de Evento</label>
                  <input
                    type="text"
                    className="input-wine"
                    value={clientData.eventType}
                    onChange={(e) =>
                      setClientData({ ...clientData, eventType: e.target.value })
                    }
                    placeholder="Ex: Casamento, Aniversário"
                  />
                </div>

                <div>
                  <label className="label-wine">Data do Evento</label>
                  <input
                    type="date"
                    className="input-wine"
                    value={clientData.eventDate}
                    onChange={(e) =>
                      setClientData({ ...clientData, eventDate: e.target.value })
                    }
                  />
                </div>

                <div>
                  <label className="label-wine">Número de Convidados</label>
                  <input
                    type="number"
                    className="input-wine"
                    value={clientData.guestCount}
                    onChange={(e) =>
                      setClientData({
                        ...clientData,
                        guestCount: parseInt(e.target.value) || 0,
                      })
                    }
                    placeholder="0"
                    min="0"
                  />
                </div>

                <div>
                  <label className="label-wine">Local do Evento</label>
                  <input
                    type="text"
                    className="input-wine"
                    value={clientData.location}
                    onChange={(e) =>
                      setClientData({ ...clientData, location: e.target.value })
                    }
                    placeholder="Ex: Salão de Festas"
                  />
                </div>

                <div>
                  <label className="label-wine">Telefone (WhatsApp)</label>
                  <input
                    type="tel"
                    className="input-wine"
                    value={clientData.phone || ''}
                    onChange={(e) =>
                      setClientData({ ...clientData, phone: e.target.value })
                    }
                    placeholder="(11) 99999-9999"
                  />
                  <p className="text-xs text-muted-foreground mt-1">Opcional - Para enviar via WhatsApp</p>
                </div>

                {/* Seção de Desconto */}
                <div className="border-t-2 border-primary pt-4 mt-4">
                  <h3 className="font-semibold text-primary mb-3">Desconto (Opcional)</h3>
                  
                  <div className="flex gap-2 mb-3">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="discountType"
                        value="percentage"
                        checked={discountType === 'percentage'}
                        onChange={(e) => setDiscountType(e.target.value as 'percentage')}
                        className="w-4 h-4"
                      />
                      <span className="text-sm">Percentual (%)</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="discountType"
                        value="fixed"
                        checked={discountType === 'fixed'}
                        onChange={(e) => setDiscountType(e.target.value as 'fixed')}
                        className="w-4 h-4"
                      />
                      <span className="text-sm">Fixo (R$)</span>
                    </label>
                  </div>

                  <input
                    type="number"
                    className="input-wine"
                    value={discountValue}
                    onChange={(e) => setDiscountValue(parseFloat(e.target.value) || 0)}
                    placeholder={discountType === 'percentage' ? '0' : '0.00'}
                    min="0"
                    step={discountType === 'percentage' ? '1' : '0.01'}
                  />
                </div>
              </div>
            </Card>
          </div>

          {/* Coluna do Meio - Adicionar Itens */}
          <div className="lg:col-span-1">
            <Card className="card-wine p-6">
              <h2 className="text-xl font-bold text-primary mb-4">
                Adicionar Itens
              </h2>

              <div className="space-y-4 max-h-96 overflow-y-auto">
                {CATEGORIES.map((category) => {
                  const items = getItemsByCategory(category.id);
                  return (
                    <div key={category.id}>
                      <h3 className="font-semibold text-primary text-sm mb-2">
                        {category.label}
                      </h3>
                      {items.length === 0 ? (
                        <p className="text-xs text-muted-foreground italic">
                          Nenhum item cadastrado
                        </p>
                      ) : (
                        <div className="space-y-2">
                          {items.map((item) => (
                            <button
                              key={item.id}
                              onClick={() => handleAddItem(item.id)}
                              className="w-full text-left p-2 bg-muted hover:bg-accent/20 rounded text-sm transition-colors"
                            >
                              <div className="flex justify-between items-start">
                                <span className="font-medium text-foreground">
                                  {item.name}
                                </span>
                                <span className="text-accent font-semibold">
                                  R$ {item.costPerUnit.toFixed(2)}
                                </span>
                              </div>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </Card>
          </div>

          {/* Coluna Direita - Itens Selecionados e Totais */}
          <div className="lg:col-span-1">
            <Card className="card-wine p-6">
              <h2 className="text-xl font-bold text-primary mb-4">
                Itens Selecionados
              </h2>

              <div className="space-y-4">
                {selectedItems.length === 0 ? (
                  <p className="text-muted-foreground italic text-center py-8">
                    Nenhum item selecionado
                  </p>
                ) : (
                  <div className="space-y-2 max-h-40 overflow-y-auto">
                    {selectedItems.map((item) => (
                      <div
                        key={item.itemId}
                        className="flex justify-between items-center p-2 bg-muted rounded"
                      >
                        <div className="flex-1">
                          <p className="font-medium text-sm text-foreground">
                            {item.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            R$ {item.costPerUnit.toFixed(2)} × {item.quantity}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-accent">
                            R$ {item.subtotal.toFixed(2)}
                          </span>
                          <button
                            onClick={() => handleRemoveItem(item.itemId)}
                            className="p-1 hover:bg-destructive/20 rounded transition-colors"
                          >
                            <Trash2 className="w-4 h-4 text-destructive" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <div className="border-t-2 border-primary pt-4 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-foreground">Subtotal:</span>
                    <span className="font-semibold text-foreground">
                      R$ {subtotal.toFixed(2)}
                    </span>
                  </div>
                  {discountAmount > 0 && (
                    <div className="flex justify-between">
                      <span className="text-foreground">
                        {discountType === 'percentage'
                          ? `Desconto (${discountValue}%):`
                          : 'Desconto (Fixo):'}
                      </span>
                      <span className="text-accent font-semibold">
                        -R$ {discountAmount.toFixed(2)}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-foreground">
                      Lucro ({state.company.profitMargin}%):
                    </span>
                    <span className="font-semibold text-accent">
                      R$ {profitAmount.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between bg-primary/10 p-2 rounded">
                    <span className="font-bold text-primary">Total:</span>
                    <span className="font-bold text-primary text-lg">
                      R$ {total.toFixed(2)}
                    </span>
                  </div>
                </div>

                <button
                  onClick={handleSaveBudget}
                  className="btn-wine w-full mt-4"
                >
                  <Plus className="w-4 h-4 inline mr-2" />
                  Salvar Orçamento
                </button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
