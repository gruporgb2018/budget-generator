/**
 * Página de Configurações e Cadastros - Gerenciar dados da empresa e itens
 */

import { useState } from 'react';
import { useLocation } from 'wouter';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowLeft, Plus, Trash2, Edit2 } from 'lucide-react';
import { useBudgetContext } from '@/contexts/BudgetContext';
import { BudgetItem, ItemCategory } from '@/types';
import GoogleDriveSync from '@/components/GoogleDriveSync';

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

export default function SettingsPage() {
  const [, navigate] = useLocation();
  const { state, updateCompany, addItem, updateItem, deleteItem } = useBudgetContext();

  const [companyForm, setCompanyForm] = useState(state.company);

  const [newItemForm, setNewItemForm] = useState({
    category: 'entrada' as ItemCategory,
    name: '',
    costPerUnit: 0,
    multiplier: 1,
    description: '',
  });

  const [editingItemId, setEditingItemId] = useState<string | null>(null);
  const [editingItemForm, setEditingItemForm] = useState<Partial<BudgetItem>>({});

  const handleSaveCompany = () => {
    updateCompany(companyForm);
    alert('Dados da empresa salvos com sucesso!');
  };

  const handleAddItem = () => {
    if (!newItemForm.name || newItemForm.costPerUnit <= 0) {
      alert('Por favor, preencha o nome e o custo do item.');
      return;
    }
    addItem({
      category: newItemForm.category,
      name: newItemForm.name,
      costPerUnit: newItemForm.costPerUnit,
      multiplier: newItemForm.multiplier || 1,
      description: newItemForm.description,
    });
    setNewItemForm({
      category: 'entrada',
      name: '',
      costPerUnit: 0,
      multiplier: 1,
      description: '',
    });
    alert('Item adicionado com sucesso!');
  };

  const handleStartEditItem = (item: BudgetItem) => {
    setEditingItemId(item.id);
    setEditingItemForm(item);
  };

  const handleSaveEditItem = () => {
    if (editingItemId && editingItemForm.name && editingItemForm.costPerUnit) {
      updateItem(editingItemId, editingItemForm);
      setEditingItemId(null);
      setEditingItemForm({});
      alert('Item atualizado com sucesso!');
    }
  };

  const handleDeleteItem = (itemId: string) => {
    if (confirm('Tem certeza que deseja excluir este item?')) {
      deleteItem(itemId);
      alert('Item excluído com sucesso!');
    }
  };

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => navigate('/')}
            className="p-2 hover:bg-muted rounded-lg transition-colors"
          >
            <ArrowLeft className="w-6 h-6 text-primary" />
          </button>
          <h1 className="text-3xl font-bold text-primary">Cadastros e Configurações</h1>
        </div>

        <Tabs defaultValue="company" className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-8">
            <TabsTrigger value="company">Dados da Empresa</TabsTrigger>
            <TabsTrigger value="items">Itens do Orçamento</TabsTrigger>
            <TabsTrigger value="profit">Lucro</TabsTrigger>
            <TabsTrigger value="sync">Sincronização</TabsTrigger>
          </TabsList>

          <TabsContent value="company">
            <Card className="card-wine p-6">
              <h2 className="text-2xl font-bold text-primary mb-6">
                Dados da Empresa
              </h2>

              <div className="space-y-4">
                <div>
                  <label className="label-wine">Nome da Empresa</label>
                  <input
                    type="text"
                    className="input-wine"
                    value={companyForm.name}
                    onChange={(e) =>
                      setCompanyForm({ ...companyForm, name: e.target.value })
                    }
                  />
                </div>

                <div>
                  <label className="label-wine">Informações da Empresa</label>
                  <textarea
                    className="input-wine h-16"
                    value={companyForm.companyInfo}
                    onChange={(e) =>
                      setCompanyForm({ ...companyForm, companyInfo: e.target.value })
                    }
                    placeholder="Endereço, localização ou outras informações (até 2 linhas)"
                  />
                </div>

                <div>
                  <label className="label-wine">Telefone</label>
                  <input
                    type="tel"
                    className="input-wine"
                    value={companyForm.phone}
                    onChange={(e) =>
                      setCompanyForm({ ...companyForm, phone: e.target.value })
                    }
                  />
                </div>

                <div>
                  <label className="label-wine">Email</label>
                  <input
                    type="email"
                    className="input-wine"
                    value={companyForm.email}
                    onChange={(e) =>
                      setCompanyForm({ ...companyForm, email: e.target.value })
                    }
                  />
                </div>

                <div>
                  <label className="label-wine">Logo (URL ou Base64)</label>
                  <input
                    type="text"
                    className="input-wine"
                    value={companyForm.logo}
                    onChange={(e) =>
                      setCompanyForm({ ...companyForm, logo: e.target.value })
                    }
                    placeholder="Cole a URL ou código base64 da logo"
                  />
                </div>

                <div>
                  <label className="label-wine">Observações para o Rodapé</label>
                  <textarea
                    className="input-wine h-24"
                    value={companyForm.footerNotes}
                    onChange={(e) =>
                      setCompanyForm({ ...companyForm, footerNotes: e.target.value })
                    }
                  />
                </div>

                <button
                  onClick={handleSaveCompany}
                  className="btn-wine w-full"
                >
                  Salvar Dados da Empresa
                </button>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="items">
            <div className="space-y-8">
              <Card className="card-wine p-6">
                <h2 className="text-2xl font-bold text-primary mb-6">
                  Adicionar Novo Item
                </h2>

                <div className="space-y-4">
                  <div>
                    <label className="label-wine">Categoria</label>
                    <select
                      className="input-wine"
                      value={newItemForm.category}
                      onChange={(e) =>
                        setNewItemForm({
                          ...newItemForm,
                          category: e.target.value as ItemCategory,
                        })
                      }
                    >
                      {CATEGORIES.map((cat) => (
                        <option key={cat.id} value={cat.id}>
                          {cat.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="label-wine">Nome do Item</label>
                    <input
                      type="text"
                      className="input-wine"
                      value={newItemForm.name}
                      onChange={(e) =>
                        setNewItemForm({ ...newItemForm, name: e.target.value })
                      }
                      placeholder="Ex: Entrada de Camarão"
                    />
                  </div>

                  <div>
                    <label className="label-wine">Custo Unitário (R$)</label>
                    <input
                      type="number"
                      className="input-wine"
                      value={newItemForm.costPerUnit}
                      onChange={(e) =>
                        setNewItemForm({
                          ...newItemForm,
                          costPerUnit: parseFloat(e.target.value) || 0,
                        })
                      }
                      placeholder="0.00"
                      step="0.01"
                      min="0"
                    />
                  </div>

                  <div>
                    <label className="label-wine">Multiplicador por Pessoa</label>
                    <input
                      type="number"
                      className="input-wine"
                      value={newItemForm.multiplier || 1}
                      onChange={(e) =>
                        setNewItemForm({
                          ...newItemForm,
                          multiplier: parseFloat(e.target.value) || 1,
                        })
                      }
                      placeholder="1"
                      step="0.1"
                      min="0.1"
                    />
                    <p className="text-xs text-muted-foreground mt-1">Ex: 1 para bolo, 8 para salgadinhos</p>
                  </div>

                  <div>
                    <label className="label-wine">Descrição (Opcional)</label>
                    <textarea
                      className="input-wine h-16"
                      value={newItemForm.description}
                      onChange={(e) =>
                        setNewItemForm({
                          ...newItemForm,
                          description: e.target.value,
                        })
                      }
                      placeholder="Descrição adicional do item"
                    />
                  </div>

                  <button
                    onClick={handleAddItem}
                    className="btn-gold w-full flex items-center justify-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    Adicionar Item
                  </button>
                </div>
              </Card>

              {CATEGORIES.map((category) => {
                const items = state.items.filter(
                  (item) => item.category === category.id
                );
                return (
                  <Card key={category.id} className="card-wine p-6">
                    <h3 className="text-xl font-bold text-primary mb-4">
                      {category.label}
                    </h3>

                    {items.length === 0 ? (
                      <p className="text-muted-foreground italic">
                        Nenhum item cadastrado nesta categoria.
                      </p>
                    ) : (
                      <div className="space-y-3">
                        {items.map((item) => (
                          <div
                            key={item.id}
                            className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 p-4 bg-muted rounded-lg"
                          >
                            {editingItemId === item.id ? (
                              <div className="flex-1 space-y-2">
                                <input
                                  type="text"
                                  className="input-wine"
                                  value={editingItemForm.name || ''}
                                  onChange={(e) =>
                                    setEditingItemForm({
                                      ...editingItemForm,
                                      name: e.target.value,
                                    })
                                  }
                                />
                                <input
                                  type="number"
                                  className="input-wine"
                                  value={editingItemForm.costPerUnit || 0}
                                  onChange={(e) =>
                                    setEditingItemForm({
                                      ...editingItemForm,
                                      costPerUnit: parseFloat(e.target.value) || 0,
                                    })
                                  }
                                  step="0.01"
                                  min="0"
                                />
                                <input
                                  type="number"
                                  className="input-wine"
                                  placeholder="Multiplicador (ex: 8)"
                                  value={editingItemForm.multiplier || 1}
                                  onChange={(e) =>
                                    setEditingItemForm({
                                      ...editingItemForm,
                                      multiplier: parseFloat(e.target.value) || 1,
                                    })
                                  }
                                  step="0.1"
                                  min="0.1"
                                />
                              </div>
                            ) : (
                              <div className="flex-1">
                                <p className="font-semibold text-foreground">
                                  {item.name}
                                </p>
                                <p className="text-sm text-muted-foreground">
                                  R$ {item.costPerUnit.toFixed(2)} {item.multiplier && item.multiplier !== 1 ? `× ${item.multiplier} por pessoa` : ''}
                                </p>
                              </div>
                            )}

                            <div className="flex gap-2">
                              {editingItemId === item.id ? (
                                <>
                                  <button
                                    onClick={handleSaveEditItem}
                                    className="btn-wine flex-1"
                                  >
                                    Salvar
                                  </button>
                                  <button
                                    onClick={() => setEditingItemId(null)}
                                    className="btn-wine-outline flex-1"
                                  >
                                    Cancelar
                                  </button>
                                </>
                              ) : (
                                <>
                                  <button
                                    onClick={() => handleStartEditItem(item)}
                                    className="btn-wine-outline flex items-center gap-2"
                                  >
                                    <Edit2 className="w-4 h-4" />
                                    Editar
                                  </button>
                                  <button
                                    onClick={() => handleDeleteItem(item.id)}
                                    className="btn-wine-outline flex items-center gap-2"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                    Excluir
                                  </button>
                                </>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </Card>
                );
              })}
            </div>
          </TabsContent>

          <TabsContent value="profit">
            <Card className="card-wine p-6">
              <h2 className="text-2xl font-bold text-primary mb-6">
                Configuração de Lucro
              </h2>

              <div className="space-y-4">
                <div>
                  <label className="label-wine">
                    Porcentagem de Lucro (%)
                  </label>
                  <input
                    type="number"
                    className="input-wine"
                    value={companyForm.profitMargin}
                    onChange={(e) =>
                      setCompanyForm({
                        ...companyForm,
                        profitMargin: parseFloat(e.target.value) || 0,
                      })
                    }
                    placeholder="30"
                    min="0"
                    step="0.1"
                  />
                </div>

                <div className="bg-muted p-4 rounded-lg">
                  <p className="text-sm text-muted-foreground mb-2">
                    Exemplo de cálculo:
                  </p>
                  <p className="text-foreground">
                    Se o subtotal for R$ 1.000,00 e o lucro for{' '}
                    <span className="font-bold">{companyForm.profitMargin}%</span>,
                    o total será R${' '}
                    <span className="font-bold">
                      {(
                        1000 +
                        (1000 * companyForm.profitMargin) / 100
                      ).toFixed(2)}
                    </span>
                  </p>
                </div>

                <button
                  onClick={handleSaveCompany}
                  className="btn-wine w-full"
                >
                  Salvar Configuração de Lucro
                </button>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="sync">
            <GoogleDriveSync />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
