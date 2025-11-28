/**
 * Página de Dashboard - Análises e gráficos de desempenho
 */

import { useMemo } from 'react';
import { useLocation } from 'wouter';
import { ArrowLeft, TrendingUp, Users, DollarSign, Calendar } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { useBudgetContext } from '@/contexts/BudgetContext';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function DashboardPage() {
  const [, navigate] = useLocation();
  const { state, getSales } = useBudgetContext();
  const sales = getSales();

  // Calcular estatu00edsticas
  const stats = useMemo(() => {
    const budgets = state.budgets;
    const allSales = sales || [];

    if (budgets.length === 0 && allSales.length === 0) {
      return {
        totalRevenue: 0,
        averageTicket: 0,
        totalBudgets: 0,
        totalGuests: 0,
        totalSales: 0,
        totalProfit: 0,
        conversionRate: 0,
        monthlyData: [],
        itemsData: [],
        eventTypesData: [],
      };
    }

    // Total de faturamento (ouçamentos + vendas)
    const budgetRevenue = budgets.reduce((sum, b) => sum + b.total, 0);
    const salesRevenue = allSales.reduce((sum, s) => sum + s.total, 0);
    const totalRevenue = budgetRevenue + salesRevenue;

    // Ticket mu00e9dio
    const totalBudgetsCount = budgets.length + allSales.length;
    const averageTicket = totalBudgetsCount > 0 ? totalRevenue / totalBudgetsCount : 0;
    
    // Lucro total de vendas
    const totalProfit = allSales.reduce((sum, s) => sum + s.profitAmount, 0);
    
    // Taxa de conversão
    const conversionRate = budgets.length > 0 ? (allSales.length / budgets.length) * 100 : 0;

    // Total de convidados
    const totalGuests = budgets.reduce((sum, b) => sum + b.clientData.guestCount, 0);

    // Dados por mês
    const monthlyMap: Record<string, number> = {};
    budgets.forEach((budget) => {
      const date = new Date(budget.createdAt);
      const monthKey = `${date.getMonth() + 1}/${date.getFullYear()}`;
      monthlyMap[monthKey] = (monthlyMap[monthKey] || 0) + budget.total;
    });

    const monthlyData = Object.entries(monthlyMap)
      .sort((a, b) => {
        const [monthA, yearA] = a[0].split('/').map(Number);
        const [monthB, yearB] = b[0].split('/').map(Number);
        return yearA === yearB ? monthA - monthB : yearA - yearB;
      })
      .map(([month, value]) => ({
        month,
        value: parseFloat(value.toFixed(2)),
      }));

    // Itens mais vendidos
    const itemsMap: Record<string, { count: number; revenue: number }> = {};
    budgets.forEach((budget) => {
      budget.selectedItems.forEach((item) => {
        if (!itemsMap[item.name]) {
          itemsMap[item.name] = { count: 0, revenue: 0 };
        }
        itemsMap[item.name].count += item.quantity;
        itemsMap[item.name].revenue += item.subtotal;
      });
    });

    const itemsData = Object.entries(itemsMap)
      .map(([name, data]) => ({
        name,
        quantidade: data.count,
        faturamento: parseFloat(data.revenue.toFixed(2)),
      }))
      .sort((a, b) => b.faturamento - a.faturamento)
      .slice(0, 10);

    // Tipos de eventos
    const eventTypesMap: Record<string, number> = {};
    budgets.forEach((budget) => {
      const type = budget.clientData.eventType || 'Sem tipo';
      eventTypesMap[type] = (eventTypesMap[type] || 0) + 1;
    });

    const eventTypesData = Object.entries(eventTypesMap).map(([name, value]) => ({
      name,
      value,
    }));

    return {
      totalRevenue,
      averageTicket,
      totalBudgets: budgets.length,
      totalGuests,
      totalSales: allSales.length,
      totalProfit,
      conversionRate,
      monthlyData,
      itemsData,
      eventTypesData,
    };
  }, [state.budgets, sales]);

  const COLORS = ['#6B2C2C', '#D4AF37', '#8B4513', '#A0522D', '#CD853F', '#DAA520', '#B8860B', '#D2B48C', '#BC8F8F', '#A52A2A'];

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Cabeçalho */}
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => navigate('/')}
            className="p-2 hover:bg-muted rounded-lg transition-colors"
          >
            <ArrowLeft className="w-6 h-6 text-primary" />
          </button>
          <h1 className="text-3xl font-bold text-primary">Dashboard de Análises</h1>
        </div>

        {/* Cards de Resumo */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card className="card-wine p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Faturamento Total</p>
                <p className="text-2xl font-bold text-primary">
                  R$ {stats.totalRevenue.toFixed(2)}
                </p>
              </div>
              <DollarSign className="w-10 h-10 text-accent opacity-50" />
            </div>
          </Card>

          <Card className="card-wine p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Ticket Médio</p>
                <p className="text-2xl font-bold text-primary">
                  R$ {stats.averageTicket.toFixed(2)}
                </p>
              </div>
              <TrendingUp className="w-10 h-10 text-accent opacity-50" />
            </div>
          </Card>

          <Card className="card-wine p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total de Orçamentos</p>
                <p className="text-2xl font-bold text-primary">
                  {stats.totalBudgets}
                </p>
              </div>
              <Calendar className="w-10 h-10 text-accent opacity-50" />
            </div>
          </Card>

          <Card className="card-wine p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total de Convidados</p>
                <p className="text-2xl font-bold text-primary">
                  {stats.totalGuests}
                </p>
              </div>
              <Users className="w-10 h-10 text-accent opacity-50" />
            </div>
          </Card>

          <Card className="card-wine p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Vendas Realizadas</p>
                <p className="text-2xl font-bold text-primary">
                  {stats.totalSales}
                </p>
              </div>
              <TrendingUp className="w-10 h-10 text-accent opacity-50" />
            </div>
          </Card>

          <Card className="card-wine p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Lucro Total (Vendas)</p>
                <p className="text-2xl font-bold text-accent">
                  R$ {stats.totalProfit.toFixed(2)}
                </p>
              </div>
              <DollarSign className="w-10 h-10 text-accent opacity-50" />
            </div>
          </Card>

          <Card className="card-wine p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Taxa de Conversão</p>
                <p className="text-2xl font-bold text-primary">
                  {stats.conversionRate.toFixed(1)}%
                </p>
              </div>
              <TrendingUp className="w-10 h-10 text-accent opacity-50" />
            </div>
          </Card>
        </div>

        {/* Gráficos */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Faturamento por Mês */}
          {stats.monthlyData.length > 0 && (
            <Card className="card-wine p-6">
              <h2 className="text-xl font-bold text-primary mb-4">
                Faturamento por Mês
              </h2>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={stats.monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                  <XAxis dataKey="month" stroke="#666" />
                  <YAxis stroke="#666" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#FFF',
                      border: '1px solid #6B2C2C',
                      borderRadius: '8px',
                    }}
                    formatter={(value: any) => `R$ ${parseFloat(value).toFixed(2)}`}
                  />
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="#6B2C2C"
                    strokeWidth={2}
                    dot={{ fill: '#D4AF37', r: 5 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </Card>
          )}

          {/* Tipos de Eventos */}
          {stats.eventTypesData.length > 0 && (
            <Card className="card-wine p-6">
              <h2 className="text-xl font-bold text-primary mb-4">
                Distribuição por Tipo de Evento
              </h2>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={stats.eventTypesData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}`}
                    outerRadius={80}
                    fill="#6B2C2C"
                    dataKey="value"
                  >
                    {stats.eventTypesData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `${value} evento(s)`} />
                </PieChart>
              </ResponsiveContainer>
            </Card>
          )}
        </div>

        {/* Itens Mais Vendidos */}
        {stats.itemsData.length > 0 && (
          <Card className="card-wine p-6">
            <h2 className="text-xl font-bold text-primary mb-4">
              Top 10 Itens Mais Vendidos
            </h2>
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={stats.itemsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} stroke="#666" />
                <YAxis yAxisId="left" stroke="#666" label={{ value: 'Quantidade', angle: -90, position: 'insideLeft' }} />
                <YAxis yAxisId="right" orientation="right" stroke="#666" label={{ value: 'Faturamento (R$)', angle: 90, position: 'insideRight' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#FFF',
                    border: '1px solid #6B2C2C',
                    borderRadius: '8px',
                  }}
                  formatter={(value: any, name: any) => {
                    if (name === 'faturamento') {
                      return `R$ ${parseFloat(value).toFixed(2)}`;
                    }
                    return value;
                  }}
                />
                <Legend />
                <Bar yAxisId="left" dataKey="quantidade" fill="#6B2C2C" name="Quantidade" />
                <Bar yAxisId="right" dataKey="faturamento" fill="#D4AF37" name="Faturamento (R$)" />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        )}

        {/* Mensagem vazia */}
        {stats.totalBudgets === 0 && (
          <Card className="card-wine p-12 text-center">
            <p className="text-muted-foreground text-lg mb-4">
              Nenhum orçamento cadastrado ainda.
            </p>
            <button
              onClick={() => navigate('/new-budget')}
              className="btn-wine"
            >
              Criar Primeiro Orçamento
            </button>
          </Card>
        )}
      </div>
    </div>
  );
}
