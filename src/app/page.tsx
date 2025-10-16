import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  BarChart3,
  Shield,
  Zap,
  Users,
  Database,
  TrendingUp,
  CheckCircle,
  Globe,
  Smartphone,
  Clock,
  Lock,
  LineChart,
  PieChart,
  Settings,
  Bell,
  FileText,
  GitBranch,
  Activity,
  Server,
  Cloud,
  Code,
  Rocket,
  Star,
  Heart,
  Target,
  Award,
  Sparkles,
  Play,
  Check,
  X,
} from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getAuthUser } from "@/actions/auth";

export default async function LandingPage() {
  // Verificar se o usuário está autenticado
  try {
    const user = await getAuthUser();
    if (user) {
      redirect("/client");
    }
  } catch (error) {
    // Usuário não autenticado, continuar para a landing page
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
              <BarChart3 className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              UltraDashboard
            </span>
          </div>
          <nav className="hidden md:flex items-center space-x-8">
            <a
              href="#features"
              className="text-gray-600 hover:text-blue-600 transition-colors font-medium"
            >
              Recursos
            </a>
            <a
              href="#services"
              className="text-gray-600 hover:text-blue-600 transition-colors font-medium"
            >
              Serviços
            </a>
            <a
              href="#pricing"
              className="text-gray-600 hover:text-blue-600 transition-colors font-medium"
            >
              Preços
            </a>
            <a
              href="#testimonials"
              className="text-gray-600 hover:text-blue-600 transition-colors font-medium"
            >
              Depoimentos
            </a>
            <a
              href="#faq"
              className="text-gray-600 hover:text-blue-600 transition-colors font-medium"
            >
              FAQ
            </a>
          </nav>
          <div className="flex items-center space-x-4">
            <Link href="/login">
              <Button variant="outline" size="sm" className="font-medium">
                Login
              </Button>
            </Link>
            <Link href="/register">
              <Button
                size="sm"
                className="font-medium bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
              >
                Começar Grátis
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-24 px-4 relative overflow-hidden">
        {/* Background decorations */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
        </div>

        <div className="container mx-auto text-center relative z-10">
          <Badge
            variant="secondary"
            className="mb-6 px-4 py-2 text-sm font-medium"
          >
            <Sparkles className="w-4 h-4 mr-2 inline" />
            Plataforma completa de gestão empresarial
          </Badge>
          <h1 className="text-6xl md:text-8xl font-extrabold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent mb-8 leading-tight">
            Transforme Dados em
            <br />
            <span className="text-blue-600">Decisões Inteligentes</span>
          </h1>
          <p className="text-2xl text-gray-600 mb-12 max-w-4xl mx-auto leading-relaxed">
            A plataforma definitiva para gerenciar todos os aspectos do seu
            negócio. Dashboard avançado, análises em tempo real, automação
            inteligente e muito mais.
          </p>
          <div className="flex gap-6 items-center justify-center flex-col sm:flex-row mb-16">
            <Link href="/register">
              <Button
                size="lg"
                className="text-lg px-10 py-7 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-2xl hover:shadow-blue-500/50 transition-all transform hover:scale-105"
              >
                Comece Gratuitamente
                <ArrowRight className="ml-2 w-6 h-6" />
              </Button>
            </Link>
            <Link href="#demo">
              <Button
                variant="outline"
                size="lg"
                className="text-lg px-10 py-7 border-2 hover:border-blue-600 hover:text-blue-600 transition-all"
              >
                <Play className="mr-2 w-5 h-5" />
                Ver Demonstração
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto mt-20">
            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-200">
              <div className="text-4xl font-bold text-blue-600 mb-2">500+</div>
              <div className="text-sm text-gray-600 font-medium">
                Empresas Ativas
              </div>
            </div>
            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-200">
              <div className="text-4xl font-bold text-indigo-600 mb-2">
                99.9%
              </div>
              <div className="text-sm text-gray-600 font-medium">
                Uptime Garantido
              </div>
            </div>
            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-200">
              <div className="text-4xl font-bold text-purple-600 mb-2">
                10M+
              </div>
              <div className="text-sm text-gray-600 font-medium">
                Transações/Mês
              </div>
            </div>
            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-200">
              <div className="text-4xl font-bold text-pink-600 mb-2">24/7</div>
              <div className="text-sm text-gray-600 font-medium">
                Suporte Dedicado
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 px-4 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-20">
            <Badge variant="secondary" className="mb-4">
              <Rocket className="w-4 h-4 mr-2 inline" />
              Módulos Disponíveis
            </Badge>
            <h2 className="text-5xl font-bold text-gray-900 mb-6">
              Tudo que Sua Empresa Precisa
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Escolha os módulos que fazem sentido para o seu negócio. Cada um
              foi desenvolvido pensando em eficiência e produtividade.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Appointments */}
            <Card className="hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-2 hover:border-blue-400 group">
              <CardHeader>
                <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg">
                  <Clock className="w-7 h-7 text-white" />
                </div>
                <CardTitle className="text-xl">Agendamentos</CardTitle>
                <CardDescription className="text-base">
                  Sistema completo de agendamentos com calendário interativo,
                  notificações automáticas e sincronização em tempo real.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                    <span>Calendário visual e intuitivo</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                    <span>Lembretes automáticos por email/SMS</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                    <span>Gestão de disponibilidade</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* E-commerce */}
            <Card className="hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-2 hover:border-green-400 group">
              <CardHeader>
                <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg">
                  <Globe className="w-7 h-7 text-white" />
                </div>
                <CardTitle className="text-xl">E-commerce</CardTitle>
                <CardDescription className="text-base">
                  Loja virtual completa com carrinho, checkout, pagamentos
                  integrados e gestão de pedidos automatizada.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                    <span>Catálogo de produtos ilimitado</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                    <span>Gateway de pagamento integrado</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                    <span>Gestão de estoque automática</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Finance */}
            <Card className="hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-2 hover:border-yellow-400 group">
              <CardHeader>
                <div className="w-14 h-14 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg">
                  <TrendingUp className="w-7 h-7 text-white" />
                </div>
                <CardTitle className="text-xl">Finanças</CardTitle>
                <CardDescription className="text-base">
                  Controle financeiro completo com fluxo de caixa, relatórios,
                  conciliação bancária e análise de rentabilidade.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                    <span>Fluxo de caixa em tempo real</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                    <span>Relatórios financeiros automáticos</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                    <span>Conciliação bancária</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Workspace */}
            <Card className="hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-2 hover:border-indigo-400 group">
              <CardHeader>
                <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg">
                  <Users className="w-7 h-7 text-white" />
                </div>
                <CardTitle className="text-xl">Workspace</CardTitle>
                <CardDescription className="text-base">
                  Colaboração em equipe com compartilhamento de dados,
                  permissões granulares e workflows personalizados.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                    <span>Colaboração em tempo real</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                    <span>Gestão de permissões avançada</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                    <span>Workflows automatizados</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Users */}
            <Card className="hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-2 hover:border-purple-400 group">
              <CardHeader>
                <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg">
                  <Shield className="w-7 h-7 text-white" />
                </div>
                <CardTitle className="text-xl">Usuários</CardTitle>
                <CardDescription className="text-base">
                  Gestão completa de usuários com autenticação segura, controle
                  de acesso e auditoria de ações.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                    <span>Autenticação multi-fator</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                    <span>Logs de auditoria completos</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                    <span>Roles e permissões flexíveis</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Products */}
            <Card className="hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-2 hover:border-orange-400 group">
              <CardHeader>
                <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg">
                  <Database className="w-7 h-7 text-white" />
                </div>
                <CardTitle className="text-xl">Produtos</CardTitle>
                <CardDescription className="text-base">
                  Catálogo completo com variações, categorias, imagens e
                  controle de estoque inteligente.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                    <span>Gestão de variações e SKUs</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                    <span>Controle de estoque multi-locais</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                    <span>Alertas de estoque baixo</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Orders */}
            <Card className="hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-2 hover:border-red-400 group">
              <CardHeader>
                <div className="w-14 h-14 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg">
                  <FileText className="w-7 h-7 text-white" />
                </div>
                <CardTitle className="text-xl">Pedidos</CardTitle>
                <CardDescription className="text-base">
                  Gestão completa do ciclo de vida dos pedidos, desde a criação
                  até a entrega e pós-venda.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                    <span>Rastreamento em tempo real</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                    <span>Automação de status</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                    <span>Integração com transportadoras</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Calendar */}
            <Card className="hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-2 hover:border-teal-400 group">
              <CardHeader>
                <div className="w-14 h-14 bg-gradient-to-br from-teal-500 to-teal-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg">
                  <Activity className="w-7 h-7 text-white" />
                </div>
                <CardTitle className="text-xl">Calendário</CardTitle>
                <CardDescription className="text-base">
                  Agenda pessoal e corporativa com sincronização, lembretes e
                  integração com outros módulos.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                    <span>Sincronização com Google/Outlook</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                    <span>Eventos recorrentes</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                    <span>Visualização mensal/semanal/diária</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section
        id="features"
        className="py-24 px-4 bg-gradient-to-b from-gray-50 to-white"
      >
        <div className="container mx-auto">
          <div className="text-center mb-20">
            <Badge variant="secondary" className="mb-4">
              <Star className="w-4 h-4 mr-2 inline" />
              Tecnologia de Ponta
            </Badge>
            <h2 className="text-5xl font-bold text-gray-900 mb-6">
              Recursos Avançados
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Desenvolvido com as melhores práticas e tecnologias mais modernas
              do mercado
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="hover:shadow-xl transition-shadow border-2">
              <CardHeader>
                <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                  <BarChart3 className="w-7 h-7 text-blue-600" />
                </div>
                <CardTitle className="text-xl">
                  Métricas em Tempo Real
                </CardTitle>
                <CardDescription className="text-base leading-relaxed">
                  Monitore performance, requisições HTTP, uso de cache e
                  recursos do sistema com atualização automática a cada segundo
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="hover:shadow-xl transition-shadow border-2">
              <CardHeader>
                <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center mb-4">
                  <Lock className="w-7 h-7 text-green-600" />
                </div>
                <CardTitle className="text-xl">Segurança Avançada</CardTitle>
                <CardDescription className="text-base leading-relaxed">
                  Criptografia end-to-end, autenticação JWT, proteção contra
                  ataques e conformidade com LGPD
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="hover:shadow-xl transition-shadow border-2">
              <CardHeader>
                <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
                  <Zap className="w-7 h-7 text-purple-600" />
                </div>
                <CardTitle className="text-xl">Performance Otimizada</CardTitle>
                <CardDescription className="text-base leading-relaxed">
                  Sistema de cache inteligente com Redis, queries otimizadas e
                  CDN global para carregamento ultra-rápido
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="hover:shadow-xl transition-shadow border-2">
              <CardHeader>
                <div className="w-14 h-14 bg-orange-100 rounded-xl flex items-center justify-center mb-4">
                  <GitBranch className="w-7 h-7 text-orange-600" />
                </div>
                <CardTitle className="text-xl">Multi-tenant Robusto</CardTitle>
                <CardDescription className="text-base leading-relaxed">
                  Isolamento completo de dados entre clientes com
                  compartilhamento seguro e workspaces colaborativos
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="hover:shadow-xl transition-shadow border-2">
              <CardHeader>
                <div className="w-14 h-14 bg-red-100 rounded-xl flex items-center justify-center mb-4">
                  <LineChart className="w-7 h-7 text-red-600" />
                </div>
                <CardTitle className="text-xl">Analytics Poderoso</CardTitle>
                <CardDescription className="text-base leading-relaxed">
                  Dashboards personalizáveis, relatórios automáticos e insights
                  baseados em IA para decisões estratégicas
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="hover:shadow-xl transition-shadow border-2">
              <CardHeader>
                <div className="w-14 h-14 bg-indigo-100 rounded-xl flex items-center justify-center mb-4">
                  <Bell className="w-7 h-7 text-indigo-600" />
                </div>
                <CardTitle className="text-xl">Alertas Inteligentes</CardTitle>
                <CardDescription className="text-base leading-relaxed">
                  Notificações em tempo real via email, SMS, push e Telegram com
                  regras personalizáveis
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="hover:shadow-xl transition-shadow border-2">
              <CardHeader>
                <div className="w-14 h-14 bg-pink-100 rounded-xl flex items-center justify-center mb-4">
                  <Smartphone className="w-7 h-7 text-pink-600" />
                </div>
                <CardTitle className="text-xl">Design Responsivo</CardTitle>
                <CardDescription className="text-base leading-relaxed">
                  Interface adaptável para desktop, tablet e mobile com
                  experiência otimizada em todos os dispositivos
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="hover:shadow-xl transition-shadow border-2">
              <CardHeader>
                <div className="w-14 h-14 bg-yellow-100 rounded-xl flex items-center justify-center mb-4">
                  <Server className="w-7 h-7 text-yellow-600" />
                </div>
                <CardTitle className="text-xl">
                  Infraestrutura Escalável
                </CardTitle>
                <CardDescription className="text-base leading-relaxed">
                  Arquitetura baseada em microsserviços, auto-scaling e
                  redundância para alta disponibilidade
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="hover:shadow-xl transition-shadow border-2">
              <CardHeader>
                <div className="w-14 h-14 bg-teal-100 rounded-xl flex items-center justify-center mb-4">
                  <Code className="w-7 h-7 text-teal-600" />
                </div>
                <CardTitle className="text-xl">API Completa</CardTitle>
                <CardDescription className="text-base leading-relaxed">
                  RESTful API documentada, webhooks, rate limiting e SDKs para
                  integração fácil com outros sistemas
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 px-4 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-20">
            <Badge variant="secondary" className="mb-4">
              <Target className="w-4 h-4 mr-2 inline" />
              Planos Flexíveis
            </Badge>
            <h2 className="text-5xl font-bold text-gray-900 mb-6">
              Escolha o Melhor Para Você
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Preços transparentes e justos. Comece grátis e aumente conforme
              sua empresa cresce.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Free Plan */}
            <Card className="hover:shadow-2xl transition-all border-2">
              <CardHeader>
                <CardTitle className="text-2xl mb-2">Starter</CardTitle>
                <div className="text-4xl font-bold mb-2">
                  Grátis
                  <span className="text-lg font-normal text-gray-600">
                    {" "}
                    / sempre
                  </span>
                </div>
                <CardDescription className="text-base">
                  Perfeito para começar e testar a plataforma
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span>Até 2 módulos ativos</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span>1.000 transações/mês</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span>5 usuários inclusos</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span>Suporte por email</span>
                  </li>
                  <li className="flex items-start text-gray-400">
                    <X className="w-5 h-5 mr-3 mt-0.5 flex-shrink-0" />
                    <span>Analytics avançado</span>
                  </li>
                  <li className="flex items-start text-gray-400">
                    <X className="w-5 h-5 mr-3 mt-0.5 flex-shrink-0" />
                    <span>API access</span>
                  </li>
                </ul>
                <Link href="/register">
                  <Button className="w-full" variant="outline" size="lg">
                    Começar Grátis
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Pro Plan */}
            <Card className="hover:shadow-2xl transition-all border-4 border-blue-500 relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-gradient-to-l from-blue-600 to-indigo-600 text-white px-4 py-1 text-sm font-bold">
                POPULAR
              </div>
              <CardHeader className="pt-8">
                <Badge className="mb-4 bg-green-600 text-white">
                  30 dias grátis - Sem cartão
                </Badge>
                <CardTitle className="text-2xl mb-2">Professional</CardTitle>
                <div className="text-4xl font-bold mb-2">
                  R$ 299
                  <span className="text-lg font-normal text-gray-600">
                    {" "}
                    / mês
                  </span>
                </div>
                <CardDescription className="text-base">
                  Para empresas em crescimento
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span>Todos os módulos ilimitados</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span>100.000 transações/mês</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span>Usuários ilimitados</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span>Suporte prioritário 24/7</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span>Analytics avançado</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span>API completa</span>
                  </li>
                </ul>
                <Link href="/register">
                  <Button
                    className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
                    size="lg"
                  >
                    Assinar Agora
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Enterprise Plan */}
            <Card className="hover:shadow-2xl transition-all border-2">
              <CardHeader>
                <CardTitle className="text-2xl mb-2">Enterprise</CardTitle>
                <div className="text-4xl font-bold mb-2">
                  Custom
                  <span className="text-lg font-normal text-gray-600">
                    {" "}
                    / contato
                  </span>
                </div>
                <CardDescription className="text-base">
                  Solução personalizada para grandes empresas
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span>Tudo do Professional</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span>Transações ilimitadas</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span>Customizações sob demanda</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span>Gerente de conta dedicado</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span>SLA garantido 99.99%</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span>Treinamento personalizado</span>
                  </li>
                </ul>
                <Link href="#contact">
                  <Button className="w-full" variant="outline" size="lg">
                    Falar com Vendas
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section
        id="testimonials"
        className="py-24 px-4 bg-gradient-to-b from-gray-50 to-white"
      >
        <div className="container mx-auto">
          <div className="text-center mb-20">
            <Badge variant="secondary" className="mb-4">
              <Heart className="w-4 h-4 mr-2 inline" />
              Depoimentos
            </Badge>
            <h2 className="text-5xl font-bold text-gray-900 mb-6">
              O Que Nossos Clientes Dizem
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Milhares de empresas confiam no UltraDashboard para gerenciar seus
              negócios
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card className="hover:shadow-xl transition-shadow">
              <CardContent className="pt-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 text-yellow-400 fill-yellow-400"
                    />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 leading-relaxed">
                  &ldquo;O UltraDashboard revolucionou nossa gestão. Conseguimos
                  aumentar a produtividade em 40% e reduzir custos
                  operacionais.&rdquo;
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold mr-4">
                    MR
                  </div>
                  <div>
                    <div className="font-semibold">Maria Rodrigues</div>
                    <div className="text-sm text-gray-600">
                      CEO, TechCorp Brasil
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-shadow">
              <CardContent className="pt-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 text-yellow-400 fill-yellow-400"
                    />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 leading-relaxed">
                  &ldquo;Interface intuitiva, recursos poderosos e suporte
                  excepcional. Não consigo mais imaginar nosso negócio sem esta
                  plataforma.&rdquo;
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white font-bold mr-4">
                    JS
                  </div>
                  <div>
                    <div className="font-semibold">João Santos</div>
                    <div className="text-sm text-gray-600">
                      Diretor de Operações, VendaMais
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-shadow">
              <CardContent className="pt-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 text-yellow-400 fill-yellow-400"
                    />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 leading-relaxed">
                  &ldquo;A integração com nossas ferramentas foi perfeita. O ROI foi
                  positivo em menos de 3 meses. Recomendo fortemente!&rdquo;
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold mr-4">
                    AP
                  </div>
                  <div>
                    <div className="font-semibold">Ana Paula</div>
                    <div className="text-sm text-gray-600">
                      CTO, Digital Solutions
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 px-4 bg-white">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-20">
            <Badge variant="secondary" className="mb-4">
              <Award className="w-4 h-4 mr-2 inline" />
              Perguntas Frequentes
            </Badge>
            <h2 className="text-5xl font-bold text-gray-900 mb-6">
              Dúvidas Comuns
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed">
              Encontre respostas para as perguntas mais frequentes
            </p>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">
                  Como funciona o período de teste gratuito?
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 leading-relaxed">
                  O plano Starter é completamente gratuito e permanente. Você
                  pode começar imediatamente sem cartão de crédito e fazer
                  upgrade a qualquer momento.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-xl">
                  Posso mudar de plano depois?
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 leading-relaxed">
                  Sim! Você pode fazer upgrade ou downgrade do seu plano a
                  qualquer momento. As mudanças são aplicadas imediatamente e o
                  valor é ajustado proporcionalmente.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-xl">
                  Meus dados estão seguros?
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 leading-relaxed">
                  Absolutamente. Utilizamos criptografia de ponta a ponta,
                  backups automáticos diários e estamos em conformidade com a
                  LGPD. Seus dados são seus e nunca serão compartilhados.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-xl">
                  Preciso de conhecimento técnico?
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 leading-relaxed">
                  Não! A plataforma foi desenvolvida para ser intuitiva e fácil
                  de usar. Oferecemos tutoriais em vídeo, documentação completa
                  e suporte dedicado para ajudá-lo.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-xl">
                  Posso integrar com outras ferramentas?
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 leading-relaxed">
                  Sim! Oferecemos API completa, webhooks e integrações nativas
                  com as principais ferramentas do mercado como Google
                  Workspace, Microsoft 365, Slack e muito mais.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-xl">
                  Qual o SLA de disponibilidade?
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 leading-relaxed">
                  Garantimos 99.9% de uptime para todos os planos pagos, com
                  99.99% para o plano Enterprise. Monitoramento 24/7 e equipe de
                  plantão para resolução rápida de incidentes.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-4 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full translate-x-1/2 translate-y-1/2"></div>
        </div>
        <div className="container mx-auto text-center relative z-10">
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Pronto para Transformar
            <br />
            Seu Negócio?
          </h2>
          <p className="text-2xl text-blue-100 mb-12 max-w-3xl mx-auto leading-relaxed">
            Junte-se a milhares de empresas que já estão crescendo com o
            UltraDashboard
          </p>
          <div className="flex gap-6 items-center justify-center flex-col sm:flex-row">
            <Link href="/register">
              <Button
                size="lg"
                variant="secondary"
                className="text-lg px-12 py-7 shadow-2xl hover:shadow-white/30 transition-all transform hover:scale-105"
              >
                <CheckCircle className="mr-2 w-6 h-6" />
                Criar Conta Grátis
              </Button>
            </Link>
            <Link href="#contact">
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-12 py-7 text-white border-white hover:bg-white/10 transition-all"
              >
                Falar com Especialista
              </Button>
            </Link>
          </div>
          <p className="text-blue-200 mt-8 text-sm">
            💳 Sem cartão de crédito • ⚡ Ativação imediata • 🔒 100% Seguro
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-4 bg-gray-900 text-white">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center">
                  <BarChart3 className="w-6 h-6 text-white" />
                </div>
                <span className="text-2xl font-bold">UltraDashboard</span>
              </div>
              <p className="text-gray-400 mb-4 leading-relaxed">
                A plataforma completa para gerenciar todos os aspectos do seu
                negócio com inteligência e eficiência.
              </p>
              <div className="flex space-x-4">
                <a
                  href="#"
                  className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors"
                >
                  <Globe className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors"
                >
                  <Cloud className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors"
                >
                  <Code className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-4">Produto</h3>
              <ul className="space-y-3 text-gray-400">
                <li>
                  <a href="#features" className="hover:text-white transition">
                    Recursos
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-white transition">
                    Serviços
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="hover:text-white transition">
                    Preços
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    API Docs
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Changelog
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-4">Empresa</h3>
              <ul className="space-y-3 text-gray-400">
                <li>
                  <a href="#" className="hover:text-white transition">
                    Sobre Nós
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Carreiras
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Parceiros
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-white transition">
                    Contato
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-4">Legal</h3>
              <ul className="space-y-3 text-gray-400">
                <li>
                  <a href="#" className="hover:text-white transition">
                    Termos de Uso
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Privacidade
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Cookies
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    LGPD
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Licenças
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2024 UltraDashboard. Todos os direitos reservados.
            </p>
            <div className="flex space-x-6 text-sm text-gray-400">
              <a href="#" className="hover:text-white transition">
                Status do Sistema
              </a>
              <a href="#" className="hover:text-white transition">
                Documentação
              </a>
              <a href="#" className="hover:text-white transition">
                Suporte
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
