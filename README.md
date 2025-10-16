# UltraDashboard

Dashboard avançado para monitoramento e análise de sistemas empresariais, desenvolvido com Next.js 14 e tecnologias modernas.

## 🚀 Características

- **Dashboard do Criador**: Visão completa do sistema com métricas em tempo real
- **Dashboard do Cliente**: Interface personalizada para cada workspace
- **Métricas Detalhadas**: Análise de performance, requisições e cache
- **Gráficos Interativos**: Visualizações com Recharts
- **Design Moderno**: Interface responsiva com Tailwind CSS e Shadcn/ui
- **Tempo Real**: Atualizações automáticas de dados

## 🛠️ Tecnologias

- **Next.js 14** - Framework React com App Router
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Estilização utilitária
- **Shadcn/ui** - Componentes de UI modernos
- **Recharts** - Gráficos e visualizações
- **React Query** - Gerenciamento de estado servidor
- **Zustand** - Gerenciamento de estado cliente
- **Framer Motion** - Animações suaves
- **Lucide React** - Ícones consistentes

## 📁 Estrutura do Projeto

```
src/
├── app/                    # App Router (Next.js 14)
│   ├── (dashboard)/       # Grupo de dashboards
│   │   ├── creator/       # Dashboard do criador
│   │   └── client/        # Dashboard do cliente
│   ├── globals.css        # Estilos globais
│   ├── layout.tsx         # Layout raiz
│   └── page.tsx           # Landing page
├── components/
│   ├── ui/                # Componentes base (Shadcn)
│   ├── providers.tsx      # Providers do React Query
│   └── ...
├── hooks/
│   ├── use-metrics.ts     # Hook para métricas
│   └── ...
├── lib/
│   ├── api.ts             # Cliente API
│   ├── utils.ts           # Utilitários
│   └── ...
├── types/
│   ├── metrics.ts         # Tipos das métricas
│   └── ...
└── ...
```

## 🚀 Como Executar

### Pré-requisitos

- Node.js 18+ 
- npm ou yarn
- Backend rodando (MoneyMaker Backend)

### Instalação

1. Clone o repositório:
```bash
git clone <repository-url>
cd ultradashboard
```

2. Instale as dependências:
```bash
npm install
```

3. Configure as variáveis de ambiente:
```bash
# Crie um arquivo .env.local
NEXT_PUBLIC_BACKEND_URL=http://localhost:3000
NODE_ENV=development
```

4. Execute o projeto:
```bash
npm run dev
```

5. Acesse no navegador:
- Landing Page: http://localhost:3001
- Dashboard Criador: http://localhost:3001/creator
- Dashboard Cliente: http://localhost:3001/client

## 📊 Funcionalidades

### Dashboard do Criador
- **Visão Geral**: Métricas principais do sistema
- **Métricas Detalhadas**: Análise completa com gráficos
- **Saúde do Sistema**: Status dos componentes
- **Performance**: Tempo de resposta e uptime

### Dashboard do Cliente
- **Métricas do Workspace**: Dados específicos do cliente
- **Atividade Recente**: Últimas ações realizadas
- **Status do Sistema**: Saúde dos serviços
- **Ações Rápidas**: Acesso às funcionalidades principais

### Métricas Disponíveis
- **HTTP Requests**: Total de requisições por método, rota e status
- **Response Time**: Tempo de resposta médio, P95 e P99
- **Cache Metrics**: Taxa de hit, misses e performance
- **System Health**: Uptime, uso de memória e CPU
- **Business Metrics**: Usuários ativos, agendamentos criados

## 🔧 Configuração

### Backend Integration

O dashboard se conecta com o backend através da API REST:

```typescript
// Exemplo de uso dos hooks
import { useDashboardStats, useHttpRequests } from '@/hooks/use-metrics'

function MyComponent() {
  const { data: stats, isLoading } = useDashboardStats()
  const { data: requests } = useHttpRequests()
  
  // Usar os dados...
}
```

### Customização

- **Tema**: Edite `tailwind.config.ts` para personalizar cores
- **Componentes**: Modifique em `src/components/ui/`
- **Métricas**: Adicione novos hooks em `src/hooks/`
- **Tipos**: Defina interfaces em `src/types/`

## 📈 Próximos Passos

- [ ] Implementar autenticação com NextAuth.js
- [ ] Adicionar sistema de notificações
- [ ] Implementar exportação de relatórios
- [ ] Adicionar mais tipos de gráficos
- [ ] Implementar alertas automáticos
- [ ] Adicionar modo escuro
- [ ] Implementar PWA

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 👨‍💻 Autor

**Guillermo** - Desenvolvedor Full Stack

---

Feito com ❤️ usando Next.js e Tailwind CSS