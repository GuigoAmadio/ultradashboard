"use client";

import { useEffect, useState, Suspense } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CheckCircle, ArrowRight, Sparkles, Gift, Zap } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import Confetti from "react-confetti";

function CheckoutSuccessContent() {
  const searchParams = useSearchParams();
  const [showConfetti, setShowConfetti] = useState(true);
  const sessionId = searchParams.get("session_id");

  useEffect(() => {
    // Hide confetti after 5 seconds
    const timer = setTimeout(() => setShowConfetti(false), 5000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50 flex items-center justify-center px-4">
      {showConfetti && (
        <Confetti
          width={typeof window !== "undefined" ? window.innerWidth : 300}
          height={typeof window !== "undefined" ? window.innerHeight : 200}
          recycle={false}
          numberOfPieces={500}
        />
      )}

      <div className="max-w-2xl w-full">
        <Card className="shadow-2xl border-2 border-green-200">
          <CardHeader className="text-center pt-12 pb-8">
            <div className="w-24 h-24 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg animate-bounce">
              <CheckCircle className="w-14 h-14 text-white" />
            </div>
            <CardTitle className="text-4xl font-bold text-gray-900 mb-4">
              Pagamento Confirmado! 🎉
            </CardTitle>
            <CardDescription className="text-xl text-gray-600">
              Sua assinatura foi ativada com sucesso!
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-8 pb-12">
            {/* Success Message */}
            <div className="bg-green-50 border-2 border-green-200 rounded-lg p-6">
              <h3 className="font-semibold text-lg text-green-900 mb-3 flex items-center">
                <Sparkles className="w-5 h-5 mr-2" />O que acontece agora?
              </h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span>
                    Sua conta foi ativada e todos os recursos estão disponíveis
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span>
                    Enviamos um email de confirmação com todos os detalhes
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span>
                    Você pode começar a usar sua nova assinatura imediatamente
                  </span>
                </li>
              </ul>
            </div>

            {/* Session ID */}
            {sessionId && (
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                <p className="text-sm text-gray-600 mb-1">ID da Sessão:</p>
                <p className="text-xs font-mono text-gray-800 break-all">
                  {sessionId}
                </p>
              </div>
            )}

            {/* Next Steps */}
            <div className="grid md:grid-cols-2 gap-4">
              <Card className="border-2 border-blue-100 hover:border-blue-300 transition">
                <CardContent className="pt-6">
                  <Zap className="w-8 h-8 text-blue-600 mb-3" />
                  <h4 className="font-semibold mb-2">
                    Configure seu Dashboard
                  </h4>
                  <p className="text-sm text-gray-600 mb-4">
                    Personalize seus módulos e comece a usar
                  </p>
                  <Link href="/creator">
                    <Button className="w-full" size="sm">
                      Ir para Dashboard
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card className="border-2 border-purple-100 hover:border-purple-300 transition">
                <CardContent className="pt-6">
                  <Gift className="w-8 h-8 text-purple-600 mb-3" />
                  <h4 className="font-semibold mb-2">Precisa de Ajuda?</h4>
                  <p className="text-sm text-gray-600 mb-4">
                    Nosso time está pronto para te ajudar
                  </p>
                  <Link href="/#contact">
                    <Button variant="outline" className="w-full" size="sm">
                      Falar com Suporte
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>

            {/* Primary CTA */}
            <Link href="/creator">
              <Button
                size="lg"
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-medium py-6 text-lg shadow-xl"
              >
                Acessar Minha Conta
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>

            <p className="text-center text-sm text-gray-500">
              Obrigado por escolher o UltraDashboard! 💙
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default function CheckoutSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center min-h-screen">
          Carregando...
        </div>
      }
    >
      <CheckoutSuccessContent />
    </Suspense>
  );
}
