"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Check,
  X,
  CreditCard,
  Lock,
  ArrowLeft,
  Loader2,
  CheckCircle,
  Shield,
  Zap,
  Star,
} from "lucide-react";
import Link from "next/link";
import { createCheckoutSession } from "@/actions/stripe";
import { useRouter } from "next/navigation";

const PLANS = [
  {
    id: "starter",
    name: "Starter",
    price: 0,
    priceId: null, // Free plan
    interval: "sempre",
    description: "Perfeito para começar",
    features: [
      "Até 2 módulos ativos",
      "1.000 transações/mês",
      "5 usuários inclusos",
      "Suporte por email",
    ],
    notIncluded: ["Analytics avançado", "API access", "Suporte prioritário"],
    color: "gray",
    popular: false,
  },
  {
    id: "professional",
    name: "Professional",
    price: 299,
    priceId: process.env.NEXT_PUBLIC_STRIPE_PRICE_PRO || "price_professional",
    interval: "mês",
    description: "Para empresas em crescimento",
    features: [
      "Todos os módulos ilimitados",
      "100.000 transações/mês",
      "Usuários ilimitados",
      "Suporte prioritário 24/7",
      "Analytics avançado",
      "API completa",
      "Webhooks",
      "Backup diário automático",
    ],
    notIncluded: [],
    color: "blue",
    popular: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: null,
    priceId: null, // Custom pricing
    interval: "contato",
    description: "Solução personalizada",
    features: [
      "Tudo do Professional",
      "Transações ilimitadas",
      "Customizações sob demanda",
      "Gerente de conta dedicado",
      "SLA garantido 99.99%",
      "Treinamento personalizado",
      "Integração dedicada",
      "Suporte white-label",
    ],
    notIncluded: [],
    color: "purple",
    popular: false,
  },
];

