# 📋 CHECKLIST COMPLETO - TESTES ULTRADASHBOARD

> **Última atualização:** 19/10/2025  
> **Versões:** SDK v0.2.2 | UI v0.1.6

---

## **🔐 1. AUTENTICAÇÃO (`/api/v1/auth`)**

### **Públicas (sem autenticação):**

- [ ] **POST** `/register` - Registrar novo usuário
  - Com `x-client-id` → adicionar ao cliente existente
  - Sem `x-client-id` → criar novo cliente
- [ ] **POST** `/login` - Fazer login
- [ ] **POST** `/refresh` - Renovar token de acesso
- [ ] **POST** `/forgot-password` - Solicitar recuperação de senha
- [ ] **POST** `/reset-password` - Redefinir senha com token
- [ ] **POST** `/verify-email` - Verificar email com token
- [ ] **POST** `/resend-verification` - Reenviar email de verificação
- [ ] **GET** `/test-telegram` - Testar notificações Telegram

### **Autenticadas:**

- [ ] **GET** `/me` - Obter perfil do usuário autenticado
- [ ] **GET** `/profile` - Alias para `/me`
- [ ] **POST** `/logout` - Fazer logout
- [ ] **PUT** `/update-credentials` - Atualizar credenciais do usuário

---

## **👥 2. FUNCIONÁRIOS (`/api/v1/employees`)**

- [ ] **GET** `/` - Listar todos os funcionários (paginado)
- [ ] **GET** `/:id` - Buscar funcionário por ID
- [ ] **GET** `/count` - Obter quantidade de funcionários
- [ ] **GET** `/count/active` - Quantidade de funcionários ativos
- [ ] **GET** `/count/inactive` - Quantidade de funcionários inativos
- [ ] **GET** `/stats` - Estatísticas de funcionários
- [ ] **GET** `/available` - Listar funcionários disponíveis (com filtros de data/serviço)
- [ ] **POST** `/` - Criar novo funcionário
- [ ] **PATCH** `/:id` - Atualizar funcionário
- [ ] **DELETE** `/:id` - Deletar funcionário
- [ ] **GET** `/cache/clear` - Limpar cache de funcionários
- [ ] **GET** `/cache/stats` - Estatísticas do cache

---

## **📦 3. PRODUTOS (`/api/v1/products`)**

### **Públicas:**

- [ ] **GET** `/native-status` - Status do C++ Native Addon
- [ ] **GET** `/benchmark` - Benchmark C++ vs TypeScript

### **Autenticadas:**

- [ ] **POST** `/native` - Criar produto usando C++ nativo (DDD)
- [ ] **POST** `/validate-price` - Validar preço (C++ engine)
- [ ] **POST** `/validate-stock` - Validar estoque (C++ engine)
- [ ] **POST** `/calculate-discount` - Calcular desconto (C++ engine)

---

## **🏷️ 4. CATEGORIAS (`/api/v1/categories`)**

- [ ] **GET** `/` - Listar todas as categorias
- [ ] **GET** `/:id` - Buscar categoria por ID
- [ ] **POST** `/` - Criar nova categoria (Admin/Super Admin)
- [ ] **PATCH** `/:id` - Atualizar categoria (Admin/Super Admin)
- [ ] **DELETE** `/:id` - Deletar categoria (Admin/Super Admin)

---

## **📅 5. AGENDAMENTOS (`/api/v1/schedule`)**

- [ ] **GET** `/` - Listar agendas com filtros
  - Filtros: paginação, data, status, categoria, prioridade, employee, search
- [ ] **GET** `/:id` - Buscar agenda por ID
- [ ] **GET** `/today` - Obter agendas de hoje
- [ ] **GET** `/stats` - Estatísticas das agendas
- [ ] **POST** `/` - Criar nova agenda
- [ ] **PATCH** `/:id` - Atualizar agenda
- [ ] **PATCH** `/:id/status` - Atualizar apenas o status da agenda
- [ ] **DELETE** `/:id` - Deletar agenda

---

## **💰 6. FINANÇAS (`/api/v1/finances`)**

### **Transações:**

- [ ] **GET** `/transactions` - Listar transações
  - Filtros: type, status, category, data, search, workspace
- [ ] **GET** `/transactions/:id` - Buscar transação por ID
- [ ] **GET** `/transactions/stats` - Estatísticas de transações
- [ ] **POST** `/transactions` - Criar nova transação
- [ ] **PATCH** `/transactions/:id` - Atualizar transação
- [ ] **DELETE** `/transactions/:id` - Deletar transação

### **Workspaces:**

