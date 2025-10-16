"use client";

import { useState, useEffect } from "react";
import {
  FileText,
  Plus,
  Download,
  Filter,
  Calendar,
  Loader2,
  CheckCircle,
  Clock,
  AlertCircle,
  FileSpreadsheet,
  File,
  FileJson,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { getReportsByClient, type Report } from "@/actions/analytics";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

interface ReportsServiceProps {
  clientId: string;
}

export default function ReportsService({ clientId }: ReportsServiceProps) {
  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState<string>("all");

  useEffect(() => {
    loadReports();
  }, [clientId]);

  const loadReports = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await getReportsByClient(clientId);

      if (response.success && response.data) {
        setReports(response.data);
      } else {
        setReports([]);
      }
    } catch (err) {
      console.error("Erro ao carregar relatórios:", err);
      setError("Erro ao carregar relatórios");
      setReports([]);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: Report["status"]) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800";
      case "generating":
        return "bg-blue-100 text-blue-800";
      case "failed":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusIcon = (status: Report["status"]) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="w-4 h-4" />;
      case "generating":
        return <Loader2 className="w-4 h-4 animate-spin" />;
      case "failed":
        return <AlertCircle className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  const getFormatIcon = (format: string) => {
    switch (format.toLowerCase()) {
      case "pdf":
        return <File className="w-4 h-4 text-red-600" />;
      case "excel":
      case "xlsx":
        return <FileSpreadsheet className="w-4 h-4 text-green-600" />;
      case "json":
        return <FileJson className="w-4 h-4 text-blue-600" />;
      default:
        return <FileText className="w-4 h-4 text-gray-600" />;
    }
  };

  const filteredReports = reports.filter((report) => {
    const matchesSearch =
      report.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.description?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType =
      typeFilter === "all" || report.reportType === typeFilter;
    return matchesSearch && matchesType;
  });

  const stats = {
    total: reports.length,
    completed: reports.filter((r) => r.status === "completed").length,
    pending: reports.filter((r) => r.status === "pending").length,
    generating: reports.filter((r) => r.status === "generating").length,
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
          <h1 className="text-3xl font-bold text-gray-900">Relatórios</h1>
          <p className="text-gray-600">
            Gere e visualize relatórios personalizados
          </p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700">
          <Plus className="w-4 h-4 mr-2" />
          Novo Relatório
        </Button>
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
              Total de Relatórios
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats.total}</div>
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
              {stats.completed}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">
              Em Geração
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-blue-600">
              {stats.generating}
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
            <div className="text-3xl font-bold text-gray-600">
              {stats.pending}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center space-x-4">
            <div className="flex-1">
              <div className="relative">
                <FileText className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Buscar relatórios..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Filter className="w-4 h-4 text-gray-500" />
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="border rounded-lg px-4 py-2 text-sm"
              >
                <option value="all">Todos os Tipos</option>
                <option value="monthly">Mensal</option>
                <option value="quarterly">Trimestral</option>
                <option value="yearly">Anual</option>
                <option value="custom">Personalizado</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Reports List */}
      <div className="space-y-4">
        {filteredReports.map((report) => (
          <Card key={report.id} className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-3">
                    <h3 className="text-lg font-semibold">{report.title}</h3>
                    <Badge className={getStatusColor(report.status)}>
                      <span className="flex items-center space-x-1">
                        {getStatusIcon(report.status)}
                        <span>{report.status}</span>
                      </span>
                    </Badge>
                  </div>

                  {report.description && (
                    <p className="text-gray-600 mb-3">{report.description}</p>
                  )}

                  <div className="flex items-center space-x-6 text-sm text-gray-500">
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4" />
                      <span>Período: {report.period}</span>
                    </div>
                    <Badge variant="outline">{report.reportType}</Badge>
                    <span className="text-xs">
                      Criado em{" "}
                      {format(new Date(report.createdAt), "dd/MM/yyyy HH:mm", {
                        locale: ptBR,
                      })}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center space-x-2">
                  {report.status === "completed" && report.fileUrl && (
                    <Button
                      size="sm"
                      className="bg-blue-600 hover:bg-blue-700"
                      onClick={() => window.open(report.fileUrl, "_blank")}
                    >
                      <Download className="w-4 h-4 mr-1" />
                      Download
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        {filteredReports.length === 0 && (
          <Card>
            <CardContent className="py-12 text-center">
              <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">
                {searchTerm || typeFilter !== "all"
                  ? "Nenhum relatório encontrado com os filtros atuais"
                  : "Nenhum relatório gerado ainda"}
              </p>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Quick Generate Section */}
      <Card>
        <CardHeader>
          <CardTitle>Gerar Relatório Rápido</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4">
            <Button
              variant="outline"
              className="h-24 flex flex-col items-center justify-center space-y-2"
            >
              <File className="w-8 h-8 text-red-600" />
              <span>Relatório Mensal (PDF)</span>
            </Button>
            <Button
              variant="outline"
              className="h-24 flex flex-col items-center justify-center space-y-2"
            >
              <FileSpreadsheet className="w-8 h-8 text-green-600" />
              <span>Exportar Excel</span>
            </Button>
            <Button
              variant="outline"
              className="h-24 flex flex-col items-center justify-center space-y-2"
            >
              <FileText className="w-8 h-8 text-blue-600" />
              <span>Relatório Customizado</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
