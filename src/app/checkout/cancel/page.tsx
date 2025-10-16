"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { XCircle, ArrowLeft, RefreshCcw, HelpCircle } from "lucide-react";
import Link from "next/link";

export default function CheckoutCancelPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-orange-50 flex items-center justify-center px-4">
      <div className="max-w-2xl w-full">
        <Card className="shadow-2xl border-2 border-red-200">
          <CardHeader className="text-center pt-12 pb-8">
            <div className="w-24 h-24 bg-gradient-to-r from-red-500 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
              <XCircle className="w-14 h-14 text-white" />
            </div>
            <CardTitle className="text-4xl font-bold text-gray-900 mb-4">
              Pagamento Cancelado
            </CardTitle>
            <CardDescription className="text-xl text-gray-600">
              Não se preocupe, nenhum valor foi cobrado
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-8 pb-12">
            {/* Info Message */}
            <div className="bg-orange-50 border-2 border-orange-200 rounded-lg p-6">
              <h3 className="font-semibold text-lg text-orange-900 mb-3 flex items-center">
                <HelpCircle className="w-5 h-5 mr-2" />O que aconteceu?
              </h3>
              <p className="text-gray-700 mb-4">
                Você cancelou o processo de pagamento. Nenhuma cobrança foi
                realizada e você pode tentar novamente quando quiser.
              </p>
              <p className="text-gray-700">
                Se encontrou algum problema ou tem dúvidas, nossa equipe está
                pronta para ajudar!
              </p>
            </div>

            {/* Actions */}
            <div className="grid md:grid-cols-2 gap-4">
              <Link href="/checkout">
                <Button
                  size="lg"
                  className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
                >
                  <RefreshCcw className="mr-2 w-5 h-5" />
                  Tentar Novamente
                </Button>
              </Link>

              <Link href="/">
                <Button variant="outline" size="lg" className="w-full">
                  <ArrowLeft className="mr-2 w-5 h-5" />
                  Voltar ao Início
                </Button>
              </Link>
            </div>

            {/* Help Options */}
            <div className="border-t pt-6">
              <h4 className="font-semibold text-center mb-4">
                Precisa de Ajuda?
              </h4>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/#faq">
                  <Button variant="ghost" size="sm">
                    Ver FAQ
                  </Button>
                </Link>
                <Link href="/#contact">
                  <Button variant="ghost" size="sm">
                    Falar com Suporte
                  </Button>
                </Link>
                <Link href="/register">
                  <Button variant="ghost" size="sm">
                    Criar Conta Grátis
                  </Button>
                </Link>
              </div>
            </div>

            <p className="text-center text-sm text-gray-500">
              Estamos aqui para ajudar você a começar! 💙
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
