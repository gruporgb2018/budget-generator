/**
 * Página de Edição de Orçamento - Editar orçamento existente
 */

import { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowLeft, Plus, Trash2 } from 'lucide-react';
import { useBudgetContext } from '@/contexts/BudgetContext';
import { SelectedBudgetItem, ItemCategory } from '@/types';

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

export default function EditBudgetPage(props: any) {
  const budgetId = props.params?.budgetId || '';
  const [, navigate] = useLocation();
  const { state, getBudget, updateExistingBudget, getItemsByCategory } = useBudgetContext();

  const budget = budgetId ? getBudget(budgetId) : null;

  const [clientData, setClientData] = useState(budget?.clientData || {
    name: '',
    eventType: '',
    eventDate: '',
    guestCount: 0,
    location: '',
  });

  const [selectedItems, setSelectedItems] = useState<SelectedBudgetItem[]>(
    budget?.selectedItems || []
  );

  useEffect(() => {
    if (budget) {
      setClientData(budget.clientData);
      setSelectedItems(budget.selectedItems);
    }
  }, [budget]);

  const handleAddItem = (itemId: string) => {
    const item = state.items.find(i => i.id === itemId);
    if (item) {
      const existingItem = selectedItems.find(si => si.itemId === itemId);
      if (existingItem) {
        setSelectedItems(
          selectedItems.map(si =>
            si.itemId === itemId
              ? {
                  ...si,
                  quantity: clientData.guestCount || 1,
                  subtotal: item.costPerUnit * (clientData.guestCount || 1),
                }
              : si
          )
        );
      } else {
        const newItem: SelectedBudgetItem = {
          itemId,
          category: item.category,
          name: item.name,
          costPerUnit: item.costPerUnit,
          quantity: clientData.guestCount || 1,
          subtotal: item.costPerUnit * (clientData.guestCount || 1),
        };
        setSelectedItems([...selectedItems, newItem]);
      }
    }
  };

  const handleRemoveItem = (itemId: string) => {
    setSelectedItems(selectedItems.filter(si => si.itemId !== itemId));
  };

  const calculateTotals = () => {
    const subtotal = selectedItems.reduce((sum, item) => sum + item.subtotal, 0);
    const profitAmount = (subtotal * state.company.profitMargin) / 100;
    const total = subtotal + profitAmount;
    return { subtotal, profitAmount, total };
  };

  const handleSaveBudget = () => {
    if (!clientData.name || selectedItems.length === 0) {
      alert('Por favor, preencha o nome do cliente e selecione pelo menos um item.');
      return;
    }

    const { subtotal, profitAmount, total } = calculateTotals();

    updateExistingBudget(budgetId, {
      clientData,
      selectedItems,
      subtotal,
      profitAmount,
      total,
    });

    alert('Orçamento atualizado com sucesso!');
    navigate('/manage-budgets');
  };

  if (!budget) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-primary mb-4">
            Orçamento não encontrado
          </h1>
          <button
            onClick={() => navigate('/manage-budgets')}
            className="btn-wine"
          >
            Voltar para Gerenciar Orçamentos
          </button>
        </div>
      </div>
    );
  }

  const { subtotal, profitAmount, total } = calculateTotals();

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => navigate('/manage-budgets')}
            className="p-2 hover:bg-muted rounded-lg transition-colors"
          >
            <ArrowLeft className="w-6 h-6 text-primary" />
          </button>
          <h1 className="text-3xl font-bold text-primary">Editar Orçamento</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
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
              </div>
            </Card>
          </div>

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
                  Salvar Alterações
                </button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
