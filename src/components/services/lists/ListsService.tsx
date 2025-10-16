"use client";

import { useState, useEffect } from "react";
import {
  ClipboardList,
  Plus,
  CheckCircle,
  Circle,
  Trash2,
  Filter,
  Search,
  Loader2,
  AlertCircle,
  Flag,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  getSchedulesByClient,
  updateSchedule,
  deleteSchedule,
  Schedule,
} from "@/actions/schedules";

interface ListsServiceProps {
  clientId: string;
}

export default function ListsService({ clientId }: ListsServiceProps) {
  const [items, setItems] = useState<Schedule[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [priorityFilter, setpriorityFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  useEffect(() => {
    loadItems();
  }, [clientId]);

  const loadItems = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await getSchedulesByClient(clientId);

      if (response.success && response.data) {
        setItems(response.data);
      } else {
        setItems([]);
      }
    } catch (err) {
      console.error("Erro ao carregar itens:", err);
      setError("Erro ao carregar itens");
      setItems([]);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleComplete = async (itemId: string, currentStatus: Schedule["status"]) => {
    try {
      const newStatus = currentStatus === "COMPLETED" ? "PENDING" : "COMPLETED";
      const response = await updateSchedule(itemId, { status: newStatus }, clientId);

      if (response.success && response.data) {
        setItems((prev) =>
          prev.map((item) => (item.id === itemId ? response.data! : item))
        );
      } else {
        setError(response.error || "Erro ao atualizar item");
      }
    } catch (error) {
      console.error("Erro ao atualizar item:", error);
      setError("Erro ao atualizar item");
    }
  };

  const handleDelete = async (itemId: string) => {
    if (!confirm("Tem certeza que deseja excluir este item?")) {
      return;
    }

    try {
      const response = await deleteSchedule(itemId, clientId);

      if (response.success) {
        setItems((prev) => prev.filter((item) => item.id !== itemId));
      } else {
        setError(response.error || "Erro ao excluir item");
      }
    } catch (error) {
      console.error("Erro ao excluir item:", error);
      setError("Erro ao excluir item");
    }
  };

  const getPriorityColor = (priority: Schedule["priority"]) => {
    switch (priority) {
      case "HIGH":
        return "text-red-600";
      case "MEDIUM":
        return "text-yellow-600";
      default:
        return "text-gray-600";
    }
  };

  const filteredItems = items.filter((item) => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPriority = priorityFilter === "all" || item.priority === priorityFilter;
    const matchesStatus = statusFilter === "all" || item.status === statusFilter;
    return matchesSearch && matchesPriority && matchesStatus;
  });

  const groupedByStatus = {
    pending: filteredItems.filter((i) => i.status !== "COMPLETED"),
    completed: filteredItems.filter((i) => i.status === "COMPLETED"),
  };

  const stats = {
    total: items.length,
    pending: items.filter((i) => i.status === "PENDING").length,
    inProgress: items.filter((i) => i.status === "IN_PROGRESS").length,
    completed: items.filter((i) => i.status === "COMPLETED").length,
    high: items.filter((i) => i.priority === "HIGH").length,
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
          <h1 className="text-3xl font-bold text-gray-900">Listas & Tarefas</h1>
          <p className="text-gray-600">Organize suas tarefas e projetos</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700">
          <Plus className="w-4 h-4 mr-2" />
          Nova Tarefa
        </Button>
      </div>

      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-red-600">{error}</p>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">
              Total
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats.total}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">
              Pendentes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-600">{stats.pending}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">
              Em Progresso
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-yellow-600">{stats.inProgress}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">
              Concluídas
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">{stats.completed}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">
              Alta Prioridade
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-red-600">{stats.high}</div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center space-x-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Buscar tarefas..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Filter className="w-4 h-4 text-gray-500" />
              <select
                value={priorityFilter}
                onChange={(e) => setpriorityFilter(e.target.value)}
                className="border rounded-lg px-4 py-2 text-sm"
              >
                <option value="all">Todas as Prioridades</option>
                <option value="LOW">Baixa</option>
                <option value="MEDIUM">Média</option>
                <option value="HIGH">Alta</option>
              </select>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="border rounded-lg px-4 py-2 text-sm"
              >
                <option value="all">Todos os Status</option>
                <option value="PENDING">Pendentes</option>
                <option value="IN_PROGRESS">Em Progresso</option>
                <option value="COMPLETED">Concluídas</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Lists */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Pending Items */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Tarefas Pendentes</span>
              <Badge variant="secondary">{groupedByStatus.pending.length}</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {groupedByStatus.pending.map((item) => (
                <div
                  key={item.id}
                  className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition"
                >
                  <button
                    onClick={() => handleToggleComplete(item.id, item.status)}
                    className="mt-1"
                  >
                    <Circle className="w-5 h-5 text-gray-400 hover:text-blue-600 transition" />
                  </button>
                  <div className="flex-1">
                    <p className="font-medium">{item.title}</p>
                    {item.description && (
                      <p className="text-sm text-gray-600 mt-1">
                        {item.description}
                      </p>
                    )}
                    <div className="flex items-center space-x-2 mt-2">
                      <Flag className={`w-3 h-3 ${getPriorityColor(item.priority)}`} />
                      <span className="text-xs text-gray-500">
                        {item.priority}
                      </span>
                      <Badge variant="secondary" className="text-xs">
                        {item.category}
                      </Badge>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDelete(item.id)}
                  >
                    <Trash2 className="w-4 h-4 text-red-600" />
                  </Button>
                </div>
              ))}

              {groupedByStatus.pending.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  <CheckCircle className="w-12 h-12 mx-auto mb-2 text-gray-300" />
                  <p>Nenhuma tarefa pendente</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Completed Items */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Tarefas Concluídas</span>
              <Badge variant="secondary" className="bg-green-100 text-green-800">
                {groupedByStatus.completed.length}
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {groupedByStatus.completed.map((item) => (
                <div
                  key={item.id}
                  className="flex items-start space-x-3 p-3 bg-green-50 rounded-lg"
                >
                  <button
                    onClick={() => handleToggleComplete(item.id, item.status)}
                    className="mt-1"
                  >
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  </button>
                  <div className="flex-1">
                    <p className="font-medium text-gray-500 line-through">
                      {item.title}
                    </p>
                    {item.description && (
                      <p className="text-sm text-gray-400 mt-1 line-through">
                        {item.description}
                      </p>
                    )}
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDelete(item.id)}
                  >
                    <Trash2 className="w-4 h-4 text-red-600" />
                  </Button>
                </div>
              ))}

              {groupedByStatus.completed.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  <AlertCircle className="w-12 h-12 mx-auto mb-2 text-gray-300" />
                  <p>Nenhuma tarefa concluída ainda</p>
                </div>
              )}
        </div>
          </CardContent>
      </Card>
      </div>
    </div>
  );
}
