"use client";

import { useState, useEffect } from "react";
import {
  Calendar as CalendarIcon,
  Plus,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  Users,
  Filter,
  Grid3x3,
  List,
  Loader2,
  Edit,
  Trash2,
  CheckCircle,
  Circle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  getSchedulesByClient,
  createSchedule,
  updateSchedule,
  deleteSchedule,
  Schedule,
  CreateScheduleInput,
  UpdateScheduleInput,
} from "@/actions/schedules";
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, isSameMonth, addMonths, subMonths } from "date-fns";
import { ptBR } from "date-fns/locale";

interface CalendarServiceProps {
  clientId: string;
}

export default function CalendarService({ clientId }: CalendarServiceProps) {
  const [schedules, setSchedules] = useState<Schedule[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<"month" | "list">("month");
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  // Carregar schedules
  useEffect(() => {
    loadSchedules();
  }, [clientId]);

  const loadSchedules = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await getSchedulesByClient(clientId);

      if (response.success && response.data) {
        setSchedules(response.data);
      } else {
        setSchedules([]);
      }
    } catch (err) {
      console.error("Erro ao carregar agendas:", err);
      setError("Erro ao carregar agendas");
      setSchedules([]);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateEvent = async (data: CreateScheduleInput) => {
    try {
      const response = await createSchedule(clientId, data);

      if (response.success && response.data) {
        setSchedules((prev) => [...prev, response.data!]);
        setIsCreateModalOpen(false);
      } else {
        setError(response.error || "Erro ao criar evento");
      }
    } catch (error) {
      console.error("Erro ao criar evento:", error);
      setError("Erro ao criar evento");
    }
  };

  const handleDeleteEvent = async (scheduleId: string) => {
    if (!confirm("Tem certeza que deseja excluir este evento?")) {
      return;
    }

    try {
      const response = await deleteSchedule(scheduleId, clientId);

      if (response.success) {
        setSchedules((prev) => prev.filter((s) => s.id !== scheduleId));
      } else {
        setError(response.error || "Erro ao excluir evento");
      }
    } catch (error) {
      console.error("Erro ao excluir evento:", error);
      setError("Erro ao excluir evento");
    }
  };

  const handleStatusChange = async (
    scheduleId: string,
    newStatus: Schedule["status"]
  ) => {
    try {
      const response = await updateSchedule(scheduleId, { status: newStatus }, clientId);

      if (response.success && response.data) {
        setSchedules((prev) =>
          prev.map((s) => (s.id === scheduleId ? response.data! : s))
        );
      } else {
        setError(response.error || "Erro ao atualizar status");
      }
    } catch (error) {
      console.error("Erro ao atualizar status:", error);
      setError("Erro ao atualizar status");
    }
  };

  const getEventsForDate = (date: Date) => {
    return schedules.filter((schedule) =>
      isSameDay(new Date(schedule.date), date)
    );
  };

  const getStatusColor = (status: Schedule["status"]) => {
    switch (status) {
      case "COMPLETED":
        return "bg-green-100 text-green-800";
      case "IN_PROGRESS":
        return "bg-blue-100 text-blue-800";
      case "CANCELLED":
        return "bg-red-100 text-red-800";
      case "POSTPONED":
        return "bg-yellow-100 text-yellow-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getPriorityColor = (priority: Schedule["priority"]) => {
    switch (priority) {
      case "HIGH":
        return "border-red-500";
      case "MEDIUM":
        return "border-yellow-500";
      default:
        return "border-gray-300";
    }
  };

  const renderCalendarView = () => {
    const monthStart = startOfMonth(currentDate);
    const monthEnd = endOfMonth(currentDate);
    const days = eachDayOfInterval({ start: monthStart, end: monthEnd });

    // Preencher dias anteriores para começar na segunda
    const firstDayOfWeek = monthStart.getDay();
    const daysToAdd = firstDayOfWeek === 0 ? 6 : firstDayOfWeek - 1;
    const paddingDays = Array(daysToAdd).fill(null);

    return (
      <div className="bg-white rounded-lg shadow-lg border">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-2xl font-bold">
            {format(currentDate, "MMMM yyyy", { locale: ptBR })}
          </h2>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentDate(subMonths(currentDate, 1))}
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentDate(new Date())}
            >
              Hoje
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentDate(addMonths(currentDate, 1))}
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Calendar Grid */}
        <div className="p-6">
          {/* Week days */}
          <div className="grid grid-cols-7 gap-2 mb-4">
            {["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"].map((day) => (
              <div
                key={day}
                className="text-center text-sm font-semibold text-gray-600 py-2"
              >
                {day}
              </div>
            ))}
          </div>

          {/* Days */}
          <div className="grid grid-cols-7 gap-2">
            {paddingDays.map((_, index) => (
              <div key={`padding-${index}`} className="aspect-square" />
            ))}
            {days.map((day) => {
              const events = getEventsForDate(day);
              const isToday = isSameDay(day, new Date());
              const isCurrentMonth = isSameMonth(day, currentDate);

              return (
                <div
                  key={day.toISOString()}
                  className={`aspect-square border rounded-lg p-2 cursor-pointer transition-all ${
                    isToday
                      ? "bg-blue-50 border-blue-500 ring-2 ring-blue-200"
                      : isCurrentMonth
                      ? "border-gray-200 hover:border-blue-300 hover:bg-gray-50"
                      : "border-gray-100 bg-gray-50 text-gray-400"
                  }`}
                  onClick={() => setSelectedDate(day)}
                >
                  <div className="flex flex-col h-full">
                    <div
                      className={`text-sm font-semibold ${
                        isToday ? "text-blue-600" : ""
                      }`}
                    >
                      {format(day, "d")}
                    </div>
                    <div className="flex-1 mt-1 space-y-1 overflow-hidden">
                      {events.slice(0, 3).map((event) => (
                        <div
                          key={event.id}
                          className={`text-xs px-1 py-0.5 rounded truncate ${
                            event.status === "COMPLETED"
                              ? "bg-green-100 text-green-700"
                              : "bg-blue-100 text-blue-700"
                          }`}
                          title={event.title}
                        >
                          {event.title}
                        </div>
                      ))}
                      {events.length > 3 && (
                        <div className="text-xs text-gray-500">
                          +{events.length - 3} mais
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  const renderListView = () => {
    const sortedSchedules = [...schedules].sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );

    return (
      <div className="space-y-4">
        {sortedSchedules.map((schedule) => (
          <Card key={schedule.id} className={`border-l-4 ${getPriorityColor(schedule.priority)}`}>
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-lg font-semibold">{schedule.title}</h3>
                    <Badge className={getStatusColor(schedule.status)}>
                      {schedule.status}
                    </Badge>
                    <Badge variant="outline">{schedule.priority}</Badge>
                  </div>
                  {schedule.description && (
                    <p className="text-gray-600 mb-3">{schedule.description}</p>
                  )}
                  <div className="flex items-center space-x-6 text-sm text-gray-500">
                    <div className="flex items-center space-x-2">
                      <CalendarIcon className="w-4 h-4" />
                      <span>{format(new Date(schedule.date), "dd/MM/yyyy", { locale: ptBR })}</span>
                    </div>
                    {schedule.startTime && (
                      <div className="flex items-center space-x-2">
                        <Clock className="w-4 h-4" />
                        <span>{schedule.startTime} - {schedule.endTime || "..."}</span>
                      </div>
                    )}
                    <Badge variant="secondary">{schedule.category}</Badge>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleStatusChange(
                      schedule.id,
                      schedule.status === "COMPLETED" ? "PENDING" : "COMPLETED"
                    )}
                  >
                    {schedule.status === "COMPLETED" ? (
                      <CheckCircle className="w-4 h-4 text-green-600" />
                    ) : (
                      <Circle className="w-4 h-4" />
                    )}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDeleteEvent(schedule.id)}
                  >
                    <Trash2 className="w-4 h-4 text-red-600" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        {sortedSchedules.length === 0 && (
          <Card>
            <CardContent className="py-12 text-center">
              <CalendarIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">Nenhum evento encontrado</p>
            </CardContent>
          </Card>
        )}
      </div>
    );
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Calendário</h1>
          <p className="text-gray-600">Gerencie seus eventos e compromissos</p>
        </div>
        <div className="flex items-center space-x-3">
          <div className="flex items-center bg-white rounded-lg border shadow-sm">
            <Button
              variant={viewMode === "month" ? "default" : "ghost"}
              size="sm"
              onClick={() => setViewMode("month")}
            >
              <Grid3x3 className="w-4 h-4 mr-2" />
              Mês
            </Button>
            <Button
              variant={viewMode === "list" ? "default" : "ghost"}
              size="sm"
              onClick={() => setViewMode("list")}
            >
              <List className="w-4 h-4 mr-2" />
              Lista
            </Button>
          </div>
          <Button
            className="bg-blue-600 hover:bg-blue-700"
            onClick={() => setIsCreateModalOpen(true)}
          >
            <Plus className="w-4 h-4 mr-2" />
            Novo Evento
          </Button>
        </div>
      </div>

      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-red-600">{error}</p>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">
              Total de Eventos
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{schedules.length}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">
              Concluídos
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">
              {schedules.filter((s) => s.status === "COMPLETED").length}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">
              Pendentes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-yellow-600">
              {schedules.filter((s) => s.status === "PENDING").length}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">
              Este Mês
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-blue-600">
              {
                schedules.filter((s) =>
                  isSameMonth(new Date(s.date), currentDate)
                ).length
              }
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Calendar/List View */}
      {viewMode === "month" ? renderCalendarView() : renderListView()}

      {/* Selected Date Details */}
      {selectedDate && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>
                Eventos de {format(selectedDate, "dd 'de' MMMM", { locale: ptBR })}
              </span>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSelectedDate(null)}
              >
                Fechar
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {getEventsForDate(selectedDate).map((event) => (
                <div
                  key={event.id}
                  className={`p-4 border-l-4 ${getPriorityColor(event.priority)} bg-gray-50 rounded`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-semibold">{event.title}</h4>
                      {event.description && (
                        <p className="text-sm text-gray-600 mt-1">
                          {event.description}
                        </p>
                      )}
                      {event.startTime && (
                        <p className="text-sm text-gray-500 mt-2 flex items-center">
                          <Clock className="w-4 h-4 mr-1" />
                          {event.startTime} - {event.endTime || "..."}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge className={getStatusColor(event.status)}>
                        {event.status}
                      </Badge>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeleteEvent(event.id)}
                      >
                        <Trash2 className="w-4 h-4 text-red-600" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}

              {getEventsForDate(selectedDate).length === 0 && (
                <p className="text-gray-500 text-center py-8">
                  Nenhum evento para este dia
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
