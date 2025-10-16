import { ApiStatus } from "@/components/api-status";

export default function ApiTestPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Teste de Conexão com API
        </h1>
        <p className="text-gray-600 mt-1">
          Verificando se as rotas da API estão funcionando corretamente
        </p>
      </div>

      <ApiStatus />
    </div>
  );
}