- [ ] **GET** `/workspaces` - Listar workspaces
- [ ] **GET** `/workspaces/:id` - Buscar workspace por ID
- [ ] **GET** `/workspaces/:id/stats` - Estatísticas do workspace
- [ ] **GET** `/workspaces/:id/members` - Membros do workspace
- [ ] **POST** `/workspaces` - Criar novo workspace
- [ ] **POST** `/workspaces/:id/members` - Adicionar membro ao workspace
- [ ] **PATCH** `/workspaces/:id` - Atualizar workspace
- [ ] **DELETE** `/workspaces/:id` - Deletar workspace
- [ ] **DELETE** `/workspaces/:workspaceId/members/:memberId` - Remover membro

### **Metas Financeiras:**

- [ ] **GET** `/goals` - Listar metas financeiras
- [ ] **GET** `/goals/:id` - Buscar meta por ID
- [ ] **POST** `/goals` - Criar nova meta
- [ ] **PATCH** `/goals/:id` - Atualizar meta
- [ ] **DELETE** `/goals/:id` - Deletar meta

### **Orçamentos:**

- [ ] **GET** `/budgets` - Listar orçamentos
- [ ] **GET** `/budgets/:id` - Buscar orçamento por ID
- [ ] **POST** `/budgets` - Criar novo orçamento
- [ ] **POST** `/budgets/:id/categories` - Adicionar categoria ao orçamento
- [ ] **PATCH** `/budgets/:id` - Atualizar orçamento
- [ ] **DELETE** `/budgets/:id` - Deletar orçamento
- [ ] **DELETE** `/budgets/:budgetId/categories/:categoryId` - Remover categoria

### **Notificações:**

- [ ] **GET** `/notifications` - Listar notificações
- [ ] **PATCH** `/notifications/:id/read` - Marcar notificação como lida
- [ ] **PATCH** `/notifications/read-all` - Marcar todas como lidas

---

## **🏢 7. CLIENTES (`/api/v1/clients`)**

- [ ] **GET** `/` - Listar clientes (com paginação e filtros)
- [ ] **GET** `/:id` - Buscar cliente por ID
- [ ] **GET** `/count` - Quantidade total de clientes
- [ ] **GET** `/dashboard` - Dados dos clientes para dashboard
- [ ] **GET** `/dashboard/:clientId` - Dados específicos de um cliente
- [ ] **GET** `/services/:clientId` - Serviços de um cliente
- [ ] **GET** `/by-employee/:userId` - Clientes por funcionário
- [ ] **POST** `/` - Criar novo cliente
- [ ] **PATCH** `/:id` - Atualizar cliente
- [ ] **DELETE** `/:id` - Deletar cliente

---

## **📊 8. DASHBOARD (`/api/v1/dashboard`)**

- [ ] **GET** `/overview` - Overview geral do dashboard
- [ ] **GET** `/metrics` - Métricas do dashboard
- [ ] **GET** `/recent-activity` - Atividades recentes

---

## **🗄️ 9. DATABASE (`/api/v1/database`)**

- [ ] **GET** `/tables` - Listar todas as tabelas do banco
- [ ] **GET** `/tables/:tableName` - Dados de uma tabela específica
- [ ] **GET** `/tables/:tableName/schema` - Schema de uma tabela
- [ ] **POST** `/query` - Executar query customizada (Admin)

---

## **📈 10. ANALYTICS (`/api/v1/analytics`)**

- [ ] **GET** `/events` - Listar eventos de analytics
- [ ] **POST** `/track` - Rastrear novo evento
- [ ] **GET** `/reports` - Relatórios de analytics
- [ ] **GET** `/funnel` - Análise de funil

---

## **📝 11. ANOTAÇÕES (`/api/v1/annotations`)**

- [ ] **GET** `/` - Listar anotações
- [ ] **GET** `/:id` - Buscar anotação por ID
- [ ] **POST** `/` - Criar nova anotação
- [ ] **PATCH** `/:id` - Atualizar anotação
- [ ] **DELETE** `/:id` - Deletar anotação

---

## **📆 12. COMPROMISSOS (`/api/v1/appointments`)**

- [ ] **GET** `/` - Listar compromissos
- [ ] **GET** `/:id` - Buscar compromisso por ID
- [ ] **GET** `/available-slots` - Horários disponíveis
- [ ] **POST** `/` - Criar compromisso
- [ ] **PATCH** `/:id` - Atualizar compromisso
- [ ] **PATCH** `/:id/cancel` - Cancelar compromisso
- [ ] **DELETE** `/:id` - Deletar compromisso

---

## **🛍️ 13. E-COMMERCE**

### **Pedidos (`/api/v1/orders`):**

- [ ] **GET** `/` - Listar pedidos
- [ ] **GET** `/:id` - Buscar pedido por ID
- [ ] **POST** `/` - Criar pedido
- [ ] **PATCH** `/:id/status` - Atualizar status do pedido
- [ ] **DELETE** `/:id` - Cancelar pedido

