import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { 
  ArrowRight, 
  Check, 
  CheckCircle2,
  ChevronRight, 
  Menu, 
  Star, 
  Briefcase, 
  Building2, 
  FileText, 
  Calculator, 
  Users, 
  LineChart, 
  ShieldCheck,
  Award,
  Scale,
  BookOpen,
  MapPin,
  Quote,
  Eye,
  Handshake,
  ClipboardCheck,
  Calendar,
  Shield,
  TrendingUp,
  Sunset,
  GitBranch,
  Lock,
  Umbrella
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { SchedulingModal } from "@/components/scheduling-modal";
import { WhatsAppButton } from "@/components/whatsapp-button";

// Import images
import ctaImage from "@assets/stock_images/road-optimized.jpg";
import leoImage from "@assets/foto-leo-optimized.jpg";
import leoDubaiImage from "@assets/foto-leo-dubai-optimized.jpg";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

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
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function Home() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSchedulingModalOpen, setIsSchedulingModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-[#0A2A28] text-white py-4">
        <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
          <div className="flex items-center">
            <div className="font-bold text-2xl tracking-tighter font-sans italic text-primary">Leonardo Sousa</div>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#" data-testid="link-nav-inicio" className="text-gray-300 hover:text-white transition-colors">Início</a>
            <Link href="/sobre"><span data-testid="link-nav-sobre" className="text-gray-300 hover:text-white transition-colors cursor-pointer">Sobre</span></Link>
            <a href="#metodo" data-testid="link-nav-metodo" className="text-gray-300 hover:text-white transition-colors">Método V.I.D.A.</a>
            <Link href="/servicos"><span data-testid="link-nav-servicos" className="text-gray-300 hover:text-white transition-colors cursor-pointer">Serviços</span></Link>
            <Link href="/calculadora"><span data-testid="link-nav-calculadora" className="text-gray-300 hover:text-white transition-colors cursor-pointer">Calculadora</span></Link>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Link href="/materiais">
              <Button data-testid="button-nav-materiais" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white rounded-md px-4 py-2 h-auto text-sm font-medium bg-transparent">
                Materiais Gratuitos
              </Button>
            </Link>
            <Link href="/diagnostico">
              <Button data-testid="button-nav-diagnostico" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white rounded-md px-4 py-2 h-auto text-sm font-medium bg-transparent">
                Diagnóstico Gratuito
              </Button>
            </Link>
            <Button 
              data-testid="button-nav-agendar"
              onClick={() => setIsSchedulingModalOpen(true)}
              className="bg-primary hover:bg-primary/90 text-white rounded-md px-4 py-2 h-auto text-sm font-medium"
            >
              Agendar Reunião
            </Button>
          </div>

          <Button 
            data-testid="button-mobile-menu"
            variant="ghost" 
            size="icon" 
            className="md:hidden text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <Menu className="w-6 h-6" />
          </Button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-[#0A2A28] border-t border-white/10 py-4">
            <div className="container mx-auto px-4 flex flex-col gap-4">
              <a 
                href="#" 
                data-testid="link-mobile-inicio"
                className="text-gray-300 hover:text-white transition-colors py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Início
              </a>
              <Link href="/sobre">
                <span 
                  data-testid="link-mobile-sobre"
                  className="text-gray-300 hover:text-white transition-colors py-2 block"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Sobre
                </span>
              </Link>
              <a 
                href="#metodo"
                data-testid="link-mobile-metodo"
                className="text-gray-300 hover:text-white transition-colors py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Método V.I.D.A.
              </a>
              <Link href="/servicos">
                <span 
                  data-testid="link-mobile-servicos"
                  className="text-gray-300 hover:text-white transition-colors py-2 block"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Serviços
                </span>
              </Link>
              <Link href="/calculadora">
                <span 
                  data-testid="link-mobile-calculadora"
                  className="text-gray-300 hover:text-white transition-colors py-2 block"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Calculadora
                </span>
              </Link>
              <div className="border-t border-white/10 pt-4 mt-2 flex flex-col gap-3">
                <Link href="/materiais">
                  <Button 
                    data-testid="button-mobile-materiais"
                    variant="outline" 
                    className="w-full border-primary text-primary hover:bg-primary hover:text-white"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Materiais Gratuitos
                  </Button>
                </Link>
                <Link href="/diagnostico">
                  <Button 
                    data-testid="button-mobile-diagnostico"
                    variant="outline" 
                    className="w-full border-primary text-primary hover:bg-primary hover:text-white"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Diagnóstico Gratuito
                  </Button>
                </Link>
                <Button 
                  data-testid="button-mobile-agendar"
                  className="w-full bg-primary hover:bg-primary/90 text-white"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    setIsSchedulingModalOpen(true);
                  }}
                >
                  Agendar Reunião
                </Button>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="bg-[#0A2A28] text-white pt-12 pb-20 md:pt-20 md:pb-32 overflow-hidden relative">
        {/* Background decorative elements could go here */}
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent opacity-50 pointer-events-none"></div>

        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 relative z-10">
              <motion.h1 variants={fadeIn} initial="initial" animate="animate" className="text-4xl md:text-6xl font-bold leading-[1.1] tracking-tight text-balance">
                Seu patrimônio merece mais do que um <span className="text-primary">gerente de banco</span>
              </motion.h1>
              
              <motion.p variants={fadeIn} initial="initial" animate="animate" transition={{ delay: 0.2 }} className="text-gray-300 text-lg md:text-xl max-w-xl leading-relaxed">
                Consultoria financeira independente para quem construiu patrimônio e não quer deixá-lo nas mãos de quem tem metas de venda. Proteção, estratégia e acompanhamento real.
              </motion.p>
              
              <motion.div variants={fadeIn} initial="initial" animate="animate" transition={{ delay: 0.3 }} className="flex flex-wrap gap-6 pt-2 text-sm">
                <div className="flex items-center gap-2">
                  <span className="text-primary font-bold text-2xl">5+</span>
                  <span className="text-gray-400">Anos no Mercado<br/>Financeiro</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-primary font-bold text-2xl">60+</span>
                  <span className="text-gray-400">Famílias Sob<br/>Consultoria</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-primary font-bold text-2xl">Top 25</span>
                  <span className="text-gray-400">Prudential —<br/>Dubai 2025</span>
                </div>
              </motion.div>
              
              <motion.div variants={fadeIn} initial="initial" animate="animate" transition={{ delay: 0.4 }} className="flex pt-4">
                <div className="flex flex-col gap-2">
                  <Button 
                    size="lg" 
                    data-testid="button-hero-agendar"
                    onClick={() => setIsSchedulingModalOpen(true)}
                    className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 h-14 text-lg font-medium shadow-[0_0_20px_rgba(52,211,153,0.3)]"
                  >
                    Agendar conversa estratégica <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                  <span className="text-xs text-gray-400 text-center">Vagas limitadas — aceito no máximo 5 novos clientes por trimestre</span>
                </div>
              </motion.div>
            </div>
            {/* Right column intentionally left empty for clean look as requested */}
            <div></div>
          </div>
        </div>
      </section>

      {/* About Me Section */}
      <section id="about" className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
             <motion.div {...fadeInLeft} className="order-1 md:order-1 relative">
               <div className="rounded-3xl overflow-hidden shadow-xl">
                 <img 
                    src={leoImage}
                    alt="Leonardo Sousa - Consultor Financeiro especializado em planejamento patrimonial" 
                    className="w-full h-full object-cover"
                    loading="lazy"
                 />
               </div>
             </motion.div>
             
             <motion.div {...fadeInRight} className="order-2 md:order-2 space-y-6">
               <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-gray-900">
                 <Star className="w-4 h-4 fill-black text-black" /> Quem Está do Outro Lado
               </div>
               
               <h2 className="text-4xl font-bold text-slate-900">Leonardo Sousa</h2>
               
               <p className="text-gray-900 font-medium leading-relaxed">
                 Confiança não se promete. Se comprova.
               </p>

               <p className="text-gray-600 leading-relaxed">
                 Comecei neste mercado há mais de 5 anos e, desde o primeiro dia, uma coisa ficou clara para mim: o problema nunca foi falta de produto financeiro. O problema sempre foi falta de alguém que olhasse para a vida inteira do cliente — não apenas para a carteira.
               </p>

               <p className="text-gray-600 leading-relaxed">
                 Atendi mais de 60 famílias. Protegi patrimônios em crises que fizeram muita gente perder o sono. E entendi que o que separa um bom consultor de um consultor excepcional não é o conhecimento técnico — é a consistência de estar presente, reunião após reunião, ano após ano, mesmo quando o mercado não dá manchete.
               </p>
               
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-8 border-gray-100 mt-8">
                 <div className="bg-gray-50 p-5 rounded-2xl flex items-start gap-4">
                   <div className="text-primary flex-shrink-0">
                     <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
                   </div>
                   <div>
                     <div className="font-bold text-gray-900 text-sm">CEA – ANBIMA</div>
                     <div className="text-xs text-gray-500">Certificação de Especialista em Investimentos</div>
                   </div>
                 </div>
                 <div className="bg-gray-50 p-5 rounded-2xl flex items-start gap-4">
                   <div className="text-primary flex-shrink-0">
                     <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
                   </div>
                   <div>
                     <div className="font-bold text-gray-900 text-sm">Pós-graduação PUC-RS</div>
                     <div className="text-xs text-gray-500">Finanças, Investimentos e Banking</div>
                   </div>
                 </div>
                 <div className="bg-gray-50 p-5 rounded-2xl flex items-start gap-4">
                   <div className="text-primary flex-shrink-0">
                     <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
                   </div>
                   <div>
                     <div className="font-bold text-gray-900 text-sm">Universidade de Genebra</div>
                     <div className="text-xs text-gray-500">Especialização em Gestão de Ativos</div>
                   </div>
                 </div>
                 <div className="bg-gray-50 p-5 rounded-2xl flex items-start gap-4">
                   <div className="text-primary flex-shrink-0">
                     <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
                   </div>
                   <div>
                     <div className="font-bold text-gray-900 text-sm">Planejamento Patrimonial</div>
                     <div className="text-xs text-gray-500">Formação em Holdings e Estruturas</div>
                   </div>
                 </div>
                 <div className="bg-gray-50 p-5 rounded-2xl flex items-start gap-4 md:col-span-2">
                   <div className="text-primary flex-shrink-0">
                     <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>
                   </div>
                   <div>
                     <div className="font-bold text-gray-900 text-sm">Top 25 Prudential Global</div>
                     <div className="text-xs text-gray-500">Premiado em Dubai, 2025 — reconhecimento internacional por excelência</div>
                   </div>
                 </div>
               </div>
             </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section - 5 Áreas V.I.D.A. */}
      <section id="services" className="py-20 bg-gray-50/50">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div {...fadeInUp} className="max-w-2xl mb-12">
             <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-gray-900 mb-4">
               <Star className="w-4 h-4 fill-black text-black" /> Serviços
             </div>
             <h2 className="text-3xl md:text-4xl font-bold mb-4">
               As 5 Áreas da Sua <span className="text-primary">Vida Financeira</span>
             </h2>
             <p className="text-gray-600">
               Cada cliente é único, mas toda vida financeira saudável precisa de equilíbrio nestas 5 dimensões.
             </p>
          </motion.div>
          
          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {/* Service 1 - Liquidez */}
            <motion.div variants={fadeIn}>
              <Card className="border-none shadow-sm hover:shadow-md transition-all duration-300 bg-white group hover:bg-primary h-full">
                <CardContent className="p-8 space-y-4">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-primary group-hover:text-white transition-colors">
                    <Shield className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-primary mb-1 uppercase tracking-wider group-hover:text-white/80">Liquidez e Reserva</div>
                    <h3 className="text-xl font-bold group-hover:text-white">Reserva de Emergência</h3>
                  </div>
                  <p className="text-sm text-gray-500 leading-relaxed group-hover:text-white/90">
                    Sua tranquilidade começa com dinheiro acessível. Estruturamos sua reserva com inteligência para que imprevistos não afetem seus planos.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Service 2 - Proteção */}
            <motion.div variants={fadeIn}>
              <Card className="border-none shadow-sm hover:shadow-md transition-all duration-300 bg-white group hover:bg-primary h-full">
                <CardContent className="p-8 space-y-4">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-primary group-hover:text-white transition-colors">
                    <Lock className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-primary mb-1 uppercase tracking-wider group-hover:text-white/80">Proteção Patrimonial</div>
                    <h3 className="text-xl font-bold group-hover:text-white">Seguros Estratégicos</h3>
                  </div>
                  <p className="text-sm text-gray-500 leading-relaxed group-hover:text-white/90">
                    Seguros certos, na medida certa. Protegemos o que você levou anos para construir — vida, saúde e patrimônio.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Service 3 - Investimentos */}
            <motion.div variants={fadeIn}>
              <Card className="border-none shadow-sm hover:shadow-md transition-all duration-300 bg-white group hover:bg-primary h-full">
                <CardContent className="p-8 space-y-4">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-primary group-hover:text-white transition-colors">
                    <TrendingUp className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-primary mb-1 uppercase tracking-wider group-hover:text-white/80">Gestão de Investimentos</div>
                    <h3 className="text-xl font-bold group-hover:text-white">Portfólios Personalizados</h3>
                  </div>
                  <p className="text-sm text-gray-500 leading-relaxed group-hover:text-white/90">
                    Alocação estratégica derivada do seu perfil real de risco. Diversificação inteligente com acompanhamento contínuo.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Service 4 - Aposentadoria */}
            <motion.div variants={fadeIn} className="md:col-start-1 lg:col-start-auto">
              <Card className="border-none shadow-sm hover:shadow-md transition-all duration-300 bg-white group hover:bg-primary h-full">
                <CardContent className="p-8 space-y-4">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-primary group-hover:text-white transition-colors">
                    <Sunset className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-primary mb-1 uppercase tracking-wider group-hover:text-white/80">Aposentadoria</div>
                    <h3 className="text-xl font-bold group-hover:text-white">Independência Financeira</h3>
                  </div>
                  <p className="text-sm text-gray-500 leading-relaxed group-hover:text-white/90">
                    PGBL, VGBL e estratégias de acumulação para que você viva dos seus investimentos — no seu tempo, do seu jeito.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Service 5 - Sucessão */}
            <motion.div variants={fadeIn}>
              <Card className="border-none shadow-sm hover:shadow-md transition-all duration-300 bg-white group hover:bg-primary h-full">
                <CardContent className="p-8 space-y-4">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-primary group-hover:text-white transition-colors">
                    <GitBranch className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-primary mb-1 uppercase tracking-wider group-hover:text-white/80">Planejamento Sucessório</div>
                    <h3 className="text-xl font-bold group-hover:text-white">Patrimônio Vira Legado</h3>
                  </div>
                  <p className="text-sm text-gray-500 leading-relaxed group-hover:text-white/90">
                    Holding, testamento, tributação e planejamento familiar. Seu patrimônio é transferido com eficiência — não com burocracia.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Método V.I.D.A. Section */}
      <section id="metodo" className="py-20 md:py-32 bg-[#0A2A28] text-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div {...fadeInUp} className="text-center max-w-3xl mx-auto mb-16">
            <div className="flex items-center justify-center gap-2 text-sm font-bold uppercase tracking-wider text-primary mb-4">
              <Star className="w-4 h-4 fill-primary" /> Metodologia
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Método <span className="text-primary">V.I.D.A.</span>
            </h2>
            <p className="text-xl text-white/80 mb-2">O caminho que seus investimentos percorrem.</p>
            <p className="text-white/60 leading-relaxed">
              Uma metodologia proprietária em 4 fases que cobre todo o ciclo da sua vida financeira — do primeiro diagnóstico ao acompanhamento contínuo.
            </p>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative"
          >
            {/* Timeline connector line - desktop only */}
            <div className="hidden lg:block absolute top-1/2 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-primary/30 via-primary/50 to-primary/30 -translate-y-1/2 z-0"></div>

            {/* Card V - Visão */}
            <motion.div variants={fadeIn} className="relative z-10">
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 h-full hover:bg-white/10 transition-all duration-300">
                <div className="flex justify-between items-start mb-6">
                  <span className="text-5xl font-bold text-primary">V</span>
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                    <Eye className="w-5 h-5 text-primary" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-3">Visão</h3>
                <p className="text-white/70 text-sm leading-relaxed">
                  Antes de qualquer reunião, você preenche um diagnóstico completo sobre sua vida financeira. Eu já chego sabendo exatamente onde você está.
                </p>
              </div>
            </motion.div>

            {/* Card I - Investimentos */}
            <motion.div variants={fadeIn} className="relative z-10">
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 h-full hover:bg-white/10 transition-all duration-300">
                <div className="flex justify-between items-start mb-6">
                  <span className="text-5xl font-bold text-primary">I</span>
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                    <Handshake className="w-5 h-5 text-primary" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-3">Investimentos</h3>
                <p className="text-white/70 text-sm leading-relaxed">
                  Em duas reuniões estratégicas, analisamos juntos sua situação, seus objetivos e definimos se faz sentido trabalharmos.
                </p>
              </div>
            </motion.div>

            {/* Card D - Diagnóstico */}
            <motion.div variants={fadeIn} className="relative z-10">
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 h-full hover:bg-white/10 transition-all duration-300">
                <div className="flex justify-between items-start mb-6">
                  <span className="text-5xl font-bold text-primary">D</span>
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                    <ClipboardCheck className="w-5 h-5 text-primary" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-3">Diagnóstico</h3>
                <p className="text-white/70 text-sm leading-relaxed">
                  Após a decisão, montamos seu plano personalizado cobrindo as 5 áreas da sua vida financeira: liquidez, proteção, investimentos, aposentadoria e sucessão.
                </p>
              </div>
            </motion.div>

            {/* Card A - Acompanhamento */}
            <motion.div variants={fadeIn} className="relative z-10">
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 h-full hover:bg-white/10 transition-all duration-300">
                <div className="flex justify-between items-start mb-6">
                  <span className="text-5xl font-bold text-primary">A</span>
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-primary" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-3">Acompanhamento</h3>
                <p className="text-white/70 text-sm leading-relaxed">
                  12 reuniões por ano — entre encontros mensais, trimestrais e uma revisão anual completa. Você nunca mais vai se sentir sozinho com seu dinheiro.
                </p>
              </div>
            </motion.div>
          </motion.div>

          <motion.div {...fadeInUp} className="text-center mt-12">
            <Link href="/diagnostico">
              <Button 
                data-testid="button-metodo-diagnostico"
                className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 h-14 text-lg font-medium shadow-[0_0_20px_rgba(52,211,153,0.3)]"
              >
                Faça seu diagnóstico gratuito <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <p className="text-white/50 text-sm mt-4">Leva menos de 5 minutos</p>
          </motion.div>
        </div>
      </section>

      {/* Case Study Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <div className="flex items-center justify-center gap-2 text-sm font-semibold uppercase tracking-[2px] text-primary mb-4">
              ⭐ COMO FUNCIONA NA PRÁTICA
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a34] mb-4">
              Um Exemplo Real de Reestruturação Patrimonial
            </h2>
            <p className="text-lg text-[#2d3748] max-w-[800px] mx-auto">
              Como reorganizamos um patrimônio de R$850k e aumentamos a segurança financeira de uma família em 90 dias.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <motion.div {...fadeInLeft} className="bg-gray-50 p-8 rounded-2xl">
              <span className="inline-block bg-red-100 text-red-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
                ⚠️ SITUAÇÃO INICIAL
              </span>
              <div className="space-y-4 text-[#2d3748]">
                <p><strong>Cliente:</strong> Advogado sócio, 38 anos, casado, 2 filhos</p>
                <p><strong>Patrimônio:</strong> R$850k investido</p>
                <p><strong>Renda mensal:</strong> R$45k</p>
                
                <h4 className="font-bold text-[#1e3a34] pt-4">O PROBLEMA:</h4>
                <ul className="space-y-2">
                  <li><span className="text-primary">→</span> 90% em CDB e Tesouro de 3 bancos diferentes</li>
                  <li><span className="text-primary">→</span> Sem reserva de emergência organizada</li>
                  <li><span className="text-primary">→</span> Seguros desatualizados (apólice de 2018)</li>
                  <li><span className="text-primary">→</span> Nenhuma diversificação internacional</li>
                  <li><span className="text-primary">→</span> Dependência 100% de renda ativa</li>
                </ul>

                <h4 className="font-bold text-[#1e3a34] pt-4">RISCO REAL:</h4>
                <p className="text-sm leading-relaxed">
                  Em caso de afastamento por doença, a família teria apenas 4 meses de cobertura. 
                  Patrimônio concentrado em renda fixa não acompanharia inflação de longo prazo.
                </p>
              </div>
            </motion.div>

            <motion.div {...fadeInRight} className="bg-gray-50 p-8 rounded-2xl">
              <span className="inline-block bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
                ✅ SOLUÇÃO IMPLEMENTADA
              </span>
              <div className="space-y-4 text-[#2d3748]">
                <h4 className="font-bold text-[#1e3a34]">FASE 1 - DIAGNÓSTICO (2 semanas)</h4>
                <ul className="space-y-1 text-sm">
                  <li><span className="text-primary">→</span> Mapeamento completo das 5 áreas V.I.D.A.</li>
                  <li><span className="text-primary">→</span> Análise de proteção familiar</li>
                  <li><span className="text-primary">→</span> Projeção de independência financeira 20 anos</li>
                </ul>

                <h4 className="font-bold text-[#1e3a34] pt-2">FASE 2 - REESTRUTURAÇÃO (60 dias)</h4>
                <ul className="space-y-1 text-sm">
                  <li><span className="text-primary">→</span> Criação de reserva de emergência: R$180k (6 meses)</li>
                  <li><span className="text-primary">→</span> Diversificação: Renda Fixa 45%, Multimercado 20%, Ações BR 15%, FIIs 10%, Dólar 10%</li>
                  <li><span className="text-primary">→</span> Seguros estratégicos: Vida R$2M + Invalidez R$1.5M</li>
                  <li><span className="text-primary">→</span> Início de portfólio internacional (ETFs globais)</li>
                </ul>

                <h4 className="font-bold text-[#1e3a34] pt-2">FASE 3 - ACOMPANHAMENTO (12 meses)</h4>
                <ul className="space-y-1 text-sm">
                  <li><span className="text-primary">→</span> Reuniões mensais + revisão trimestral</li>
                  <li><span className="text-primary">→</span> Rebalanceamento automático</li>
                  <li><span className="text-primary">→</span> Ajustes conforme mudanças de renda</li>
                </ul>

                <h4 className="font-bold text-[#1e3a34] pt-4">RESULTADO:</h4>
                <ul className="space-y-1 text-sm">
                  <li><span className="text-primary">✓</span> Família protegida por 24 meses (antes: 4 meses)</li>
                  <li><span className="text-primary">✓</span> Diversificação real implementada em 6 classes</li>
                  <li><span className="text-primary">✓</span> Exposição internacional: 0% → 10%</li>
                  <li><span className="text-primary">✓</span> Projeção de independência: não existia → 18 anos</li>
                  <li><span className="text-primary">✓</span> Cliente dorme tranquilo (antes: acordava preocupado)</li>
                </ul>
              </div>
            </motion.div>
          </div>

          <motion.div {...fadeInUp} className="bg-[#f0fdf4] p-10 rounded-2xl max-w-[900px] mx-auto text-center mb-10">
            <p className="text-lg text-[#1e3a34] leading-relaxed mb-6">
              💬 "O Leonardo está sempre atento às melhores oportunidades. 
              Demonstra segurança e clareza no conhecimento técnico. 
              A frequência de contato para me atualizar é algo que sempre 
              destaco. Sempre que tenho a oportunidade, recomendo a assessoria 
              dele para meus contatos."
            </p>
            <p className="font-semibold text-[#1e3a34]">
              — Alyson Raphael, Advogado<br/>
              <span className="font-normal text-sm text-gray-600">Cliente desde 2021</span>
            </p>
          </motion.div>

          <motion.div {...fadeInUp} className="text-center">
            <Link href="/diagnostico">
              <Button 
                variant="outline"
                data-testid="button-case-study-diagnostico"
                className="border-2 border-primary text-[#1e3a34] hover:bg-primary hover:text-white rounded-full px-8 h-14 text-base font-semibold"
              >
                Solicitar diagnóstico do meu patrimônio <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeInLeft} className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[3/4]">
              <img 
                src={leoDubaiImage}
                alt="Leonardo Sousa em Dubai - Top 25 Prudential Global 2025" 
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            </motion.div>

            <motion.div {...fadeInRight} className="space-y-10">
               <div className="space-y-4">
                  <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-gray-900">
                    <Star className="w-4 h-4 fill-black text-black" /> Por Que Sou Diferente
                  </div>
                  <h2 className="text-4xl font-bold text-slate-900">O que muda quando você tem um <span className="text-primary">consultor de verdade?</span></h2>
                  <p className="text-gray-600">A diferença entre ter um consultor e ter o consultor certo é o que acontece quando o mercado cai, quando surge uma oportunidade ou quando a vida muda de rumo.</p>
               </div>

               <div className="grid sm:grid-cols-2 gap-6">
                 <div className="bg-gray-50 p-6 rounded-2xl hover:bg-white hover:shadow-lg transition-all duration-300 border border-transparent hover:border-gray-100">
                   <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-primary mb-4">
                     <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trophy w-5 h-5"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>
                   </div>
                   <h4 className="font-bold text-lg mb-2 text-slate-900">Reconhecido Entre os Melhores do Mundo</h4>
                   <p className="text-xs text-gray-500 leading-relaxed">Premiado em Dubai como Top 25 Prudential Global. Não é título de gaveta — é resultado de anos de clientes satisfeitos, patrimônios protegidos e crescimento consistente.</p>
                 </div>

                 <div className="bg-gray-50 p-6 rounded-2xl hover:bg-white hover:shadow-lg transition-all duration-300 border border-transparent hover:border-gray-100">
                   <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-primary mb-4">
                     <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-graduation-cap w-5 h-5"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
                   </div>
                   <h4 className="font-bold text-lg mb-2 text-slate-900">Formação Técnica de Ponta</h4>
                   <div className="text-xs text-gray-500 leading-relaxed space-y-1">
                     <div>• CEA – ANBIMA (Especialista em Investimentos)</div>
                     <div>• Pós-graduação em Finanças — PUC-RS</div>
                     <div>• Gestão de Ativos — Universidade de Genebra</div>
                     <div>• Planejamento Patrimonial e Holdings</div>
                   </div>
                 </div>

                 <div className="bg-gray-50 p-6 rounded-2xl hover:bg-white hover:shadow-lg transition-all duration-300 border border-transparent hover:border-gray-100">
                   <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-primary mb-4">
                     <Users className="w-5 h-5" />
                   </div>
                   <h4 className="font-bold text-lg mb-2 text-slate-900">12 Reuniões Por Ano. No Mínimo.</h4>
                   <p className="text-xs text-gray-500 leading-relaxed">Reuniões mensais, trimestrais e uma revisão anual completa. Você sabe exatamente onde está, para onde vai e o que precisa ajustar. Eu ligo para você antes que você precise me procurar.</p>
                 </div>

                 <div className="bg-gray-50 p-6 rounded-2xl hover:bg-white hover:shadow-lg transition-all duration-300 border border-transparent hover:border-gray-100">
                   <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-primary mb-4">
                     <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-lock w-5 h-5"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                   </div>
                   <h4 className="font-bold text-lg mb-2 text-slate-900">Sem Conflito de Interesses. Ponto.</h4>
                   <p className="text-xs text-gray-500 leading-relaxed">Não recebo comissão de produto. Não tenho meta de captação. Meu único compromisso é com o seu patrimônio — e a única pessoa que me paga é você. Isso muda tudo.</p>
                 </div>
               </div>

               <Button 
                 data-testid="button-differentials-agendar"
                 onClick={() => setIsSchedulingModalOpen(true)}
                 className="bg-[#28bd76] hover:bg-[#28bd76]/90 text-white rounded-full px-8 h-12"
               >
                 Vamos conversar sobre o que faz sentido para você <ArrowRight className="ml-2 w-4 h-4" />
               </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Scarcity Section */}
      <section className="py-20 bg-[#1e3a34]">
        <div className="container mx-auto px-4 md:px-6 max-w-[900px]">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <div className="flex items-center justify-center gap-2 text-sm font-semibold uppercase tracking-[2px] text-primary mb-4">
              ⭐ ESCASSEZ COMO PRINCÍPIO
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Por Que Aceito Apenas 5 Novos Clientes Por Trimestre
            </h2>
          </motion.div>

          <motion.div {...fadeInUp} className="space-y-16">
            <div>
              <h3 className="text-2xl font-bold text-primary mb-5">A Matemática da Excelência</h3>
              <div className="text-white text-lg leading-relaxed space-y-4">
                <p>Cada cliente do Método V.I.D.A. recebe:</p>
                <ul className="space-y-2">
                  <li><span className="text-primary">→</span> 12 reuniões por ano (mínimo)</li>
                  <li><span className="text-primary">→</span> 1 revisão trimestral completa</li>
                  <li><span className="text-primary">→</span> 1 reestruturação anual profunda</li>
                  <li><span className="text-primary">→</span> Acesso direto via WhatsApp</li>
                </ul>
                <p>Isso significa 720 horas de atendimento dedicado por ano para minha carteira de 60 famílias.</p>
                <p>Matematicamente, não consigo manter esse padrão de excelência com mais clientes. Qualidade não escala. Processos, sim. Mas atenção personalizada, não.</p>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-primary mb-5">Escolha Consciente</h3>
              <div className="text-white text-lg leading-relaxed space-y-4">
                <p>A diferença entre ter 200 clientes e ter 60 clientes não é só numérica — é filosófica.</p>
                <p className="font-semibold">Com 200 clientes:</p>
                <ul className="space-y-1">
                  <li><span className="text-primary">→</span> Você vira gerente de relacionamento</li>
                  <li><span className="text-primary">→</span> Reuniões viram check-ins rápidos</li>
                  <li><span className="text-primary">→</span> Estratégia vira execução automática</li>
                  <li><span className="text-primary">→</span> Cliente vira número</li>
                </ul>
                <p className="font-semibold pt-4">Com 60 clientes:</p>
                <ul className="space-y-1">
                  <li><span className="text-primary">→</span> Você conhece cada situação em detalhe</li>
                  <li><span className="text-primary">→</span> Reuniões são sessões de planejamento real</li>
                  <li><span className="text-primary">→</span> Estratégia é personalizada ao extremo</li>
                  <li><span className="text-primary">→</span> Cliente vira parceria de longo prazo</li>
                </ul>
                <p className="pt-4">Eu escolhi o segundo caminho. Conscientemente.</p>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-primary mb-5">O Compromisso</h3>
              <div className="text-white text-lg leading-relaxed space-y-4">
                <p>Quando você entra, outra pessoa fica de fora.</p>
                <p>Por isso o diagnóstico inicial existe — para garantir que você está no momento certo para esse nível de acompanhamento.</p>
                <p>Não é sobre quanto você tem. É sobre o quanto você está disposto a reorganizar.</p>
                <p>Se você quer um consultor que responde às 22h porque está revisando seu portfólio antes da reunião de amanhã, você está no lugar certo.</p>
                <p>Se você quer alguém que atende 200 pessoas e manda mensagem automática, existem opções melhores no mercado.</p>
              </div>
            </div>
          </motion.div>

          <motion.div {...fadeInUp} className="text-center mt-12">
            <Link href="/diagnostico">
              <Button 
                data-testid="button-scarcity-vagas"
                className="bg-primary hover:bg-white hover:text-[#1e3a34] text-[#1e3a34] rounded-full px-8 h-14 text-base font-semibold"
              >
                Verificar se ainda há vagas neste trimestre <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Industries Served Banner */}
      <section className="py-10 bg-[#EAFBF4] border-y border-primary/10 overflow-hidden">
         <div className="container mx-auto px-4">
           <div className="flex flex-col items-center justify-center gap-6 text-center">
             <span className="font-bold text-gray-900 whitespace-nowrap">Perfil de quem eu atendo:</span>
             <div className="flex flex-wrap justify-center gap-4">
               {["Empresários e Sócios de Negócios", "Médicos, Advogados e Profissionais Liberais", "Investidores com Patrimônio Relevante", "Famílias que Pensam em Legado", "Brasileiros com Vida Financeira no Exterior"].map((industry) => (
                 <Badge key={industry} variant="secondary" className="bg-white hover:bg-white text-teal-800 px-4 py-2 rounded-full shadow-sm text-sm font-medium border border-teal-100 flex items-center gap-2">
                   <CheckCircle2 className="w-4 h-4 text-primary" />
                   {industry}
                 </Badge>
               ))}
             </div>
           </div>
         </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <div className="flex items-center justify-center gap-2 text-sm font-bold uppercase tracking-wider text-gray-900 mb-4">
               <Star className="w-4 h-4 fill-black text-black" /> Quem Já Vive Isso
             </div>
             <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
               Resultados que falam <span className="text-primary">por si</span>
             </h2>
             <p className="text-gray-600 mt-4">Quem já tem um consultor dedicado não volta atrás. Veja o que dizem os clientes que confiam no meu trabalho há anos.</p>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            className="grid md:grid-cols-2 gap-8"
          >
            {/* Testimonial 1 */}
            <motion.div variants={fadeIn} className="bg-gray-50 p-8 rounded-3xl relative flex flex-col justify-between">
              <div className="text-primary/20 mb-6">
                <Quote className="w-10 h-10" />
              </div>
              <div className="relative z-10">
                <div className="inline-block bg-primary/10 text-primary text-xs font-bold px-3 py-1 rounded-full mb-4">
                  Patrimônio cresceu 45% em 2 anos
                </div>
                <p className="text-lg font-medium text-gray-800 mb-8 leading-relaxed">
                  "Meu contato com o Leonardo é praticamente semanal. Estamos alinhados frente aos objetivos de carreira e os resultados deste planejamento não se limitam à rentabilidade — é uma estrutura de ativos coerente com meu planejamento de curto, médio e longo prazo."
                </p>
                <div className="flex items-center gap-4">
                  <div>
                    <h4 className="font-bold text-gray-900">Rodrigo Castro</h4>
                    <p className="text-xs text-gray-500">Empresário • Cliente desde 2022</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div variants={fadeIn} className="space-y-8">
              {/* Testimonial 2 */}
              <div className="bg-gray-50 p-8 rounded-3xl relative">
                <div className="text-primary/20 mb-6">
                  <Quote className="w-8 h-8" />
                </div>
                <div className="relative z-10">
                  <div className="inline-block bg-primary/10 text-primary text-xs font-bold px-3 py-1 rounded-full mb-4">
                    Economizou 30% em impostos
                  </div>
                  <p className="font-medium text-gray-800 mb-6 text-sm leading-relaxed">
                    "O Leonardo está sempre atento às melhores oportunidades. Demonstra segurança e clareza no conhecimento técnico. A frequência de contato para me atualizar é algo que sempre destaco. Sempre que tenho a oportunidade, recomendo a assessoria dele para meus contatos."
                  </p>
                  <div className="flex items-center gap-3">
                    <div>
                      <h4 className="font-bold text-gray-900 text-sm">Alyson Raphael</h4>
                      <p className="text-xs text-gray-500">Advogado • Cliente desde 2021</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Testimonial 3 */}
              <div className="bg-gray-50 p-8 rounded-3xl relative">
                <div className="text-primary/20 mb-6">
                  <Quote className="w-8 h-8" />
                </div>
                <div className="relative z-10">
                  <div className="inline-block bg-primary/10 text-primary text-xs font-bold px-3 py-1 rounded-full mb-4">
                    Dobrou patrimônio em 3 anos
                  </div>
                  <p className="font-medium text-gray-800 mb-6 text-sm leading-relaxed">
                    "Excelente profissional, sempre explicando tudo com muita transparência e paciência. Muito atencioso e sempre com o cuidado de não me deixar com nenhuma dúvida. Correto, profissional e sempre fazendo reuniões para que eu acompanhe meus investimentos."
                  </p>
                  <div className="flex items-center gap-3">
                    <div>
                      <h4 className="font-bold text-gray-900 text-sm">Felipe Vianna</h4>
                      <p className="text-xs text-gray-500">Empresário • Cliente desde 2020</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Letters Section */}
      <section className="py-20 bg-[#f7fafc]">
        <div className="container mx-auto px-4 md:px-6 max-w-[1000px]">
          <motion.div {...fadeInUp} className="text-center">
            <div className="flex items-center justify-center gap-2 text-sm font-semibold uppercase tracking-[2px] text-primary mb-4">
              📝 CARTAS DE VIDA E PATRIMÔNIO
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-[#1e3a34] mb-5">
              Reflexões Semanais Sobre Decisões, Processos e Patrimônio
            </h2>
            <p className="text-lg text-[#2d3748] max-w-[700px] mx-auto leading-relaxed mb-10">
              Toda segunda-feira, publico uma carta sobre as decisões que não aparecem em relatórios, mas custam mais que qualquer investimento errado.
              <br/><br/>
              Não é sobre mercado. É sobre como vida e patrimônio se conectam — e por que a maioria adia as escolhas mais caras.
            </p>
            
            <div className="text-left max-w-[500px] mx-auto mb-10">
              <p className="text-[#2d3748] font-medium mb-4">Últimas cartas publicadas:</p>
              <ul className="space-y-3 text-[#2d3748]">
                <li><span className="text-primary">→</span> "As decisões mais caras não estão na carteira"</li>
                <li><span className="text-primary">→</span> "Quando o consultor ocupa o cargo de CEO da vida financeira"</li>
                <li><span className="text-primary">→</span> "Quando o patrimônio continua, mas a vida já mudou"</li>
              </ul>
            </div>

            <a href="https://leonardodesousa.substack.com" target="_blank" rel="noopener noreferrer" data-testid="link-letters-substack">
              <Button 
                data-testid="button-letters-substack"
                className="bg-[#1e3a34] hover:bg-primary text-white rounded-full px-8 h-14 text-base font-semibold"
              >
                Ler cartas completas <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </a>
            <p className="text-sm text-gray-500 mt-5">
              <span className="text-primary">✓</span> Gratuito  <span className="text-primary ml-4">✓</span> Sem spam  <span className="text-primary ml-4">✓</span> Cancele quando quiser
            </p>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-[#F8FAFC]">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-12 gap-12">
            <motion.div {...fadeInLeft} className="md:col-span-4">
               <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-gray-900 mb-4">
                 <Star className="w-4 h-4 fill-black text-black" /> Perguntas Comuns
               </div>
               <h2 className="text-3xl font-bold text-slate-900 mb-4">
                 Antes de agendar, você provavelmente <span className="text-primary">quer saber:</span>
               </h2>
               <p className="text-gray-600 mb-8">
                 Respostas diretas para as perguntas que todo cliente fez antes de começar.
               </p>
            </motion.div>

            <motion.div {...fadeInRight} className="md:col-span-8">
              <Accordion type="single" collapsible className="w-full space-y-4">
                <AccordionItem value="item-0" className="bg-white px-6 rounded-xl border-none shadow-sm">
                  <AccordionTrigger className="hover:no-underline font-bold text-gray-800 py-6 text-left">O que é o Método V.I.D.A.?</AccordionTrigger>
                  <AccordionContent className="text-gray-500 pb-6 leading-relaxed">
                    O Método V.I.D.A. é minha metodologia proprietária de consultoria financeira, desenvolvida ao longo de mais de 5 anos de experiência. Ele cobre todo o ciclo do relacionamento com você em 4 fases: Visão (diagnóstico inicial), Investimentos (reuniões estratégicas), Diagnóstico (plano personalizado) e Acompanhamento (12 reuniões por ano). O objetivo é que sua vida financeira seja gerida de forma completa, cobrindo 5 áreas essenciais: liquidez, proteção, investimentos, aposentadoria e sucessão.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-01" className="bg-white px-6 rounded-xl border-none shadow-sm">
                  <AccordionTrigger className="hover:no-underline font-bold text-gray-800 py-6 text-left">Com que frequência terei acompanhamento?</AccordionTrigger>
                  <AccordionContent className="text-gray-500 pb-6 leading-relaxed">
                    No meu modelo de trabalho, você tem 12 pontos de contato por ano: 8 reuniões mensais rápidas (30 minutos) para check-in e atualizações, 3 reuniões trimestrais aprofundadas (60 minutos) com análise de mercado e rebalanceamento, e 1 reunião anual completa (90 minutos) para revisão patrimonial e planejamento do próximo ano. Além disso, tenho um protocolo de comunicação proativa em dias de crise no mercado — eu ligo para você antes que você precise me procurar.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-1" className="bg-white px-6 rounded-xl border-none shadow-sm">
                  <AccordionTrigger className="hover:no-underline font-bold text-gray-800 py-6 text-left">Para quem é essa consultoria?</AccordionTrigger>
                  <AccordionContent className="text-gray-500 pb-6 leading-relaxed">
                    Para quem já construiu patrimônio — ou está no caminho — e não quer depender de gerentes de banco ou assessores com metas de venda. Atendo empresários, profissionais liberais, investidores patrimoniais e famílias que pensam em proteção e legado de longo prazo.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2" className="bg-white px-6 rounded-xl border-none shadow-sm">
                  <AccordionTrigger className="hover:no-underline font-bold text-gray-800 py-6 text-left">Existe um valor mínimo para ser atendido?</AccordionTrigger>
                  <AccordionContent className="text-gray-500 pb-6 leading-relaxed">
                    Sim. Trabalho com clientes a partir de R$ 300 mil em patrimônio investido ou com capacidade de aporte mensal relevante. Esse patamar permite que eu monte uma estratégia diversificada de verdade — com impacto real nos seus resultados.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-3" className="bg-white px-6 rounded-xl border-none shadow-sm">
                  <AccordionTrigger className="hover:no-underline font-bold text-gray-800 py-6 text-left">Como funciona na prática?</AccordionTrigger>
                  <AccordionContent className="text-gray-500 pb-6 leading-relaxed">
                    Funciona em três passos. Primeiro, uma conversa estratégica gratuita para eu entender onde você está e onde quer chegar. Segundo, um diagnóstico patrimonial completo — eu analiso tudo antes de propor qualquer coisa. Terceiro, se fizer sentido para os dois lados, começamos com um plano de ação e acompanhamento contínuo: reuniões mensais, trimestrais e uma revisão anual. E sim, você tem acesso direto por WhatsApp.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-4" className="bg-white px-6 rounded-xl border-none shadow-sm">
                  <AccordionTrigger className="hover:no-underline font-bold text-gray-800 py-6 text-left">Quanto custa?</AccordionTrigger>
                  <AccordionContent className="text-gray-500 pb-6 leading-relaxed">
                    Depende da complexidade do seu caso, mas funciona assim: cobro um fee fixo anual sobre o patrimônio sob gestão. Sem taxa escondida, sem comissão de produto, sem surpresas. Na primeira conversa, explico exatamente quanto seria e o que você recebe em troca — antes de qualquer compromisso.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-5" className="bg-white px-6 rounded-xl border-none shadow-sm">
                  <AccordionTrigger className="hover:no-underline font-bold text-gray-800 py-6 text-left">Atende fora do estado ou fora do Brasil?</AccordionTrigger>
                  <AccordionContent className="text-gray-500 pb-6 leading-relaxed">
                    Sim. Atendo clientes em qualquer lugar do Brasil e brasileiros com patrimônio no exterior. Toda a estrutura funciona online — e o nível de proximidade e confidencialidade é exatamente o mesmo. Tenho clientes que nunca estiveram na mesma cidade que eu e fazemos reuniões semanais há anos.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-6" className="bg-white px-6 rounded-xl border-none shadow-sm">
                  <AccordionTrigger className="hover:no-underline font-bold text-gray-800 py-6 text-left">Qual a diferença entre você e o assessor da corretora?</AccordionTrigger>
                  <AccordionContent className="text-gray-500 pb-6 leading-relaxed">
                    A diferença fundamental é uma só: eu trabalho para você. Não recebo comissão de nenhum produto, não tenho meta de captação e não respondo a nenhuma instituição financeira. Quando recomendo algo, é porque faz sentido para o seu patrimônio — não porque alguém me paga para recomendar.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-7" className="bg-white px-6 rounded-xl border-none shadow-sm">
                  <AccordionTrigger className="hover:no-underline font-bold text-gray-800 py-6 text-left">Em quanto tempo vou ver resultado?</AccordionTrigger>
                  <AccordionContent className="text-gray-500 pb-6 leading-relaxed">
                    Depende do que você chama de resultado. Organização e clareza — nas primeiras semanas. Você vai saber exatamente onde está cada centavo, qual o custo real dos seus investimentos e o que precisa mudar. Crescimento patrimonial consistente — de 6 a 12 meses. Meu trabalho é construir patrimônio sólido, não prometer retornos de curto prazo. Quem busca fórmula mágica vai se frustrar. Quem busca consistência vai ficar por anos.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-12">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div 
            {...fadeInUp}
            className="bg-[#0A2A28] rounded-3xl overflow-hidden relative"
          >
             <div className="grid md:grid-cols-2 relative z-10 h-full">
               <div className="p-10 md:p-16 space-y-6 flex flex-col justify-center">
                 <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight">
                   O melhor momento para organizar seu patrimônio era ontem. O segundo melhor é agora.
                 </h2>
                 <p className="text-gray-300 max-w-md leading-relaxed">
                   Uma conversa de 30 minutos pode mudar a forma como você enxerga seus investimentos, seus riscos e seu futuro. Sem compromisso, sem pressão — só clareza.
                 </p>
                 <Button 
                   data-testid="button-cta-agendar"
                   onClick={() => setIsSchedulingModalOpen(true)}
                   className="bg-white text-[#0A2A28] hover:bg-gray-100 rounded-full px-8 py-6 h-auto w-fit mt-4 text-base font-medium"
                 >
                   Agendar minha conversa estratégica <ArrowRight className="ml-2 w-4 h-4" />
                 </Button>
               </div>
               
               <div className="relative h-full min-h-[300px] md:min-h-[400px]">
                  <img 
                    src={ctaImage} 
                    alt="Estrada simbolizando a jornada de planejamento financeiro" 
                    className="absolute inset-0 w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#0A2A28] via-transparent to-transparent md:bg-gradient-to-l"></div>
               </div>
             </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white pt-20 pb-10 border-t border-gray-100">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10 mb-16">
             <div className="col-span-2 lg:col-span-2 space-y-6">
                <div className="font-bold text-2xl tracking-tighter font-sans italic text-slate-900">Leonardo Sousa</div>
                <p className="text-gray-500 text-sm max-w-xs leading-relaxed">
                  Consultoria financeira independente para quem leva patrimônio a sério.
                </p>
                <div className="flex gap-4 pt-2">
                  <a href="https://www.linkedin.com/in/leonardopsousa/" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-primary hover:text-white transition-colors cursor-pointer">
                    <span className="sr-only">LinkedIn</span>
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z"></path><rect width="4" height="12" x="2" y="9"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                  </a>
                  <a href="https://www.instagram.com/leonardodesousa/" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-primary hover:text-white transition-colors cursor-pointer">
                    <span className="sr-only">Instagram</span>
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"></path><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line></svg>
                  </a>
                </div>
             </div>

             <div>
               <h4 className="font-bold mb-6 text-sm uppercase tracking-wider">Navegação</h4>
               <ul className="space-y-4 text-sm text-gray-500">
                 <li><a href="#" className="hover:text-primary transition-colors">Início</a></li>
                 <li><Link href="/sobre" className="hover:text-primary transition-colors">Sobre</Link></li>
                 <li><a href="#metodo" className="hover:text-primary transition-colors">Método V.I.D.A.</a></li>
                 <li><Link href="/servicos" className="hover:text-primary transition-colors">Serviços</Link></li>
                 <li><Link href="/materiais" data-testid="link-footer-materiais" className="hover:text-primary transition-colors">Materiais</Link></li>
               </ul>
             </div>

             <div>
               <h4 className="font-bold mb-6 text-sm uppercase tracking-wider">Ferramentas</h4>
               <ul className="space-y-4 text-sm text-gray-500">
                 <li><Link href="/diagnostico" data-testid="link-footer-diagnostico" className="hover:text-primary transition-colors">Diagnóstico V.I.D.A.</Link></li>
                 <li><Link href="/quiz-perfil" data-testid="link-footer-quiz" className="hover:text-primary transition-colors">Quiz de Perfil</Link></li>
                 <li><Link href="/calculadora" data-testid="link-footer-calculadora" className="hover:text-primary transition-colors">Calculadora</Link></li>
                 <li><Link href="/newsletter" data-testid="link-footer-newsletter" className="hover:text-primary transition-colors">Newsletter</Link></li>
               </ul>
             </div>

             <div>
               <h4 className="font-bold mb-6 text-sm uppercase tracking-wider">Legal</h4>
               <ul className="space-y-4 text-sm text-gray-500">
                 <li><Link href="/privacidade" data-testid="link-footer-privacidade" className="hover:text-primary transition-colors">Política de Privacidade</Link></li>
                 <li><Link href="/termos" data-testid="link-footer-termos" className="hover:text-primary transition-colors">Termos de Uso</Link></li>
                 <li><button data-testid="button-footer-cookies" onClick={() => { localStorage.removeItem('cookie_consent'); window.location.reload(); }} className="hover:text-primary transition-colors">Gerenciar Cookies</button></li>
               </ul>
             </div>
          </div>

          <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-400">
            <p>© 2026 Leonardo Sousa. Todos os direitos reservados.</p>
            <p>Desenvolvido por Leonardo Sousa</p>
          </div>
        </div>
      </footer>

      <SchedulingModal open={isSchedulingModalOpen} onOpenChange={setIsSchedulingModalOpen} />
      <WhatsAppButton />
    </div>
  );
}
