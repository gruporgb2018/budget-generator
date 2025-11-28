/**
 * Página de Consultar Orçamentos - Listagem e busca de orçamentos salvos
 */

import { useState } from 'react';
import { useLocation } from 'wouter';
import { Card } from '@/components/ui/card';
import { ArrowLeft, Search, Eye, Copy } from 'lucide-react';
import { useBudgetContext } from '@/contexts/BudgetContext';

export default function ConsultBudgetsPage() {
  const [, navigate] = useLocation();
  const { state, searchBudgets, addNewBudget } = useBudgetContext();
  const [searchQuery, setSearchQuery] = useState('');
  const [duplicateModal, setDuplicateModal] = useState<string | null>(null);
  const [duplicateData, setDuplicateData] = useState({ clientName: '', guestCount: 0 });

  const filteredBudgets = searchQuery
    ? searchBudgets(searchQuery)
    : state.budgets;

  const handleViewBudget = (budgetId: string) => {
    navigate(`/budget-preview/${budgetId}`);
  };

  const handleDuplicateBudget = (budgetId: string) => {
    setDuplicateModal(budgetId);
    setDuplicateData({ clientName: '', guestCount: 0 });
  };

  const handleConfirmDuplicate = () => {
    if (!duplicateModal || !duplicateData.clientName || duplicateData.guestCount === 0) {
      alert('Por favor, preencha o nome do cliente e número de convidados.');
      return;
    }

    const originalBudget = state.budgets.find(b => b.id === duplicateModal);
    if (!originalBudget) return;

    // Clonar itens com nova quantidade
    const clonedItems = originalBudget.selectedItems.map(item => ({
      ...item,
      quantity: duplicateData.guestCount,
      subtotal: item.costPerUnit * duplicateData.guestCount,
    }));

    // Recalcular totais
    const subtotal = clonedItems.reduce((sum, item) => sum + item.subtotal, 0);
    let discountAmount = 0;
    if (originalBudget.discountAmount && originalBudget.discountAmount > 0) {
      if (originalBudget.discountType === 'percentage') {
        discountAmount = (subtotal * (originalBudget.discountValue || 0)) / 100;
      } else {
        discountAmount = originalBudget.discountValue || 0;
      }
    }
    const subtotalAfterDiscount = subtotal - discountAmount;
    const profitAmount = (subtotalAfterDiscount * state.company.profitMargin) / 100;
    const total = subtotalAfterDiscount + profitAmount;

    // Criar novo orçamento
    addNewBudget({
      clientData: {
        name: duplicateData.clientName,
        eventType: originalBudget.clientData.eventType,
        eventDate: '',
        guestCount: duplicateData.guestCount,
        location: originalBudget.clientData.location,
      },
      selectedItems: clonedItems,
      subtotal,
      discountType: originalBudget.discountType,
      discountValue: originalBudget.discountValue,
      discountAmount: discountAmount > 0 ? discountAmount : undefined,
      profitAmount,
      total,
    });

    alert('Orçamento duplicado com sucesso!');
    setDuplicateModal(null);
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('pt-BR');
  };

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
          <h1 className="text-3xl font-bold text-primary">Consultar Orçamentos</h1>
        </div>

        {/* Barra de Busca */}
        <Card className="card-wine p-6 mb-8">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Buscar por nome do cliente..."
                className="input-wine pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </Card>

        {/* Lista de Orçamentos */}
        {filteredBudgets.length === 0 ? (
          <Card className="card-wine p-12 text-center">
            <p className="text-muted-foreground text-lg mb-4">
              {searchQuery
                ? 'Nenhum orçamento encontrado com esse critério.'
                : 'Nenhum orçamento cadastrado ainda.'}
            </p>
            <button
              onClick={() => navigate('/new-budget')}
              className="btn-wine"
            >
              Criar Novo Orçamento
            </button>
          </Card>
        ) : (
          <div className="space-y-4">
            {filteredBudgets.map((budget) => (
              <Card
                key={budget.id}
                className="card-wine p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-primary mb-2">
                      {budget.clientData.name}
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Tipo de Evento</p>
                        <p className="font-semibold text-foreground">
                          {budget.clientData.eventType}
                        </p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Data</p>
                        <p className="font-semibold text-foreground">
                          {formatDate(budget.clientData.eventDate)}
                        </p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Convidados</p>
                        <p className="font-semibold text-foreground">
                          {budget.clientData.guestCount}
                        </p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Total</p>
                        <p className="font-bold text-accent text-lg">
                          R$ {budget.total.toFixed(2)}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleDuplicateBudget(budget.id)}
                      className="btn-wine flex items-center gap-2 whitespace-nowrap"
                    >
                      <Copy className="w-4 h-4" />
                      Duplicar
                    </button>
                    <button
                      onClick={() => handleViewBudget(budget.id)}
                      className="btn-gold flex items-center gap-2 whitespace-nowrap"
                    >
                      <Eye className="w-4 h-4" />
                      Visualizar
                    </button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Modal de Duplicação */}
        {duplicateModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <Card className="card-wine p-6 max-w-md w-full">
              <h2 className="text-2xl font-bold text-primary mb-4">Duplicar Orçamento</h2>
              
              <div className="space-y-4 mb-6">
                <div>
                  <label className="label-wine">Nome do Cliente</label>
                  <input
                    type="text"
                    className="input-wine"
                    value={duplicateData.clientName}
                    onChange={(e) => setDuplicateData({ ...duplicateData, clientName: e.target.value })}
                    placeholder="Ex: João Silva"
                  />
                </div>

                <div>
                  <label className="label-wine">Número de Convidados</label>
                  <input
                    type="number"
                    className="input-wine"
                    value={duplicateData.guestCount}
                    onChange={(e) => setDuplicateData({ ...duplicateData, guestCount: parseInt(e.target.value) || 0 })}
                    placeholder="0"
                    min="1"
                  />
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => setDuplicateModal(null)}
                  className="flex-1 px-4 py-2 border-2 border-primary text-primary rounded-lg hover:bg-primary/10 transition-colors font-semibold"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleConfirmDuplicate}
                  className="btn-wine flex-1"
                >
                  Duplicar
                </button>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
