import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { 
  ArrowLeft, 
  ArrowRight,
  Users, 
  Calculator, 
  Briefcase, 
  ShieldCheck, 
  FileText,
  Check,
  Star
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { SchedulingModal } from "@/components/scheduling-modal";

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 0.6 }
};

const fadeInLeft = {
  initial: { opacity: 0, x: -40 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 0.6 }
};

const fadeInRight = {
  initial: { opacity: 0, x: 40 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 0.6 }
};

const services = [
  {
    id: "consultoria-personalizada",
    icon: Users,
    category: "Consultoria Personalizada",
    title: "Atendimento Individualizado",
    shortDescription: "Soluções sob medida com acompanhamento direto e discrição total.",
    fullDescription: "Um serviço pensado para quem valoriza atendimento exclusivo e estratégias personalizadas. Trabalho diretamente com cada cliente, entendendo profundamente suas necessidades, objetivos e preocupações.",
    benefits: [
      "Acompanhamento direto e dedicado",
      "Estratégias 100% personalizadas",
      "Confidencialidade total",
      "Disponibilidade para reuniões presenciais ou online",
      "Relatórios periódicos de acompanhamento"
    ],
    forWho: "Empresários, profissionais de alta renda e famílias que buscam atendimento premium e personalizado."
  },
  {
    id: "diagnostico-patrimonial",
    icon: Calculator,
    category: "Diagnóstico Patrimonial",
    title: "Mapeamento de Patrimônio",
    shortDescription: "Visão completa da sua vida financeira para orientar decisões estratégicas.",
    fullDescription: "Uma análise profunda e detalhada de todo o seu patrimônio, identificando oportunidades de otimização, riscos ocultos e caminhos para maximizar seus resultados financeiros.",
    benefits: [
      "Análise completa de ativos e passivos",
      "Identificação de riscos e oportunidades",
      "Relatório detalhado com recomendações",
      "Análise de eficiência tributária",
      "Plano de ação personalizado"
    ],
    forWho: "Pessoas com patrimônio diversificado que precisam de clareza sobre sua situação financeira atual."
  },
  {
    id: "planejamento-financeiro",
    icon: Calculator,
    category: "Planejamento Financeiro Pessoal",
    title: "Organização Financeira",
    shortDescription: "Clareza, metas reais e liberdade para tomar decisões com inteligência.",
    fullDescription: "Transforme sua relação com o dinheiro. Juntos, vamos construir um plano financeiro que respeita seu estilo de vida, define metas alcançáveis e cria uma rota clara para seus objetivos.",
    benefits: [
      "Orçamento personalizado e realista",
      "Definição de metas de curto, médio e longo prazo",
      "Estratégias de economia e investimento",
      "Plano de contingência para emergências",
      "Acompanhamento e ajustes periódicos"
    ],
    forWho: "Profissionais que querem organizar suas finanças e criar uma estratégia clara para o futuro."
  },
  {
    id: "gestao-investimentos",
    icon: Briefcase,
    category: "Gestão de Investimentos",
    title: "Portfólios Estratégicos",
    shortDescription: "Personalização absoluta com foco em proteção, performance e longo prazo.",
    fullDescription: "Construção e gestão de carteiras de investimentos alinhadas ao seu perfil de risco, objetivos e horizonte de tempo. Acompanhamento constante para aproveitar oportunidades e proteger seu patrimônio.",
    benefits: [
      "Portfólio diversificado e personalizado",
      "Análise contínua do mercado",
      "Rebalanceamento estratégico",
      "Foco em proteção e crescimento",
      "Transparência total nos custos"
    ],
    forWho: "Investidores que buscam gestão profissional e estratégica de seus recursos."
  },
  {
    id: "planejamento-sucessorio",
    icon: ShieldCheck,
    category: "Sucessão e Tributação",
    title: "Planejamento Sucessório",
    shortDescription: "Transforme patrimônio em legado com estratégias jurídicas e fiscais sob medida.",
    fullDescription: "Proteja o que você construiu e garanta que seu legado seja preservado para as próximas gerações. Estratégias legais e tributárias para otimizar a sucessão patrimonial.",
    benefits: [
      "Análise completa da estrutura familiar",
      "Estratégias de holding e proteção patrimonial",
      "Planejamento tributário para sucessão",
      "Estruturação de testamentos e doações",
      "Parceria com advogados especializados"
    ],
    forWho: "Famílias com patrimônio significativo que pensam na proteção e transferência para futuras gerações."
  },
  {
    id: "educacao-financeira",
    icon: FileText,
    category: "Educação Financeira",
    title: "Conteúdos Exclusivos",
    shortDescription: "Materiais estratégicos para quem busca investir com mais consciência e clareza.",
    fullDescription: "Conhecimento é poder. Acesso a materiais exclusivos, webinars e conteúdos educativos para você entender suas finanças e tomar decisões mais informadas.",
    benefits: [
      "Guias práticos e e-books exclusivos",
      "Webinars sobre temas relevantes",
      "Newsletter com análises de mercado",
      "Acesso a grupo exclusivo de clientes",
      "Consultoria educativa para família"
    ],
    forWho: "Qualquer pessoa que queira aprender mais sobre finanças e investimentos."
  }
];

