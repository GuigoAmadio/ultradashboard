import { useState, useEffect, useRef } from "react";
import { io, Socket } from "socket.io-client";

export interface LogEntry {
  id: string;
  timestamp: string;
  level: string;
  message: string;
  module?: string;
  clientId?: string;
  metadata?: any;
}

export interface LogFilters {
  level?: string;
  module?: string;
  clientId?: string;
  search?: string;
}

export function useLogs() {
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [connected, setConnected] = useState(false);
  const [paused, setPaused] = useState(false);
  const socketRef = useRef<Socket | null>(null);

  // Conectar ao WebSocket
  useEffect(() => {
    const backendUrl =
      process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:3000";

    console.log(
      "🔌 Conectando ao WebSocket de logs:",
      `${backendUrl}/api/v1/logs`
    );

    const socket = io(`${backendUrl}/api/v1/logs`, {
      transports: ["websocket", "polling"],
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionAttempts: 5,
    });

    socketRef.current = socket;

    socket.on("connect", () => {
      console.log("✅ Conectado ao WebSocket de logs");
      setConnected(true);

      // Inscrever-se nos logs
      socket.emit("subscribeToLogs", {});
    });

    socket.on("disconnect", () => {
      console.log("❌ Desconectado do WebSocket de logs");
      setConnected(false);
    });

    socket.on("connect_error", (error) => {
      console.error("❌ Erro de conexão WebSocket:", error);
      setConnected(false);
    });

    socket.on("initialLogs", (initialLogs: LogEntry[]) => {
      console.log("📋 Logs iniciais recebidos:", initialLogs.length);
      setLogs(initialLogs);
    });

    socket.on("newLog", (logEntry: LogEntry) => {
      if (!paused) {
        setLogs((prev) => {
          // Limitar a 500 logs em memória para evitar problemas de performance
          const newLogs = [...prev, logEntry];
          return newLogs.slice(-500);
        });
      }
    });

    socket.on("subscriptionConfirmed", (data: any) => {
      console.log("✅ Inscrição nos logs confirmada:", data);
    });

    return () => {
      console.log("🔌 Desconectando WebSocket de logs");
      socket.disconnect();
    };
  }, [paused]);

  // Atualizar filtros no servidor
  const updateFilters = (filters: LogFilters) => {
    if (socketRef.current && connected) {
      socketRef.current.emit("subscribeToLogs", filters);
    }
  };

  // Limpar logs
  const clearLogs = () => {
    setLogs([]);
  };

  // Pausar/Retomar
  const togglePause = () => {
    setPaused((prev) => !prev);
  };

  // Exportar logs
  const exportLogs = (filteredLogs?: LogEntry[]) => {
    const logsToExport = filteredLogs || logs;
    const logsText = logsToExport
      .map(
        (log) =>
          `[${new Date(log.timestamp).toLocaleString()}] [${log.level.toUpperCase()}] ${log.module ? `[${log.module}]` : ""} ${log.message}`
      )
      .join("\n");

    const blob = new Blob([logsText], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `logs-${new Date().toISOString()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Estatísticas dos logs
  const getStats = (filteredLogs?: LogEntry[]) => {
    const logsToAnalyze = filteredLogs || logs;
    return {
      total: logsToAnalyze.length,
      errors: logsToAnalyze.filter((l) => l.level === "error").length,
      warnings: logsToAnalyze.filter((l) => l.level === "warn").length,
      info: logsToAnalyze.filter((l) => l.level === "info").length,
      debug: logsToAnalyze.filter((l) => l.level === "debug").length,
    };
  };

  // Obter módulos únicos
  const getUniqueModules = () => {
    return Array.from(new Set(logs.map((log) => log.module).filter(Boolean)));
  };

  return {
    logs,
    connected,
    paused,
    updateFilters,
    clearLogs,
    togglePause,
    exportLogs,
    getStats,
    getUniqueModules,
  };
}
