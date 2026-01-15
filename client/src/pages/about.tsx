import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { 
  ArrowLeft, 
  Star, 
  Award, 
  Users, 
  Target, 
  Heart,
  GraduationCap,
  Trophy,
  Shield,
  TrendingUp,
  Quote
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { SchedulingModal } from "@/components/scheduling-modal";

import leoImage from "@assets/foto-leo-optimized.jpg";
import leoDubaiImage from "@assets/foto-leo-dubai-optimized.jpg";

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

const staggerContainer = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const cardVariant = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const values = [
  {
    icon: Heart,
    title: "Atendimento Humanizado",
    description: "Cada cliente é único. Entendo suas necessidades, medos e sonhos antes de propor qualquer estratégia."
  },
  {
    icon: Shield,
    title: "Ética e Transparência",
    description: "Trabalho com total transparência sobre custos, riscos e expectativas. Sem letras miúdas."
  },
  {
    icon: Target,
    title: "Foco em Resultados",
    description: "Meu sucesso é medido pelo sucesso dos meus clientes. Construímos juntos, passo a passo."
  },
  {
    icon: TrendingUp,
    title: "Educação Contínua",
    description: "Acredito que conhecimento é poder. Ensino meus clientes a entenderem suas próprias finanças."
  }
];

const timeline = [
  {
    year: "2018",
    title: "Início da Jornada",
    description: "Comecei minha carreira no mercado financeiro com uma missão clara: democratizar o acesso à inteligência financeira."
  },
  {
    year: "2020",
    title: "Especialização",
    description: "Conclusão da pós-graduação em Finanças, Investimentos e Banking pela PUC-RS."
  },
  {
    year: "2022",
    title: "Reconhecimento Nacional",
    description: "Alcancei a marca de mais de 200 famílias atendidas com estratégias personalizadas de proteção patrimonial."
  },
  {
    year: "2025",
    title: "Top 25 Global - Dubai",
    description: "Reconhecido entre os 25 melhores consultores da Prudential do Brasil, com premiação em Dubai."
  }
];

export default function About() {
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
            <Button data-testid="button-voltar-about" variant="ghost" className="text-white hover:bg-white/10">
              <ArrowLeft className="w-4 h-4 mr-2" /> Voltar ao site
            </Button>
          </Link>
        </div>
      </nav>

      <section className="py-20 md:py-32 bg-gradient-to-b from-[#0A2A28] to-[#0A2A28]/90">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeInLeft} className="space-y-6">
              <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-primary">
                <Star className="w-4 h-4 fill-primary text-primary" /> Minha História
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight">
                Construindo Legados com Propósito e Estratégia
              </h1>
              <p className="text-gray-300 text-lg leading-relaxed">
                Confiança se constrói com tempo, propósito e entrega. Minha jornada no mercado financeiro sempre foi sobre pessoas — famílias que buscam mais do que rentabilidade.
              </p>
            </motion.div>
            
            <motion.div {...fadeInRight} className="relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src={leoImage}
                  alt="Leonardo Sousa - Consultor Financeiro" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-primary text-white p-6 rounded-2xl shadow-xl">
                <div className="text-3xl font-bold">7+</div>
                <div className="text-sm">Anos de Experiência</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div {...fadeInUp} className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
              Uma Jornada de Transformação
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              Comecei com um objetivo simples: democratizar o acesso à inteligência financeira, oferecendo um atendimento humano, educativo e alinhado ao perfil de cada cliente. Com o tempo, esse propósito amadureceu — e se fortaleceu a cada vida impactada, a cada patrimônio protegido com estratégia e sensibilidade.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeInLeft}>
              <div className="rounded-3xl overflow-hidden shadow-xl">
                <img 
                  src={leoDubaiImage}
                  alt="Leonardo Sousa em Dubai - Premiação Top 25 Global" 
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
            
            <motion.div {...fadeInRight} className="space-y-8">
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-slate-900">
                  Do Brasil para o Mundo
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Em 2025, fui reconhecido entre os 25 melhores consultores da Prudential do Brasil, uma conquista que me levou a Dubai para receber essa honraria. Mais do que um prêmio pessoal, esse reconhecimento representa a confiança de centenas de famílias que depositaram em mim a responsabilidade de cuidar do que elas têm de mais valioso.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Essa jornada me ensinou que o verdadeiro sucesso no mercado financeiro não se mede por números em planilhas, mas pelo impacto real na vida das pessoas — pela tranquilidade de saber que o futuro está protegido, pelo legado que será deixado para as próximas gerações.
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 p-6 rounded-2xl">
                  <GraduationCap className="w-8 h-8 text-primary mb-3" />
                  <div className="font-bold text-gray-900 mb-1">Especialização</div>
                  <div className="text-sm text-gray-500">Finanças, Investimentos e Banking – PUC-RS</div>
                </div>
                <div className="bg-gray-50 p-6 rounded-2xl">
                  <Trophy className="w-8 h-8 text-primary mb-3" />
                  <div className="font-bold text-gray-900 mb-1">Prêmio Global</div>
                  <div className="text-sm text-gray-500">Top 25 Prudential – Dubai, 2025</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Meus Valores
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Princípios que guiam cada decisão e cada recomendação que faço aos meus clientes.
            </p>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {values.map((value, index) => (
              <motion.div key={index} variants={cardVariant}>
                <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-shadow">
                  <CardContent className="p-8 text-center">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                      <value.icon className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-3">{value.title}</h3>
                    <p className="text-gray-600">{value.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Minha Trajetória
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Marcos importantes que moldaram minha abordagem e filosofia de trabalho.
            </p>
          </motion.div>

          <div className="max-w-3xl mx-auto">
            {timeline.map((item, index) => (
              <motion.div 
                key={index}
                {...fadeInUp}
                transition={{ delay: index * 0.1 }}
                className="flex gap-6 mb-8 last:mb-0"
              >
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center font-bold text-sm">
                    {item.year}
                  </div>
                  {index < timeline.length - 1 && (
                    <div className="w-0.5 h-full bg-gray-200 mt-4" />
                  )}
                </div>
                <div className="flex-1 pb-8">
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 bg-[#0A2A28]">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div {...fadeInUp} className="max-w-3xl mx-auto text-center">
            <Quote className="w-16 h-16 text-primary mx-auto mb-8" />
            <blockquote className="text-2xl md:text-3xl text-white font-medium leading-relaxed mb-8">
              "Meu trabalho não é apenas sobre números e investimentos. É sobre entender sonhos, proteger conquistas e construir um legado que transcenda gerações."
            </blockquote>
            <div className="text-primary font-bold text-lg">Leonardo Sousa</div>
            <div className="text-gray-400">Consultor Financeiro</div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-primary">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div {...fadeInUp}>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Vamos Construir Seu Legado Juntos?
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
              Agende uma conversa sem compromisso e descubra como posso ajudar você a proteger e multiplicar seu patrimônio.
            </p>
            <Button 
              data-testid="button-about-agendar"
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
