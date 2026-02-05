import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, BarChart3, Lightbulb, Lock, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

declare global {
  interface Window {
    grecaptcha: {
      ready: (callback: () => void) => void;
      execute: (siteKey: string, options: { action: string }) => Promise<string>;
    };
  }
}

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 0.6 }
};

export default function Newsletter() {
  const [formData, setFormData] = useState({ name: "", email: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { toast } = useToast();

  const RECAPTCHA_SITE_KEY = import.meta.env.VITE_RECAPTCHA_SITE_KEY;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      let recaptchaToken = null;
      if (RECAPTCHA_SITE_KEY && window.grecaptcha) {
        recaptchaToken = await window.grecaptcha.execute(RECAPTCHA_SITE_KEY, { action: 'newsletter' });
      }

      const response = await fetch("/api/leads/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, recaptchaToken }),
      });

      if (!response.ok) {
        throw new Error("Failed to subscribe");
      }

      setIsSuccess(true);
      toast({
        title: "Inscrição confirmada!",
        description: "Verifique seu e-mail para receber nossos conteúdos.",
      });
    } catch (error) {
      toast({
        title: "Erro ao inscrever",
        description: "Tente novamente mais tarde.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0A2A28]">
      <header className="sticky top-0 z-50 bg-[#0A2A28] border-b border-white/10 py-4">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <div className="font-bold text-2xl tracking-tighter font-sans italic text-primary">Leonardo Sousa</div>
          <Link href="/">
            <Button variant="ghost" className="text-white hover:text-primary">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar ao site
            </Button>
          </Link>
        </div>
      </header>

      <main className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div {...fadeInUp} className="text-center max-w-2xl mx-auto mb-12">
            <div className="flex items-center justify-center gap-2 text-sm font-bold uppercase tracking-wider text-primary mb-4">
              ★ Newsletter
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Visão de <span className="text-primary">Mercado</span>
            </h1>
            <p className="text-xl text-white/80 mb-2">Semanalmente no seu e-mail.</p>
            <p className="text-white/60 leading-relaxed">
              Receba minha análise de mercado, insights estratégicos e conteúdos que compartilho apenas com clientes e assinantes. Sem spam. Sem enrolação. Apenas o que importa para quem leva patrimônio a sério.
            </p>
          </motion.div>

          <motion.div {...fadeInUp} className="flex flex-wrap justify-center gap-6 mb-12">
            <div className="flex items-center gap-3 bg-white/5 px-6 py-3 rounded-full">
              <BarChart3 className="w-5 h-5 text-primary" />
              <span className="text-white">Análise macro semanal</span>
            </div>
            <div className="flex items-center gap-3 bg-white/5 px-6 py-3 rounded-full">
              <Lightbulb className="w-5 h-5 text-primary" />
              <span className="text-white">Insights de alocação</span>
            </div>
            <div className="flex items-center gap-3 bg-white/5 px-6 py-3 rounded-full">
              <Lock className="w-5 h-5 text-primary" />
              <span className="text-white">Conteúdo exclusivo</span>
            </div>
          </motion.div>

          <motion.div {...fadeInUp} className="max-w-md mx-auto">
            <Card className="bg-white">
              <CardContent className="p-8">
                {isSuccess ? (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Inscrição confirmada!</h3>
                    <p className="text-gray-600">Verifique seu e-mail para receber nossos conteúdos.</p>
                  </div>
                ) : (
                  <>
                    <h3 className="text-xl font-bold text-gray-900 mb-2 text-center">Assine gratuitamente</h3>
                    <p className="text-gray-600 text-center text-sm mb-6">
                      Junte-se a investidores que já recebem.
                    </p>
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <Input
                        type="text"
                        placeholder="Seu nome"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                        data-testid="input-newsletter-name"
                      />
                      <Input
                        type="email"
                        placeholder="seu@email.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                        data-testid="input-newsletter-email"
                      />
                      <Button
                        type="submit"
                        className="w-full bg-primary hover:bg-primary/90 text-white"
                        disabled={isSubmitting}
                        data-testid="button-newsletter-submit"
                      >
                        {isSubmitting ? "Enviando..." : "Quero receber →"}
                      </Button>
                    </form>
                    <p className="text-xs text-gray-500 text-center mt-4">
                      Seus dados estão seguros. Você pode cancelar a qualquer momento.
                    </p>
                  </>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </main>

      <footer className="py-8 border-t border-white/10">
        <div className="container mx-auto px-4 text-center">
          <p className="text-white/50 text-sm">
            © 2026 Leonardo Sousa. <Link href="/privacidade" className="hover:text-primary">Política de Privacidade</Link> | <Link href="/termos" className="hover:text-primary">Termos de Uso</Link>
          </p>
        </div>
      </footer>
    </div>
  );
}
