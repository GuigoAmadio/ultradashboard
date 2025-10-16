"use client";

import { useState } from "react";
import {
  X,
  ExternalLink,
  CheckCircle,
  AlertCircle,
  Loader2,
} from "lucide-react";

interface ItauIntegrationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ItauIntegrationModal({
  isOpen,
  onClose,
}: ItauIntegrationModalProps) {
  const [isConnecting, setIsConnecting] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState<
    "idle" | "connecting" | "connected" | "error"
  >("idle");
  const [error, setError] = useState<string | null>(null);

  const handleConnect = async () => {
    setIsConnecting(true);
    setConnectionStatus("connecting");
    setError(null);

    try {
      // TODO: Implementar integração real com API do Itaú
      // Simular processo de conexão
      await new Promise((resolve) => setTimeout(resolve, 3000));

      setConnectionStatus("connected");
    } catch (err) {
      setConnectionStatus("error");
      setError("Erro ao conectar com o Itaú. Tente novamente.");
    } finally {
      setIsConnecting(false);
    }
  };

  const handleDisconnect = () => {
    setConnectionStatus("idle");
    setError(null);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">Integração Itaú</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="h-5 w-5 text-gray-600" />
          </button>
        </div>

        <div className="space-y-6">
          {/* Status da Conexão */}
          <div className="text-center">
            {connectionStatus === "idle" && (
              <div className="space-y-4">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto">
                  <ExternalLink className="h-8 w-8 text-gray-400" />
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-900">
                    Conectar com Itaú
                  </h3>
                  <p className="text-gray-600 mt-2">
                    Conecte sua conta do Itaú para sincronizar automaticamente
                    suas transações financeiras.
                  </p>
                </div>
              </div>
            )}

            {connectionStatus === "connecting" && (
              <div className="space-y-4">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                  <Loader2 className="h-8 w-8 text-blue-600 animate-spin" />
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-900">
                    Conectando...
                  </h3>
                  <p className="text-gray-600 mt-2">
                    Estabelecendo conexão segura com o Itaú.
                  </p>
                </div>
              </div>
            )}

            {connectionStatus === "connected" && (
              <div className="space-y-4">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle className="h-8 w-8 text-green-600" />
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-900">
                    Conectado com Sucesso!
                  </h3>
                  <p className="text-gray-600 mt-2">
                    Sua conta do Itaú foi conectada com sucesso. As transações
                    serão sincronizadas automaticamente.
                  </p>
                </div>
              </div>
            )}

            {connectionStatus === "error" && (
              <div className="space-y-4">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto">
                  <AlertCircle className="h-8 w-8 text-red-600" />
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-900">
                    Erro na Conexão
                  </h3>
                  <p className="text-gray-600 mt-2">
                    {error ||
                      "Não foi possível conectar com o Itaú. Verifique suas credenciais e tente novamente."}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Benefícios da Integração */}
          <div className="bg-blue-50 p-4 rounded-lg">
            <h4 className="font-medium text-blue-900 mb-2">
              Benefícios da Integração:
            </h4>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• Sincronização automática de transações</li>
              <li>• Categorização inteligente de gastos</li>
              <li>• Relatórios detalhados de movimentação</li>
              <li>• Alertas de saldo e limites</li>
            </ul>
          </div>

          {/* Informações de Segurança */}
          <div className="bg-gray-50 p-4 rounded-lg">
            <h4 className="font-medium text-gray-900 mb-2">Segurança</h4>
            <p className="text-sm text-gray-600">
              Suas credenciais são criptografadas e armazenadas de forma segura.
              Utilizamos as melhores práticas de segurança bancária.
            </p>
          </div>

          {/* Botões de Ação */}
          <div className="flex space-x-3">
            {connectionStatus === "idle" && (
              <>
                <button
                  onClick={onClose}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleConnect}
                  className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                >
                  Conectar
                </button>
              </>
            )}

            {connectionStatus === "connecting" && (
              <button
                disabled
                className="flex-1 px-4 py-2 bg-gray-400 text-white rounded-lg cursor-not-allowed"
              >
                Conectando...
              </button>
            )}

            {connectionStatus === "connected" && (
              <>
                <button
                  onClick={handleDisconnect}
                  className="flex-1 px-4 py-2 border border-red-300 text-red-700 rounded-lg hover:bg-red-50 transition-colors"
                >
                  Desconectar
                </button>
                <button
                  onClick={onClose}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Continuar
                </button>
              </>
            )}

            {connectionStatus === "error" && (
              <>
                <button
                  onClick={onClose}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Fechar
                </button>
                <button
                  onClick={handleConnect}
                  className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                >
                  Tentar Novamente
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
