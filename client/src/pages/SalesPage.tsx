/**
 * Página de Vendas - Listagem de vendas realizadas (orçamentos convertidos)
 */

import { useLocation } from 'wouter';
import { Card } from '@/components/ui/card';
import { ArrowLeft, Eye } from 'lucide-react';
import { useBudgetContext } from '@/contexts/BudgetContext';

export default function SalesPage() {
  const [, navigate] = useLocation();
  const { getSales } = useBudgetContext();

  const sales = getSales();

  // Calcular totais
  const totalSalesAmount = sales.reduce((sum, sale) => sum + sale.total, 0);
  const totalCost = sales.reduce((sum, sale) => sum + sale.subtotal, 0);
  const totalProfit = sales.reduce((sum, sale) => sum + sale.profitAmount, 0);
  const totalDiscount = sales.reduce((sum, sale) => sum + (sale.discountAmount || 0), 0);

  const formatDate = (dateString: string) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('pt-BR');
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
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
          <h1 className="text-3xl font-bold text-primary">Vendas Realizadas</h1>
        </div>

        {/* Cards de Resumo */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="card-wine p-6">
            <p className="text-sm text-muted-foreground mb-1">Total de Vendas</p>
            <p className="text-2xl font-bold text-primary">
              {formatCurrency(totalSalesAmount)}
            </p>
            <p className="text-xs text-muted-foreground mt-2">{sales.length} venda(s)</p>
          </Card>

          <Card className="card-wine p-6">
            <p className="text-sm text-muted-foreground mb-1">Custo Total de Eventos</p>
            <p className="text-2xl font-bold text-primary">
              {formatCurrency(totalCost)}
            </p>
          </Card>

          <Card className="card-wine p-6">
            <p className="text-sm text-muted-foreground mb-1">Lucro Real</p>
            <p className="text-2xl font-bold text-accent">
              {formatCurrency(totalProfit)}
            </p>
          </Card>

          <Card className="card-wine p-6">
            <p className="text-sm text-muted-foreground mb-1">Descontos Concedidos</p>
            <p className="text-2xl font-bold text-destructive">
              {formatCurrency(totalDiscount)}
            </p>
          </Card>
        </div>

        {/* Lista de Vendas */}
        {sales.length === 0 ? (
          <Card className="card-wine p-12 text-center">
            <p className="text-muted-foreground text-lg mb-4">
              Nenhuma venda realizada ainda.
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
            {sales.map((sale) => (
              <Card
                key={sale.id}
                className="card-wine p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-primary mb-2">
                      {sale.clientData.name}
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Tipo de Evento</p>
                        <p className="font-semibold text-foreground">
                          {sale.clientData.eventType}
                        </p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Data do Evento</p>
                        <p className="font-semibold text-foreground">
                          {formatDate(sale.clientData.eventDate)}
                        </p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Convidados</p>
                        <p className="font-semibold text-foreground">
                          {sale.clientData.guestCount}
                        </p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Custo do Evento</p>
                        <p className="font-semibold text-foreground">
                          {formatCurrency(sale.subtotal)}
                        </p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Lucro Realizado</p>
                        <p className="font-bold text-accent">
                          {formatCurrency(sale.profitAmount)}
                        </p>
                      </div>
                    </div>
                    <div className="mt-3 pt-3 border-t border-muted">
                      <p className="text-sm">
                        <span className="text-muted-foreground">Valor Total da Venda: </span>
                        <span className="font-bold text-primary text-lg">
                          {formatCurrency(sale.total)}
                        </span>
                      </p>
                      {sale.discountAmount && sale.discountAmount > 0 && (
                        <p className="text-xs text-destructive mt-1">
                          Desconto aplicado: {formatCurrency(sale.discountAmount)}
                        </p>
                      )}
                      <p className="text-xs text-muted-foreground mt-1">
                        Convertida em: {formatDate(sale.convertedAt)}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => navigate(`/budget-preview/${sale.budgetId}`)}
                    className="btn-gold flex items-center gap-2 whitespace-nowrap"
                  >
                    <Eye className="w-4 h-4" />
                    Ver Detalhes
                  </button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
