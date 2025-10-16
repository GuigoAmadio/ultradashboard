"use client";

import { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Terminal,
  Trash2,
  Filter,
  Search,
  Download,
  Pause,
  Play,
  AlertCircle,
  Info,
  AlertTriangle,
  XCircle,
} from "lucide-react";
import { useLogs } from "@/hooks/use-logs";

export default function LogsPage() {
  // Hook customizado gerencia toda a lógica WebSocket
  const {
    logs,
    connected,
    paused,
    updateFilters,
    clearLogs,
    togglePause,
    exportLogs,
    getStats,
    getUniqueModules,
  } = useLogs();

  const [searchTerm, setSearchTerm] = useState("");
  const [levelFilter, setLevelFilter] = useState<string>("all");
  const [moduleFilter, setModuleFilter] = useState<string>("all");
  const logsEndRef = useRef<HTMLDivElement>(null);

  // Atualizar filtros no servidor quando mudarem
  useEffect(() => {
    updateFilters({
      level: levelFilter !== "all" ? levelFilter : undefined,
      module: moduleFilter !== "all" ? moduleFilter : undefined,
    });
  }, [levelFilter, moduleFilter]);

  // Filtrar logs localmente (para busca)
  const filteredLogs = logs.filter((log) => {
    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      const matchesSearch =
        log.message.toLowerCase().includes(searchLower) ||
        log.module?.toLowerCase().includes(searchLower) ||
        JSON.stringify(log.metadata).toLowerCase().includes(searchLower);
      if (!matchesSearch) return false;
    }
    return true;
  });

  // Auto-scroll
  useEffect(() => {
    if (!paused && logsEndRef.current) {
      logsEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [filteredLogs, paused]);

  const getLevelIcon = (level: string) => {
    switch (level) {
      case "error":
        return <XCircle className="w-4 h-4" />;
      case "warn":
        return <AlertTriangle className="w-4 h-4" />;
      case "info":
        return <Info className="w-4 h-4" />;
      default:
        return <AlertCircle className="w-4 h-4" />;
    }
  };

  const handleClearLogs = () => {
    if (confirm("Tem certeza que deseja limpar todos os logs?")) {
      clearLogs();
    }
  };

  const uniqueModules = getUniqueModules();
  const stats = getStats(filteredLogs);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Logs em Tempo Real
          </h1>
          <p className="text-gray-600">
            Monitoramento ao vivo dos logs do backend em produção
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge
            variant={connected ? "default" : "secondary"}
            className={connected ? "bg-green-600" : "bg-red-600"}
          >
            {connected ? "● Conectado" : "● Desconectado"}
          </Badge>
        </div>
      </div>

      {/* Controls */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center space-x-4 flex-wrap gap-4">
            {/* Search */}
            <div className="flex-1 min-w-[200px]">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Buscar nos logs..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            {/* Level Filter */}
            <div className="flex items-center space-x-2">
              <Filter className="w-4 h-4 text-gray-500" />
              <select
                value={levelFilter}
                onChange={(e) => setLevelFilter(e.target.value)}
                className="border rounded-lg px-4 py-2 text-sm"
              >
                <option value="all">Todos os Níveis</option>
                <option value="error">Error</option>
                <option value="warn">Warning</option>
                <option value="info">Info</option>
                <option value="debug">Debug</option>
              </select>
            </div>

            {/* Module Filter */}
            <select
              value={moduleFilter}
              onChange={(e) => setModuleFilter(e.target.value)}
              className="border rounded-lg px-4 py-2 text-sm"
            >
              <option value="all">Todos os Módulos</option>
              {uniqueModules.map((module) => (
                <option key={module} value={module}>
                  {module}
                </option>
              ))}
            </select>

            {/* Actions */}
            <Button variant="outline" size="sm" onClick={togglePause}>
              {paused ? (
                <>
                  <Play className="w-4 h-4 mr-2" />
                  Retomar
                </>
              ) : (
                <>
                  <Pause className="w-4 h-4 mr-2" />
                  Pausar
                </>
              )}
            </Button>

            <Button
              variant="outline"
              size="sm"
              onClick={() => exportLogs(filteredLogs)}
            >
              <Download className="w-4 h-4 mr-2" />
              Exportar
            </Button>

            <Button variant="outline" size="sm" onClick={handleClearLogs}>
              <Trash2 className="w-4 h-4 mr-2" />
              Limpar
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="text-sm text-gray-600 mb-1">Total</div>
            <div className="text-2xl font-bold">{stats.total}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-sm text-gray-600 mb-1">Errors</div>
            <div className="text-2xl font-bold text-red-600">
              {stats.errors}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-sm text-gray-600 mb-1">Warnings</div>
            <div className="text-2xl font-bold text-yellow-600">
              {stats.warnings}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-sm text-gray-600 mb-1">Info</div>
            <div className="text-2xl font-bold text-blue-600">{stats.info}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-sm text-gray-600 mb-1">Debug</div>
            <div className="text-2xl font-bold text-gray-600">
              {stats.debug}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Logs Console */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span className="flex items-center">
              <Terminal className="w-5 h-5 mr-2" />
              Console de Logs
            </span>
            {paused && <Badge className="bg-yellow-600">Pausado</Badge>}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="bg-gray-900 rounded-lg p-4 h-[600px] overflow-y-auto font-mono text-sm">
            {filteredLogs.length === 0 ? (
              <div className="flex items-center justify-center h-full text-gray-500">
                <div className="text-center">
                  <Terminal className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <p>Nenhum log disponível</p>
                  <p className="text-xs mt-2">
                    Os logs aparecerão aqui em tempo real
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-2">
                {filteredLogs.map((log) => (
                  <div
                    key={log.id}
                    className={`p-3 rounded border ${
                      log.level === "error"
                        ? "bg-red-900/20 border-red-800 text-red-200"
                        : log.level === "warn"
                          ? "bg-yellow-900/20 border-yellow-800 text-yellow-200"
                          : log.level === "info"
                            ? "bg-blue-900/20 border-blue-800 text-blue-200"
                            : "bg-gray-800 border-gray-700 text-gray-300"
                    }`}
                  >
                    <div className="flex items-start space-x-3">
                      <div className="flex-shrink-0 mt-0.5">
                        {getLevelIcon(log.level)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2 mb-1 flex-wrap">
                          <span className="text-xs text-gray-400">
                            {new Date(log.timestamp).toLocaleTimeString()}
                          </span>
                          <Badge
                            variant="outline"
                            className={`text-xs ${
                              log.level === "error"
                                ? "border-red-600 text-red-400"
                                : log.level === "warn"
                                  ? "border-yellow-600 text-yellow-400"
                                  : log.level === "info"
                                    ? "border-blue-600 text-blue-400"
                                    : "border-gray-600 text-gray-400"
                            }`}
                          >
                            {log.level.toUpperCase()}
                          </Badge>
                          {log.module && (
                            <Badge
                              variant="outline"
                              className="text-xs text-gray-400"
                            >
                              {log.module}
                            </Badge>
                          )}
                          {log.clientId && (
                            <Badge
                              variant="outline"
                              className="text-xs text-purple-400"
                            >
                              Client: {log.clientId.substring(0, 8)}...
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm break-all">{log.message}</p>
                        {log.metadata &&
                          Object.keys(log.metadata).filter(
                            (k) => log.metadata[k] !== undefined
                          ).length > 0 && (
                            <details className="mt-2 text-xs text-gray-400">
                              <summary className="cursor-pointer hover:text-gray-300">
                                Metadata
                              </summary>
                              <pre className="mt-2 p-2 bg-black/30 rounded overflow-x-auto">
                                {JSON.stringify(log.metadata, null, 2)}
                              </pre>
                            </details>
                          )}
                      </div>
                    </div>
                  </div>
                ))}
                <div ref={logsEndRef} />
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Info */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <Info className="w-4 h-4" />
              <span>
                Mostrando {stats.total} de {logs.length} logs
                {searchTerm && ` • Filtrado por: "${searchTerm}"`}
                {levelFilter !== "all" && ` • Nível: ${levelFilter}`}
                {moduleFilter !== "all" && ` • Módulo: ${moduleFilter}`}
              </span>
            </div>
            {stats.errors > 0 && (
              <Badge variant="destructive" className="animate-pulse">
                {stats.errors} erros detectados
              </Badge>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
