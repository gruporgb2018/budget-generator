/**
 * Página de Calendário - Agendamento e visualização de eventos
 */

import { useState, useMemo } from 'react';
import { useLocation } from 'wouter';
import { ArrowLeft, Bell, ChevronLeft, ChevronRight } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { useBudgetContext } from '@/contexts/BudgetContext';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths, startOfWeek, endOfWeek } from 'date-fns';
import { ptBR } from 'date-fns/locale';

interface CalendarEvent {
  id: string;
  budgetId: string;
  clientName: string;
  eventType: string;
  eventDate: Date;
  guestCount: number;
  location: string;
  total: number;
  color: string;
}

const EVENT_TYPE_COLORS: Record<string, string> = {
  'casamento': 'bg-red-500',
  'corporativo': 'bg-blue-500',
  'aniversário': 'bg-yellow-500',
  'aniversarios': 'bg-yellow-500',
  'formatura': 'bg-purple-500',
  'confraternização': 'bg-green-500',
  'confraternizacao': 'bg-green-500',
  'default': 'bg-primary',
};

export default function CalendarPage() {
  const [, navigate] = useLocation();
  const { state } = useBudgetContext();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null);

  // Converter orçamentos em eventos de calendário
  const calendarEvents = useMemo(() => {
    return state.budgets.map((budget) => {
      const eventDate = new Date(budget.clientData.eventDate);
      const eventType = budget.clientData.eventType.toLowerCase();
      const color = EVENT_TYPE_COLORS[eventType] || EVENT_TYPE_COLORS['default'];

      return {
        id: budget.id,
        budgetId: budget.id,
        clientName: budget.clientData.name,
        eventType: budget.clientData.eventType,
        eventDate,
        guestCount: budget.clientData.guestCount,
        location: budget.clientData.location,
        total: budget.total,
        color,
      };
    });
  }, [state.budgets]);

  // Gerar dias do calendário
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const calendarStart = startOfWeek(monthStart, { weekStartsOn: 0 });
  const calendarEnd = endOfWeek(monthEnd, { weekStartsOn: 0 });
  const calendarDays = eachDayOfInterval({ start: calendarStart, end: calendarEnd });

  // Agrupar eventos por dia
  const eventsByDay = useMemo(() => {
    const map: Record<string, CalendarEvent[]> = {};
    calendarEvents.forEach((event) => {
      const dayKey = format(event.eventDate, 'yyyy-MM-dd');
      if (!map[dayKey]) {
        map[dayKey] = [];
      }
      map[dayKey].push(event);
    });
    return map;
  }, [calendarEvents]);

  // Eventos próximos (próximos 7 dias)
  const upcomingEvents = useMemo(() => {
    const today = new Date();
    const nextWeek = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);
    return calendarEvents
      .filter((event) => event.eventDate >= today && event.eventDate <= nextWeek)
      .sort((a, b) => a.eventDate.getTime() - b.eventDate.getTime());
  }, [calendarEvents]);

  const handlePrevMonth = () => {
    setCurrentDate(subMonths(currentDate, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(addMonths(currentDate, 1));
  };

  const getEventsForDay = (day: Date): CalendarEvent[] => {
    const dayKey = format(day, 'yyyy-MM-dd');
    return eventsByDay[dayKey] || [];
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
  };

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
          <h1 className="text-3xl font-bold text-primary">Calendário de Eventos</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Calendário */}
          <div className="lg:col-span-2">
            <Card className="card-wine p-6">
              {/* Controles do Calendário */}
              <div className="flex items-center justify-between mb-6">
                <button
                  onClick={handlePrevMonth}
                  className="p-2 hover:bg-muted rounded-lg transition-colors"
                >
                  <ChevronLeft className="w-6 h-6 text-primary" />
                </button>
                <h2 className="text-2xl font-bold text-primary">
                  {format(currentDate, 'MMMM yyyy', { locale: ptBR })}
                </h2>
                <button
                  onClick={handleNextMonth}
                  className="p-2 hover:bg-muted rounded-lg transition-colors"
                >
                  <ChevronRight className="w-6 h-6 text-primary" />
                </button>
              </div>

              {/* Dias da Semana */}
              <div className="grid grid-cols-7 gap-2 mb-2">
                {['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sab'].map((day) => (
                  <div
                    key={day}
                    className="text-center font-bold text-primary text-sm py-2"
                  >
                    {day}
                  </div>
                ))}
              </div>

              {/* Dias do Calendário */}
              <div className="grid grid-cols-7 gap-2">
                {calendarDays.map((day) => {
                  const dayEvents = getEventsForDay(day);
                  const isCurrentMonth = isSameMonth(day, currentDate);
                  const isToday = isSameDay(day, new Date());

                  return (
                    <div
                      key={day.toISOString()}
                      className={`min-h-24 p-2 rounded-lg border-2 transition-colors ${
                        isCurrentMonth
                          ? isToday
                            ? 'border-accent bg-accent/10'
                            : 'border-muted bg-card'
                          : 'border-muted/50 bg-muted/20'
                      }`}
                    >
                      <p
                        className={`text-sm font-bold mb-1 ${
                          isCurrentMonth ? 'text-foreground' : 'text-muted-foreground'
                        }`}
                      >
                        {format(day, 'd')}
                      </p>
                      <div className="space-y-1">
                        {dayEvents.slice(0, 2).map((event) => (
                          <button
                            key={event.id}
                            onClick={() => setSelectedEvent(event)}
                            className={`w-full text-xs p-1 rounded text-white truncate hover:opacity-80 transition-opacity ${event.color}`}
                          >
                            {event.clientName}
                          </button>
                        ))}
                        {dayEvents.length > 2 && (
                          <p className="text-xs text-muted-foreground px-1">
                            +{dayEvents.length - 2} mais
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>
          </div>

          {/* Sidebar: Eventos Próximos */}
          <div className="space-y-6">
            {/* Lembretes */}
            {upcomingEvents.length > 0 && (
              <Card className="card-wine p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Bell className="w-5 h-5 text-accent" />
                  <h3 className="text-lg font-bold text-primary">
                    Próximos Eventos (7 dias)
                  </h3>
                </div>
                <div className="space-y-3">
                  {upcomingEvents.map((event) => (
                    <button
                      key={event.id}
                      onClick={() => setSelectedEvent(event)}
                      className="w-full text-left p-3 rounded-lg border-l-4 hover:bg-muted transition-colors"
                      style={{ borderColor: event.color.replace('bg-', '') }}
                    >
                      <p className="font-semibold text-foreground text-sm">
                        {event.clientName}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {format(event.eventDate, 'dd/MM/yyyy', { locale: ptBR })}
                      </p>
                      <p className="text-xs text-primary font-semibold mt-1">
                        {event.eventType}
                      </p>
                    </button>
                  ))}
                </div>
              </Card>
            )}

            {/* Resumo */}
            <Card className="card-wine p-6">
              <h3 className="text-lg font-bold text-primary mb-4">Resumo do Mês</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Total de Eventos:</span>
                  <span className="font-semibold text-foreground">
                    {calendarEvents.filter((e) => isSameMonth(e.eventDate, currentDate)).length}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Faturamento:</span>
                  <span className="font-semibold text-primary">
                    {formatCurrency(
                      calendarEvents
                        .filter((e) => isSameMonth(e.eventDate, currentDate))
                        .reduce((sum, e) => sum + e.total, 0)
                    )}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Total de Convidados:</span>
                  <span className="font-semibold text-foreground">
                    {calendarEvents
                      .filter((e) => isSameMonth(e.eventDate, currentDate))
                      .reduce((sum, e) => sum + e.guestCount, 0)}
                  </span>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Modal de Detalhes do Evento */}
        {selectedEvent && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <Card className="card-wine p-6 max-w-md w-full">
              <h2 className="text-2xl font-bold text-primary mb-4">
                {selectedEvent.clientName}
              </h2>
              <div className="space-y-3 mb-6 text-sm">
                <div>
                  <p className="text-muted-foreground">Tipo de Evento</p>
                  <p className="font-semibold text-foreground">{selectedEvent.eventType}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Data do Evento</p>
                  <p className="font-semibold text-foreground">
                    {format(selectedEvent.eventDate, 'dd/MM/yyyy', { locale: ptBR })}
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground">Local</p>
                  <p className="font-semibold text-foreground">{selectedEvent.location}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Número de Convidados</p>
                  <p className="font-semibold text-foreground">{selectedEvent.guestCount}</p>
                </div>
                <div className="pt-3 border-t border-muted">
                  <p className="text-muted-foreground">Valor Total</p>
                  <p className="font-bold text-primary text-lg">
                    {formatCurrency(selectedEvent.total)}
                  </p>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setSelectedEvent(null)}
                  className="flex-1 px-4 py-2 border-2 border-primary text-primary rounded-lg hover:bg-primary/10 transition-colors font-semibold"
                >
                  Fechar
                </button>
                <button
                  onClick={() => {
                    navigate(`/budget-preview/${selectedEvent.budgetId}`);
                    setSelectedEvent(null);
                  }}
                  className="flex-1 btn-wine"
                >
                  Ver Orçamento
                </button>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