export default function Services() {
  const [isSchedulingModalOpen, setIsSchedulingModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      <nav className="bg-[#0A2A28] text-white py-4">
        <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
          <Link href="/">
            <div className="font-bold text-2xl tracking-tighter font-sans italic text-primary cursor-pointer">
              Leonardo Sousa
            </div>
          </Link>
          <Link href="/">
            <Button data-testid="button-voltar-services" variant="ghost" className="text-white hover:bg-white/10">
              <ArrowLeft className="w-4 h-4 mr-2" /> Voltar ao site
            </Button>
          </Link>
        </div>
      </nav>

      <section className="py-20 md:py-32 bg-gradient-to-b from-[#0A2A28] to-[#0A2A28]/90">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div {...fadeInUp} className="max-w-3xl mx-auto text-center">
            <div className="flex items-center justify-center gap-2 text-sm font-bold uppercase tracking-wider text-primary mb-4">
              <Star className="w-4 h-4 fill-primary text-primary" /> Serviços
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Soluções Completas para Seu Patrimônio
            </h1>
            <p className="text-gray-300 text-lg">
              Cada serviço é desenvolvido pensando nas necessidades específicas de empresários, profissionais de alta renda e investidores que buscam excelência no cuidado com suas finanças.
            </p>
          </motion.div>
        </div>
      </section>

      {services.map((service, index) => (
        <section 
          key={service.id}
          id={service.id}
          className={`py-20 md:py-32 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}
        >
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <motion.div 
                {...(index % 2 === 0 ? fadeInLeft : fadeInRight)} 
                className={`space-y-6 ${index % 2 !== 0 ? 'md:order-2' : ''}`}
              >
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center">
                  <service.icon className="w-8 h-8 text-primary" />
                </div>
                <div className="text-sm font-bold text-primary uppercase tracking-wider">
                  {service.category}
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
                  {service.title}
                </h2>
                <p className="text-gray-600 text-lg leading-relaxed">
                  {service.fullDescription}
                </p>
                <div className="pt-4">
                  <Button 
                    data-testid={`button-agendar-${service.id}`}
                    onClick={() => setIsSchedulingModalOpen(true)}
                    className="bg-primary hover:bg-primary/90 text-white"
                  >
                    Agendar Consulta Gratuita <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </motion.div>

              <motion.div 
                {...(index % 2 === 0 ? fadeInRight : fadeInLeft)}
                className={`${index % 2 !== 0 ? 'md:order-1' : ''}`}
              >
                <Card className="border-0 shadow-xl">
                  <CardContent className="p-8">
                    <h3 className="text-xl font-bold text-slate-900 mb-6">
                      O que você ganha:
                    </h3>
                    <ul className="space-y-4">
                      {service.benefits.map((benefit, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                            <Check className="w-4 h-4 text-primary" />
                          </div>
                          <span className="text-gray-600">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-8 pt-6 border-t border-gray-100">
                      <div className="text-sm font-bold text-gray-900 mb-2">Ideal para:</div>
                      <p className="text-gray-600 text-sm">{service.forWho}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </section>
      ))}

      <section className="py-20 bg-primary">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div {...fadeInUp}>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Qual Serviço é Ideal para Você?
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
              Agende uma conversa gratuita e descubra juntos qual a melhor estratégia para alcançar seus objetivos financeiros.
            </p>
            <Button 
              data-testid="button-services-agendar"
              onClick={() => setIsSchedulingModalOpen(true)}
              size="lg"
              className="bg-white text-primary hover:bg-gray-100 text-lg px-8 py-6"
            >
              Agendar Reunião Gratuita
            </Button>
          </motion.div>
        </div>
      </section>

      <footer className="bg-[#0A2A28] text-white py-8">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <p className="text-gray-400 text-sm">
            © 2025 Leonardo Sousa. Todos os direitos reservados.
          </p>
          <div className="flex justify-center gap-6 mt-4 text-sm">
            <Link href="/privacidade" className="text-gray-400 hover:text-white transition-colors">
              Política de Privacidade
            </Link>
            <Link href="/termos" className="text-gray-400 hover:text-white transition-colors">
              Termos de Uso
            </Link>
          </div>
        </div>
      </footer>

      <WhatsAppButton />
      <SchedulingModal open={isSchedulingModalOpen} onOpenChange={setIsSchedulingModalOpen} />
    </div>
  );
}