### **Carrinho (`/api/v1/cart`):**

- [ ] **GET** `/` - Ver carrinho
- [ ] **POST** `/items` - Adicionar item ao carrinho
- [ ] **PATCH** `/items/:itemId` - Atualizar quantidade do item
- [ ] **DELETE** `/items/:itemId` - Remover item do carrinho
- [ ] **DELETE** `/clear` - Limpar carrinho

### **Clientes E-commerce (`/api/v1/customers`):**

- [ ] **GET** `/` - Listar clientes do e-commerce
- [ ] **GET** `/:id` - Buscar cliente por ID
- [ ] **POST** `/` - Criar cliente
- [ ] **PATCH** `/:id` - Atualizar cliente

---

## **💳 14. STRIPE (`/api/v1/stripe`)**

- [ ] **POST** `/create-checkout-session` - Criar sessão de checkout
- [ ] **POST** `/create-portal-session` - Criar portal do cliente
- [ ] **POST** `/webhook` - Webhook do Stripe
- [ ] **GET** `/plans` - Listar planos disponíveis

---

## **🏠 15. PROPRIEDADES (`/api/v1/properties`)**

- [ ] **GET** `/` - Listar propriedades
- [ ] **GET** `/:id` - Buscar propriedade por ID
- [ ] **POST** `/` - Criar propriedade
- [ ] **PATCH** `/:id` - Atualizar propriedade
- [ ] **DELETE** `/:id` - Deletar propriedade

---

## **🛠️ 16. SERVIÇOS (`/api/v1/services`)**

- [ ] **GET** `/` - Listar serviços
- [ ] **GET** `/:id` - Buscar serviço por ID
- [ ] **POST** `/` - Criar serviço
- [ ] **PATCH** `/:id` - Atualizar serviço
- [ ] **DELETE** `/:id` - Deletar serviço

---

## **👤 17. USUÁRIOS (`/api/v1/users`)**

- [ ] **GET** `/` - Listar usuários
- [ ] **GET** `/:id` - Buscar usuário por ID
- [ ] **GET** `/by-role/:role` - Usuários por role
- [ ] **PATCH** `/:id` - Atualizar usuário
- [ ] **PATCH** `/:id/role` - Atualizar role do usuário
- [ ] **DELETE** `/:id` - Deletar usuário

---

## **📱 18. WHATSAPP (`/api/v1/whatsapp`)**

- [ ] **POST** `/webhook` - Webhook do WhatsApp
- [ ] **POST** `/send-message` - Enviar mensagem
- [ ] **GET** `/qr-code` - Obter QR Code para conexão
- [ ] **GET** `/status` - Status da conexão
- [ ] **POST** `/disconnect` - Desconectar

---

## **📊 19. LOGS (`/api/v1/logs`)**

- [ ] **GET** `/` - Listar logs (com filtros)
- [ ] **GET** `/stream` - Stream de logs em tempo real (SSE)
- [ ] **GET** `/stats` - Estatísticas de logs
- [ ] **DELETE** `/clear` - Limpar logs antigos

---

## **🎯 PRIORIDADES DE TESTE:**

### **🔴 ALTA (Testar primeiro):**

1. ✅ Autenticação (login, register, logout)
2. ⏳ Funcionários (CRUD completo)
3. ⏳ Agendamentos (CRUD completo)
4. ⏳ Finanças - Transações (CRUD completo)
5. ⏳ Categorias (CRUD completo)

### **🟡 MÉDIA (Testar depois):**

6. ⏳ Clientes (CRUD completo)
7. ⏳ Dashboard (overview, metrics)
8. ⏳ Produtos (C++ operations)
9. ⏳ E-commerce (pedidos, carrinho)
10. ⏳ Workspaces e membros

### **🟢 BAIXA (Testar quando possível):**

11. ⏳ Analytics
12. ⏳ Anotações
13. ⏳ WhatsApp
14. ⏳ Stripe
15. ⏳ Propriedades
16. ⏳ Logs

---

## **📝 NOTAS:**

- Todos os endpoints autenticados requerem:
  - Header `Authorization: Bearer {token}`
  - Header `x-client-id: {clientId}` (exceto onde indicado como opcional)
- Endpoints com cache tem invalidação automática via SSE
- Logs estão habilitados em todos os módulos (SDK v0.2.2 + UI v0.1.6)

---

## **🐛 BUGS ENCONTRADOS:**

_Registre aqui os bugs encontrados durante os testes:_

| Endpoint | Bug | Prioridade | Status |
| -------- | --- | ---------- | ------ |
| -        | -   | -          | -      |
