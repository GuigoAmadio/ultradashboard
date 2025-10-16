"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { io, Socket } from "socket.io-client";
import { useAuth } from "@/context/AuthContext";

interface AIMessage {
  message: string;
  conversationId: string;
  timestamp: Date;
  action?: {
    type: "navigate" | "open-modal" | "execute-action" | "show-data";
    payload: any;
  };
}

interface UseAIChatOptions {
  onMessage?: (message: AIMessage) => void;
  onError?: (error: string) => void;
}

interface UseAIChatReturn {
  isConnected: boolean;
  isTyping: boolean;
  sendMessage: (message: string, context?: any) => void;
  clearConversation: () => void;
  conversationId: string | null;
}

/**
 * Hook para comunicação com o assistente IA via WebSocket
 */
export function useAIChat(options: UseAIChatOptions = {}): UseAIChatReturn {
  const { user } = useAuth();
  const [isConnected, setIsConnected] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [conversationId, setConversationId] = useState<string | null>(null);
  const socketRef = useRef<Socket | null>(null);

  // Conectar ao WebSocket
  const backendUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";
  const onMessageRef = useRef(options.onMessage);
  const onErrorRef = useRef(options.onError);
  useEffect(() => {
    onMessageRef.current = options.onMessage;
  }, [options.onMessage]);
  useEffect(() => {
    onErrorRef.current = options.onError;
  }, [options.onError]);
  // Conectar ao namespace /ai
  useEffect(() => {
    if (!user?.id || !user?.clientId) return;

    const socket = io(`${backendUrl}/ai`, {
      auth: {
        userId: user.id,
        clientId: user.clientId,
      },
      query: {
        userId: user.id,
        clientId: user.clientId,
      },
      transports: ["websocket"], // evita polling
      forceNew: true,
    });

    socketRef.current = socket;

    // Listeners
    socket.on("connect", () => {
      console.log("✅ Conectado ao assistente IA");
      setIsConnected(true);
    });

    socket.on("disconnect", () => {
      console.log("❌ Desconectado do assistente IA");
      setIsConnected(false);
    });

    socket.on("connected", (data: any) => {
      console.log("🤖 Assistente IA:", data.message);
    });

    socket.on("chat:response", (response: AIMessage) => {
      console.log("🤖 AI Response received:", response);
      console.log("🎯 Action in response:", response.action);
      setConversationId(response.conversationId);
      onMessageRef.current?.(response);
    });

    socket.on("chat:typing", (data: { isTyping: boolean }) => {
      setIsTyping(data.isTyping);
    });

    socket.on("chat:cleared", () => {
      setConversationId(null);
    });

    socket.on("chat:error", (error: { message: string }) => {
      console.error("❌ Erro no assistente IA:", error.message);
      onErrorRef.current?.(error.message);
    });

    // Cleanup
    return () => {
      socket.disconnect();
    };
  }, [user?.id, user?.clientId, backendUrl]);

  // Enviar mensagem
  const sendMessage = useCallback(
    (message: string, context?: any) => {
      if (!socketRef.current || !isConnected) {
        console.error("❌ Socket não conectado");
        return;
      }

      socketRef.current.emit("chat:message", {
        message,
        conversationId,
        context: {
          currentRoute: window.location.pathname,
          ...context,
        },
      });
    },
    [isConnected, conversationId]
  );

  // Limpar conversa
  const clearConversation = useCallback(() => {
    if (!socketRef.current || !conversationId) return;

    socketRef.current.emit("chat:clear", { conversationId });
    setConversationId(null);
  }, [conversationId]);

  return {
    isConnected,
    isTyping,
    sendMessage,
    clearConversation,
    conversationId,
  };
}
