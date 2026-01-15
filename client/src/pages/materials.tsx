import { useState, useEffect } from "react";
import { useMutation } from "@tanstack/react-query";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle2, Download, Loader2, FileText, Shield, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { loadRecaptcha, getRecaptchaToken, RECAPTCHA_SITE_KEY } from "@/lib/analytics";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

export default function Materials() {
  const [formData, setFormData] = useState({ name: "", email: "" });
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (RECAPTCHA_SITE_KEY) {
      loadRecaptcha();
    }
  }, []);

  const mutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      let recaptchaToken: string | null = null;
      if (RECAPTCHA_SITE_KEY) {
        recaptchaToken = await getRecaptchaToken('materials_form');
      }
      const response = await fetch("/api/leads/materials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, recaptchaToken }),
      });
      if (!response.ok) throw new Error("Erro ao enviar");
      return response.json();
    },
    onSuccess: () => {
      setSuccess(true);
      setFormData({ name: "", email: "" });
      // Track conversion events
      import('@/lib/analytics').then(({ trackLead }) => {
        trackLead('Material Gratuito');
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutation.mutate(formData);
  };

  return (
    <div className="min-h-screen bg-[#0A2A28]">
      <nav className="bg-[#0A2A28] text-white py-4 border-b border-white/10">
        <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
          <Link href="/">
            <div className="font-bold text-2xl tracking-tighter font-sans italic text-primary cursor-pointer">
              Leonardo Sousa
            </div>
          </Link>
          <Link href="/">
            <Button data-testid="button-voltar" variant="ghost" className="text-white hover:bg-white/10">
              <ArrowLeft className="w-4 h-4 mr-2" /> Voltar ao site
            </Button>
          </Link>
        </div>
      </nav>

      <div className="container mx-auto px-4 md:px-6 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
          <motion.div {...fadeIn} className="space-y-6">
            <div className="inline-flex items-center gap-2 bg-primary/20 text-primary px-4 py-2 rounded-full text-sm font-medium">
              <Download className="w-4 h-4" /> Material Gratuito
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight">
              7 Erros que Destroem o Patrimônio de Alta Renda
            </h1>
            <p className="text-gray-300 text-lg leading-relaxed">
              Descubra os erros mais comuns que empresários e profissionais de alta renda cometem — e como evitá-los para proteger e multiplicar seu patrimônio.
            </p>
            
            <div className="space-y-4 pt-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <FileText className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <h4 className="text-white font-medium">Guia prático e direto</h4>
                  <p className="text-gray-400 text-sm">Sem enrolação, apenas estratégias aplicáveis</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Shield className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <h4 className="text-white font-medium">Proteção patrimonial</h4>
                  <p className="text-gray-400 text-sm">Aprenda a blindar seu patrimônio</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <TrendingUp className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <h4 className="text-white font-medium">Crescimento inteligente</h4>
                  <p className="text-gray-400 text-sm">Estratégias para multiplicar patrimônio</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div {...fadeIn} transition={{ delay: 0.2 }}>
            <Card className="bg-white shadow-2xl">
              <CardContent className="p-8">
                {success ? (
                  <div className="py-8 text-center space-y-4">
                    <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                      <CheckCircle2 className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">Material Enviado!</h3>
                    <p className="text-gray-600">
                      Verifique sua caixa de entrada. O guia foi enviado para o seu e-mail.
                    </p>
                    <Link href="/">
                      <Button data-testid="button-success-voltar" className="mt-4 bg-primary hover:bg-primary/90">
                        Voltar ao site
                      </Button>
                    </Link>
                  </div>
                ) : (
                  <>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      Baixe gratuitamente
                    </h3>
                    <p className="text-gray-600 text-sm mb-6">
                      Preencha seus dados e receba o guia no seu e-mail.
                    </p>
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Nome *</Label>
                        <Input
                          id="name"
                          data-testid="input-material-name"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          required
                          placeholder="Seu nome"
                          className="h-12"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">E-mail *</Label>
                        <Input
                          id="email"
                          type="email"
                          data-testid="input-material-email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          required
                          placeholder="seu@email.com"
                          className="h-12"
                        />
                      </div>
                      <Button
                        type="submit"
                        data-testid="button-submit-material"
                        className="w-full bg-primary hover:bg-primary/90 text-white h-12 text-base"
                        disabled={mutation.isPending}
                      >
                        {mutation.isPending ? (
                          <>
                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            Enviando...
                          </>
                        ) : (
                          <>
                            <Download className="w-4 h-4 mr-2" />
                            Quero receber o guia
                          </>
                        )}
                      </Button>
                      {mutation.isError && (
                        <p className="text-red-500 text-sm text-center">
                          Ocorreu um erro. Por favor, tente novamente.
                        </p>
                      )}
                      <p className="text-xs text-gray-500 text-center">
                        Seus dados estão seguros. Não enviamos spam.
                      </p>
                    </form>
                  </>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>

      <WhatsAppButton />
    </div>
  );
}
