"use client";

import { useState } from "react";
import { useAppointments, Calendar as CalendarComponent } from "moneymaker-ui";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar as CalendarIcon, Clock, Users } from "lucide-react";
import type { Appointment } from "moneymaker-sdk";

interface CalendarServiceProps {
  clientId: string;
}

export default function CalendarService({ clientId }: CalendarServiceProps) {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());

  // Hook SDK para agendamentos
  const { appointments, loading, error } = useAppointments();

  // Filtrar appointments do dia selecionado
  const appointmentsOfDay = appointments.filter((apt: Appointment) => {
    const aptDate = new Date(apt.startTime);
    return (
      aptDate.getDate() === selectedDate.getDate() &&
      aptDate.getMonth() === selectedDate.getMonth() &&
      aptDate.getFullYear() === selectedDate.getFullYear()
    );
  });

  // Stats
  const todayAppointments = appointments.filter((apt: Appointment) => {
    const today = new Date();
    const aptDate = new Date(apt.startTime);
    return (
      aptDate.getDate() === today.getDate() &&
      aptDate.getMonth() === today.getMonth() &&
      aptDate.getFullYear() === today.getFullYear()
    );
  }).length;

  const upcomingAppointments = appointments.filter((apt: Appointment) => {
    const aptDate = new Date(apt.startTime);
    return aptDate > new Date();
  }).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
            <CalendarIcon className="w-8 h-8" />
            Calendário
          </h1>
          <p className="text-muted-foreground">Visualize seus agendamentos</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Hoje</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{todayAppointments}</div>
            <p className="text-xs text-muted-foreground">Agendamentos</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Próximos</CardTitle>
            <CalendarIcon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{upcomingAppointments}</div>
            <p className="text-xs text-muted-foreground">Futuros</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{appointments.length}</div>
            <p className="text-xs text-muted-foreground">
              Todos os agendamentos
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Calendar Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Calendário */}
        <Card>
          <CardHeader>
            <CardTitle>Calendário</CardTitle>
          </CardHeader>
          <CardContent>
            <CalendarComponent
              mode="single"
              selected={selectedDate}
              onSelect={(date: Date | undefined) =>
                date && setSelectedDate(date)
              }
              className="rounded-md border"
            />
          </CardContent>
        </Card>

        {/* Appointments do Dia */}
        <Card>
          <CardHeader>
            <CardTitle>
              Agendamentos -{" "}
              {selectedDate.toLocaleDateString("pt-BR", {
                day: "2-digit",
                month: "long",
                year: "numeric",
              })}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <p className="text-center py-8 text-muted-foreground">
                Carregando...
              </p>
            ) : error ? (
              <p className="text-center py-8 text-red-600">{error.message}</p>
            ) : appointmentsOfDay.length === 0 ? (
              <p className="text-center py-8 text-muted-foreground">
                Nenhum agendamento neste dia
              </p>
            ) : (
              <div className="space-y-3">
                {appointmentsOfDay.map((apt: Appointment) => (
                  <div
                    key={apt.id}
                    className="flex items-center justify-between p-3 border rounded-lg"
                  >
                    <div>
                      <p className="font-medium">{apt.title || "Sem título"}</p>
                      <p className="text-sm text-muted-foreground">
                        {new Date(apt.startTime).toLocaleTimeString("pt-BR", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}{" "}
                        -{" "}
                        {new Date(apt.endTime).toLocaleTimeString("pt-BR", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    </div>
                    <span
                      className={`px-2 py-1 text-xs rounded-full ${
                        apt.status === "COMPLETED"
                          ? "bg-green-100 text-green-800"
                          : apt.status === "SCHEDULED"
                            ? "bg-yellow-100 text-yellow-800"
                            : apt.status === "CANCELLED"
                              ? "bg-red-100 text-red-800"
                              : "bg-gray-100 text-gray-800"
                      }`}
                    >
                      {apt.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
