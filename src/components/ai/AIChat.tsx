"use client";

import { useState, useEffect, useRef } from "react";
import {
  MessageCircle,
  X,
  Send,
  Loader2,
  Sparkles,
  Trash2,
  Plus,
  Users,
  Calendar,
  ShoppingCart,
  DollarSign,
  BarChart3,
  Settings,
} from "lucide-react";
import { useAIChat } from "@/hooks/useAIChat";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  action?: {
    type: "navigate" | "open-modal" | "execute-action" | "show-data";
    payload: any;
  };
}

/**
 * AIChat Component
 *
 * Chat assistant inteligente para o dashboard
 * Permite aos usuários fazer perguntas, navegar e executar ações via linguagem natural
 */
export function AIChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  const { isConnected, isTyping, sendMessage, clearConversation } = useAIChat({
    onMessage: (response) => {
      console.log("📨 AIChat received message:", response);
      console.log("🎯 Action to execute:", response.action);

      setMessages((prev) => [
        ...prev,
        {
          id: `msg-${Date.now()}`,
          role: "assistant",
          content: response.message,
          timestamp: new Date(response.timestamp),
          action: response.action,
        },
      ]);

      // Execute action if present
      if (response.action) {
        console.log("🚀 Executing action:", response.action);
        handleAction(response.action);
      } else {
        console.log("❌ No action found in response");
      }
    },
  });

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  // Listen for custom events
  useEffect(() => {
    const handleModalEvent = (e: CustomEvent) => {
      console.log("🪟 Modal event received:", e.detail);
    };

    const handleActionEvent = (e: CustomEvent) => {
      console.log("⚡ Action event received:", e.detail);
    };

    window.addEventListener("ai:open-modal", handleModalEvent as EventListener);
    window.addEventListener(
      "ai:execute-action",
      handleActionEvent as EventListener
    );

    return () => {
      window.removeEventListener(
        "ai:open-modal",
        handleModalEvent as EventListener
      );
      window.removeEventListener(
        "ai:execute-action",
        handleActionEvent as EventListener
      );
    };
  }, []);

  const handleSend = () => {
    if (!message.trim() || !isConnected) return;

    const userMessage: Message = {
      id: `msg-${Date.now()}`,
      role: "user",
      content: message,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    sendMessage(message);
    setMessage("");
  };

  const handleAction = (action: Message["action"]) => {
    console.log("🔧 handleAction called with:", action);

    if (!action) {
      console.log("❌ No action provided to handleAction");
      return;
    }

    console.log(`🎯 Executing action type: ${action.type}`);
    console.log(`📦 Action payload:`, action.payload);

    switch (action.type) {
      case "navigate":
        console.log(`🧭 Navigating to: ${action.payload.route}`);
        router.push(action.payload.route);
        break;
      case "open-modal":
        console.log(`🪟 Opening modal:`, action.payload);
        // Dispatch custom event to open modal
        window.dispatchEvent(
          new CustomEvent("ai:open-modal", { detail: action.payload })
        );
        break;
      case "execute-action":
        console.log(`⚡ Executing action:`, action.payload);
        // Dispatch custom event to execute action
        window.dispatchEvent(
          new CustomEvent("ai:execute-action", { detail: action.payload })
        );
        break;
      case "show-data":
        console.log(`📊 Showing data:`, action.payload);
        // Data is already shown in the message
        break;
      default:
        console.log(`❓ Unknown action type: ${action.type}`);
    }
  };

  const handleClear = () => {
    setMessages([]);
    clearConversation();
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* Chat Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center group z-50"
        >
          <Sparkles className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
          {!isConnected && (
            <div className="absolute top-0 right-0 w-3 h-3 bg-red-500 rounded-full border-2 border-white" />
          )}
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 w-96 h-[600px] bg-white rounded-2xl shadow-2xl flex flex-col z-50 border border-gray-200">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-4 rounded-t-2xl flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-white font-semibold">Assistente IA</h3>
                <p className="text-white/80 text-xs">
                  {isConnected ? "Online" : "Desconectado"}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {messages.length > 0 && (
                <button
                  onClick={handleClear}
                  className="text-white hover:bg-white/20 p-2 rounded-lg transition-colors"
                  title="Limpar conversa"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
              <button
                onClick={() => setIsOpen(false)}
                className="text-white hover:bg-white/20 p-2 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.length === 0 && (
              <div className="text-center text-gray-500 mt-8">
                <Sparkles className="w-12 h-12 mx-auto mb-3 text-purple-400" />
                <p className="font-medium">Olá! Como posso ajudar?</p>
                <p className="text-sm mt-2">
                  Pergunte sobre seus dados, navegue pelo dashboard ou execute
                  ações
                </p>
              </div>
            )}

            {messages.map((msg) => (
              <div
                key={msg.id}
                className={cn(
                  "flex",
                  msg.role === "user" ? "justify-end" : "justify-start"
                )}
              >
                <div
                  className={cn(
                    "max-w-[80%] rounded-2xl px-4 py-2",
                    msg.role === "user"
                      ? "bg-blue-600 text-white"
                      : "bg-gray-100 text-gray-900"
                  )}
                >
                  <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                  <p
                    className={cn(
                      "text-xs mt-1",
                      msg.role === "user" ? "text-blue-100" : "text-gray-500"
                    )}
                  >
                    {msg.timestamp.toLocaleTimeString("pt-BR", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-gray-100 rounded-2xl px-4 py-3">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Actions */}
          <div className="p-4 border-t border-gray-200">
            <div className="mb-3">
              <p className="text-xs text-gray-500 mb-2">Ações rápidas:</p>
              <div className="grid grid-cols-4 gap-2">
                {/* Navigation Actions */}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => sendMessage("Leve-me para produtos")}
                  disabled={!isConnected}
                  className="text-xs h-8"
                >
                  <Plus className="w-3 h-3 mr-1" />
                  Produtos
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => sendMessage("Leve-me para clientes")}
                  disabled={!isConnected}
                  className="text-xs h-8"
                >
                  <Users className="w-3 h-3 mr-1" />
                  Clientes
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => sendMessage("Leve-me para agendamentos")}
                  disabled={!isConnected}
                  className="text-xs h-8"
                >
                  <Calendar className="w-3 h-3 mr-1" />
                  Agenda
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => sendMessage("Leve-me para pedidos")}
                  disabled={!isConnected}
                  className="text-xs h-8"
                >
                  <ShoppingCart className="w-3 h-3 mr-1" />
                  Pedidos
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => sendMessage("Leve-me para finanças")}
                  disabled={!isConnected}
                  className="text-xs h-8"
                >
                  <DollarSign className="w-3 h-3 mr-1" />
                  Finanças
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => sendMessage("Leve-me para analytics")}
                  disabled={!isConnected}
                  className="text-xs h-8"
                >
                  <BarChart3 className="w-3 h-3 mr-1" />
                  Analytics
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => sendMessage("Leve-me para configurações")}
                  disabled={!isConnected}
                  className="text-xs h-8"
                >
                  <Settings className="w-3 h-3 mr-1" />
                  Config
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => sendMessage("Leve-me para o dashboard")}
                  disabled={!isConnected}
                  className="text-xs h-8"
                >
                  <Sparkles className="w-3 h-3 mr-1" />
                  Dashboard
                </Button>
              </div>
            </div>

            {/* Create Actions */}
            <div className="mb-3">
              <p className="text-xs text-gray-500 mb-2">Criar novo:</p>
              <div className="grid grid-cols-4 gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => sendMessage("Crie um novo produto")}
                  disabled={!isConnected}
                  className="text-xs h-8 bg-green-50 hover:bg-green-100 border-green-200"
                >
                  <Plus className="w-3 h-3 mr-1" />
                  Produto
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => sendMessage("Crie um novo cliente")}
                  disabled={!isConnected}
                  className="text-xs h-8 bg-blue-50 hover:bg-blue-100 border-blue-200"
                >
                  <Users className="w-3 h-3 mr-1" />
                  Cliente
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => sendMessage("Crie um novo agendamento")}
                  disabled={!isConnected}
                  className="text-xs h-8 bg-purple-50 hover:bg-purple-100 border-purple-200"
                >
                  <Calendar className="w-3 h-3 mr-1" />
                  Agendamento
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => sendMessage("Crie um novo pedido")}
                  disabled={!isConnected}
                  className="text-xs h-8 bg-orange-50 hover:bg-orange-100 border-orange-200"
                >
                  <ShoppingCart className="w-3 h-3 mr-1" />
                  Pedido
                </Button>
              </div>
            </div>

            {/* Data Queries */}
            <div className="mb-3">
              <p className="text-xs text-gray-500 mb-2">Consultar dados:</p>
              <div className="grid grid-cols-2 gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => sendMessage("Mostre meus produtos")}
                  disabled={!isConnected}
                  className="text-xs h-8"
                >
                  Ver Produtos
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => sendMessage("Quantos clientes eu tenho?")}
                  disabled={!isConnected}
                  className="text-xs h-8"
                >
                  Contar Clientes
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => sendMessage("Qual é o faturamento do mês?")}
                  disabled={!isConnected}
                  className="text-xs h-8"
                >
                  Faturamento
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => sendMessage("Liste os agendamentos de hoje")}
                  disabled={!isConnected}
                  className="text-xs h-8"
                >
                  Agenda Hoje
                </Button>
              </div>
            </div>
          </div>

          {/* Input */}
          <div className="p-4 border-t border-gray-200">
            <div className="flex gap-2">
              <Input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder={
                  isConnected ? "Digite sua mensagem..." : "Conectando..."
                }
                disabled={!isConnected}
                className="flex-1"
              />
              <Button
                onClick={handleSend}
                disabled={!message.trim() || !isConnected}
                size="icon"
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
              >
                {isConnected ? (
                  <Send className="w-4 h-4" />
                ) : (
                  <Loader2 className="w-4 h-4 animate-spin" />
                )}
              </Button>
            </div>
            <p className="text-xs text-gray-500 mt-2 text-center">
              Pressione Enter para enviar • Shift+Enter para nova linha
            </p>
          </div>
        </div>
      )}
    </>
  );
}
