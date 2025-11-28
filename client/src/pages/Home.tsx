/**
 * Página Inicial - Logo e menu de navegação com layout responsivo
 */

import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { FileText, Search, Settings, Edit3, BarChart3, Copy, TrendingUp, Calendar, FileStack } from 'lucide-react';
import { useBudgetContext } from '@/contexts/BudgetContext';
import SyncStatusIndicator from '@/components/SyncStatusIndicator';

export default function Home() {
  const [, navigate] = useLocation();
  const { state } = useBudgetContext();

  const menuItems = [
    {
      id: 'new-budget',
      label: 'Novo Orçamento',
      description: 'Iniciar a criação de um novo orçamento',
      icon: FileText,
      path: '/new-budget',
      color: 'bg-primary',
    },
    {
      id: 'consult-budgets',
      label: 'Consultar Orçamentos',
      description: 'Listar e buscar orçamentos realizados',
      icon: Search,
      path: '/consult-budgets',
      color: 'bg-primary',
    },
    {
      id: 'manage-budgets',
      label: 'Gerenciar Orçamentos',
      description: 'Editar ou excluir orçamentos existentes',
      icon: Edit3,
      path: '/manage-budgets',
      color: 'bg-primary',
    },
    {
      id: 'settings',
      label: 'Cadastros',
      description: 'Gerenciar dados da empresa e itens',
      icon: Settings,
      path: '/settings',
      color: 'bg-primary',
    },
  ];

  const secondaryItems = [
    {
      id: 'templates',
      label: 'Modelos',
      description: 'Usar templates pré-configurados',
      icon: Copy,
      path: '/templates',
      color: 'bg-accent',
    },
    {
      id: 'dashboard',
      label: 'Dashboard',
      description: 'Ver análises e gráficos',
      icon: BarChart3,
      path: '/dashboard',
      color: 'bg-accent',
    },
    {
      id: 'sales',
      label: 'Vendas',
      description: 'Vendas realizadas e faturamento',
      icon: TrendingUp,
      path: '/sales',
      color: 'bg-accent',
    },
    {
      id: 'calendar',
      label: 'Calendário',
      description: 'Agendamento e visualização de eventos',
      icon: Calendar,
      path: '/calendar',
      color: 'bg-accent',
    },
    {
      id: 'documents',
      label: 'Gestão Documental',
      description: 'Gerenciar contratos e operadores',
      icon: FileStack,
      path: '/documents',
      color: 'bg-accent',
    },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header com indicador de sincronização */}
      <div className="flex justify-end p-4 border-b border-border/50">
        <SyncStatusIndicator />
      </div>

      <main className="flex-1 flex flex-col lg:flex-row items-stretch justify-stretch p-4 md:p-8">
        {/* Seção Esquerda - Logo e Descrição (Afastada) */}
        <div className="w-full lg:w-1/3 flex flex-col items-center justify-center lg:items-start lg:justify-start lg:pr-12 mb-8 lg:mb-0">
          {/* Logo e Título */}
          <div className="text-center lg:text-left mb-8">
            <div className="mb-6">
              {state.company.logo ? (
                <img
                  src={state.company.logo}
                  alt="Logo da Empresa"
                  className="w-32 h-32 lg:w-40 lg:h-40 mx-auto lg:mx-0 object-contain shadow-lg rounded-lg"
                />
              ) : (
                <div className="w-32 h-32 lg:w-40 lg:h-40 mx-auto lg:mx-0 bg-primary rounded-full flex items-center justify-center shadow-lg">
                  <span className="text-4xl lg:text-5xl text-primary-foreground font-bold">BG</span>
                </div>
              )}
            </div>

            <h1 className="text-3xl lg:text-4xl font-bold text-primary mb-2">
              {state.company.name || 'Sua Empresa'}
            </h1>
            <p className="text-sm lg:text-base text-primary/70 font-medium">
              Gestão integrada para eventos
            </p>
          </div>
        </div>

        {/* Seção Direita - Menu de Navegação */}
        <div className="w-full lg:w-2/3 flex flex-col gap-8">
          {/* Menu Principal (Vinho) */}
          <div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {menuItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => navigate(item.path)}
                    className="group relative overflow-hidden rounded-xl border-2 border-primary/30 hover:border-primary/60 bg-background p-6 transition-all hover:shadow-lg hover:scale-105 text-left"
                  >
                    <div className="flex items-start gap-4">
                      <div className={`${item.color} p-3 rounded-full flex-shrink-0 group-hover:scale-110 transition-transform`}>
                        <Icon className="w-6 h-6 text-primary-foreground" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-primary mb-1">{item.label}</h3>
                        <p className="text-xs text-muted-foreground">{item.description}</p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Menu Secundário (Laranja) - Separado */}
          <div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {secondaryItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => navigate(item.path)}
                    className="group relative overflow-hidden rounded-xl border-2 border-accent/30 hover:border-accent/60 bg-background p-6 transition-all hover:shadow-lg hover:scale-105 text-left"
                  >
                    <div className="flex flex-col items-center text-center gap-3">
                      <div className={`${item.color} p-3 rounded-full group-hover:scale-110 transition-transform`}>
                        <Icon className="w-6 h-6 text-accent-foreground" />
                      </div>
                      <div>
                        <h3 className="font-bold text-accent mb-1">{item.label}</h3>
                        <p className="text-xs text-muted-foreground">{item.description}</p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </main>

      {/* Rodapé */}
      <div className="mt-auto text-center text-muted-foreground text-sm p-4 border-t border-border/50">
        <p>© 2024 {state.company.name}. Todos os direitos reservados.</p>
      </div>
    </div>
  );
}