export default function CheckoutPage() {
  const router = useRouter();
  const [selectedPlan, setSelectedPlan] = useState<string>("professional");
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">(
    "monthly"
  );
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
  });

  const selectedPlanData = PLANS.find((p) => p.id === selectedPlan);
  const discount = billingCycle === "yearly" ? 0.2 : 0; // 20% desconto anual
  const finalPrice = selectedPlanData?.price
    ? billingCycle === "yearly"
      ? selectedPlanData.price * 12 * (1 - discount)
      : selectedPlanData.price
    : 0;

  const handleCheckout = async () => {
    if (!selectedPlanData) return;

    // Free plan - redirect to registration
    if (selectedPlanData.id === "starter") {
      router.push("/register");
      return;
    }

    // Enterprise plan - redirect to contact
    if (selectedPlanData.id === "enterprise") {
      router.push("/#contact");
      return;
    }

    // Validate form
    if (!formData.name || !formData.email) {
      alert("Por favor, preencha todos os campos obrigatórios");
      return;
    }

    setLoading(true);

    try {
      const response = await createCheckoutSession({
        priceId: selectedPlanData.priceId!,
        customerEmail: formData.email,
        customerName: formData.name,
        companyName: formData.company,
        billingCycle: billingCycle,
      });

      if (response.success && response.data?.url) {
        // Redirect to Stripe Checkout
        window.location.href = response.data.url;
      } else {
        alert(response.error || "Erro ao criar sessão de pagamento");
        setLoading(false);
      }
    } catch (error) {
      console.error("Erro no checkout:", error);
      alert("Erro ao processar pagamento. Tente novamente.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center space-x-2 hover:opacity-80 transition"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Voltar</span>
          </Link>
          <div className="flex items-center space-x-2">
            <Lock className="w-4 h-4 text-green-600" />
            <span className="text-sm text-gray-600">Pagamento 100% Seguro</span>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-7xl mx-auto">
          {/* Page Title */}
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-4">
              <Star className="w-4 h-4 mr-2 inline" />
              Escolha seu Plano
            </Badge>
            <h1 className="text-5xl font-bold text-gray-900 mb-4">
              Comece sua Jornada
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Selecione o plano ideal para o seu negócio e comece a transformar
              sua gestão
            </p>
          </div>

          {/* Billing Cycle Toggle */}
          <div className="flex justify-center mb-12">
            <div className="bg-white rounded-full p-1 shadow-lg border-2 border-gray-200 inline-flex">
              <button
                onClick={() => setBillingCycle("monthly")}
                className={`px-8 py-3 rounded-full font-medium transition-all ${
                  billingCycle === "monthly"
                    ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                Mensal
              </button>
              <button
                onClick={() => setBillingCycle("yearly")}
                className={`px-8 py-3 rounded-full font-medium transition-all ${
                  billingCycle === "yearly"
                    ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                Anual
                <Badge
                  variant="secondary"
                  className="ml-2 bg-green-100 text-green-700"
                >
                  -20%
                </Badge>
              </button>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 mb-12">
            {/* Plans */}
            {PLANS.map((plan) => {
              const isSelected = selectedPlan === plan.id;
              const planPrice =
                plan.price && billingCycle === "yearly"
                  ? plan.price * 12 * 0.8
                  : plan.price;

              return (
                <Card
                  key={plan.id}
                  className={`cursor-pointer transition-all duration-300 ${
                    isSelected
                      ? "border-4 border-blue-500 shadow-2xl scale-105"
                      : "border-2 hover:border-gray-300 hover:shadow-lg"
                  } ${plan.popular ? "relative" : ""}`}
                  onClick={() => setSelectedPlan(plan.id)}
                >
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                      <Badge className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-1 text-sm font-bold shadow-lg">
                        MAIS POPULAR
                      </Badge>
                    </div>
                  )}
                  <CardHeader className={plan.popular ? "pt-8" : ""}>
                    <div className="flex items-center justify-between mb-4">
                      <CardTitle className="text-2xl">{plan.name}</CardTitle>
                      {isSelected && (
                        <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                          <CheckCircle className="w-5 h-5 text-white" />
                        </div>
                      )}
                    </div>
                    <div className="mb-4">
                      {plan.price === null ? (
                        <div className="text-4xl font-bold">Custom</div>
                      ) : plan.price === 0 ? (
                        <div className="text-4xl font-bold text-gray-900">
                          Grátis
                        </div>
                      ) : (
                        <>
                          <div className="text-4xl font-bold text-gray-900">
                            R${" "}
                            {billingCycle === "yearly"
                              ? Math.floor(planPrice!)
                              : plan.price}
                            <span className="text-lg font-normal text-gray-600">
                              {" "}
                              /{billingCycle === "yearly" ? "ano" : "mês"}
                            </span>
                          </div>
                          {billingCycle === "yearly" && (
                            <div className="text-sm text-green-600 font-medium mt-1">
                              Economize R$ {plan.price * 12 * 0.2}/ano
                            </div>
                          )}
                        </>
                      )}
                    </div>
                    <CardDescription className="text-base">
                      {plan.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3 mb-6">
                      {plan.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start">
                          <Check className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">
                            {feature}
                          </span>
                        </li>
                      ))}
                      {plan.notIncluded.map((feature, idx) => (
                        <li
                          key={idx}
                          className="flex items-start text-gray-400"
                        >
                          <X className="w-5 h-5 mr-3 mt-0.5 flex-shrink-0" />
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Button
                      className={`w-full ${
                        isSelected
                          ? "bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
                          : ""
                      }`}
                      variant={isSelected ? "default" : "outline"}
                      size="lg"
                      onClick={() => setSelectedPlan(plan.id)}
                    >
                      {isSelected ? "Selecionado" : "Selecionar Plano"}
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Checkout Form */}
          {selectedPlan !== "starter" && selectedPlan !== "enterprise" && (
            <Card className="max-w-2xl mx-auto shadow-2xl border-2">
              <CardHeader>
                <CardTitle className="text-2xl flex items-center">
                  <CreditCard className="w-6 h-6 mr-2 text-blue-600" />
                  Informações de Pagamento
                </CardTitle>
                <CardDescription>
                  Preencha seus dados para continuar com o pagamento seguro via
                  Stripe
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Customer Info */}
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="name" className="text-base font-medium">
                      Nome Completo *
                    </Label>
                    <Input
                      id="name"
                      type="text"
                      placeholder="Seu nome completo"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="mt-2"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="email" className="text-base font-medium">
                      Email *
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="seu@email.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="mt-2"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="company" className="text-base font-medium">
                      Empresa (Opcional)
                    </Label>
                    <Input
                      id="company"
                      type="text"
                      placeholder="Nome da sua empresa"
                      value={formData.company}
                      onChange={(e) =>
                        setFormData({ ...formData, company: e.target.value })
                      }
                      className="mt-2"
                    />
                  </div>
                </div>

                {/* Order Summary */}
                <div className="bg-gray-50 rounded-lg p-6 space-y-3">
                  <h3 className="font-semibold text-lg mb-4">
                    Resumo do Pedido
                  </h3>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Plano:</span>
                    <span className="font-medium">
                      {selectedPlanData?.name}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Período:</span>
                    <span className="font-medium">
                      {billingCycle === "monthly" ? "Mensal" : "Anual"}
                    </span>
                  </div>
                  {billingCycle === "yearly" && (
                    <div className="flex justify-between text-sm text-green-600">
                      <span>Desconto:</span>
                      <span className="font-medium">-20%</span>
                    </div>
                  )}
                  <div className="border-t pt-3 flex justify-between text-lg font-bold">
                    <span>Total:</span>
                    <span className="text-blue-600">
                      R$ {finalPrice.toFixed(2)}
                      <span className="text-sm font-normal text-gray-600">
                        {billingCycle === "yearly" ? "/ano" : "/mês"}
                      </span>
                    </span>
                  </div>
                </div>

                {/* Security Badges */}
                <div className="grid grid-cols-3 gap-4 py-4">
                  <div className="flex flex-col items-center text-center">
                    <Shield className="w-8 h-8 text-green-600 mb-2" />
                    <span className="text-xs text-gray-600">
                      Pagamento Seguro
                    </span>
                  </div>
                  <div className="flex flex-col items-center text-center">
                    <Lock className="w-8 h-8 text-blue-600 mb-2" />
                    <span className="text-xs text-gray-600">
                      Criptografado SSL
                    </span>
                  </div>
                  <div className="flex flex-col items-center text-center">
                    <Zap className="w-8 h-8 text-purple-600 mb-2" />
                    <span className="text-xs text-gray-600">
                      Ativação Imediata
                    </span>
                  </div>
                </div>

                {/* Checkout Button */}
                <Button
                  onClick={handleCheckout}
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-medium py-6 text-lg shadow-xl"
                  size="lg"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Processando...
                    </>
                  ) : (
                    <>
                      <Lock className="w-5 h-5 mr-2" />
                      Ir para Pagamento Seguro
                    </>
                  )}
                </Button>

                <p className="text-xs text-center text-gray-500">
                  Ao continuar, você concorda com nossos{" "}
                  <Link
                    href="/termos"
                    className="text-blue-600 hover:underline"
                  >
                    Termos de Uso
                  </Link>{" "}
                  e{" "}
                  <Link
                    href="/privacidade"
                    className="text-blue-600 hover:underline"
                  >
                    Política de Privacidade
                  </Link>
                </p>
              </CardContent>
            </Card>
          )}

          {/* Free Plan CTA */}
          {selectedPlan === "starter" && (
            <Card className="max-w-2xl mx-auto shadow-2xl border-2 border-green-200 bg-green-50/30">
              <CardContent className="py-12 text-center">
                <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Plano Gratuito Selecionado
                </h3>
                <p className="text-gray-600 mb-8 max-w-md mx-auto">
                  Comece agora mesmo sem precisar de cartão de crédito. Crie sua
                  conta e ative até 2 módulos gratuitamente!
                </p>
                <Link href="/register">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 px-12 py-6 text-lg"
                  >
                    Criar Conta Grátis
                    <ArrowLeft className="w-5 h-5 ml-2 rotate-180" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          )}

          {/* Enterprise CTA */}
          {selectedPlan === "enterprise" && (
            <Card className="max-w-2xl mx-auto shadow-2xl border-2 border-purple-200 bg-purple-50/30">
              <CardContent className="py-12 text-center">
                <Star className="w-16 h-16 text-purple-600 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Plano Enterprise
                </h3>
                <p className="text-gray-600 mb-8 max-w-md mx-auto">
                  Entre em contato com nossa equipe de vendas para uma proposta
                  personalizada de acordo com as necessidades da sua empresa.
                </p>
                <Link href="/#contact">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 px-12 py-6 text-lg"
                  >
                    Falar com Vendas
                    <ArrowLeft className="w-5 h-5 ml-2 rotate-180" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
