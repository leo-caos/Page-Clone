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
  Quote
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

          <div className="hidden md:flex items-center gap-10 text-sm font-medium">
            <a href="#" data-testid="link-nav-inicio" className="text-gray-300 hover:text-white transition-colors">Início</a>
            <Link href="/sobre"><span data-testid="link-nav-sobre" className="text-gray-300 hover:text-white transition-colors cursor-pointer">Sobre</span></Link>
            <Link href="/servicos"><span data-testid="link-nav-servicos" className="text-gray-300 hover:text-white transition-colors cursor-pointer">Serviços</span></Link>
            <Link href="/calculadora"><span data-testid="link-nav-calculadora" className="text-gray-300 hover:text-white transition-colors cursor-pointer">Calculadora</span></Link>
            <a href="https://leonardodesousa.substack.com/" target="_blank" rel="noopener noreferrer" data-testid="link-nav-newsletter" className="text-gray-300 hover:text-white transition-colors">Newsletter</a>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Link href="/materiais">
              <Button data-testid="button-nav-materiais" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white rounded-md px-5 py-2 h-auto text-sm font-medium bg-transparent">
                Materiais Gratuitos
              </Button>
            </Link>
            <Button 
              data-testid="button-nav-agendar"
              onClick={() => setIsSchedulingModalOpen(true)}
              className="bg-primary hover:bg-primary/90 text-white rounded-md px-5 py-2 h-auto text-sm font-medium"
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
              <a 
                href="https://leonardodesousa.substack.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                data-testid="link-mobile-newsletter"
                className="text-gray-300 hover:text-white transition-colors py-2"
              >
                Newsletter
              </a>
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
                Consultoria financeira personalizada para quem exige <span className="text-primary">mais do que o básico</span>
              </motion.h1>
              
              <motion.p variants={fadeIn} initial="initial" animate="animate" transition={{ delay: 0.2 }} className="text-gray-300 text-lg md:text-xl max-w-xl leading-relaxed">
                Há mais de 12 anos no mercado financeiro, atendo pessoas e famílias que buscam proteção patrimonial, decisões estratégicas e tranquilidade financeira — com discrição, clareza e visão de longo prazo.
              </motion.p>
              
              <motion.div variants={fadeIn} initial="initial" animate="animate" transition={{ delay: 0.3 }} className="flex flex-wrap gap-6 pt-2 text-sm">
                <div className="flex items-center gap-2">
                  <span className="text-primary font-bold text-2xl">12+</span>
                  <span className="text-gray-400">Anos de<br/>Experiência</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-primary font-bold text-2xl">200+</span>
                  <span className="text-gray-400">Famílias<br/>Atendidas</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-primary font-bold text-2xl">Top 25</span>
                  <span className="text-gray-400">Prudential<br/>Global</span>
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
                    Agende uma reunião confidencial <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                  <span className="text-xs text-gray-400 text-center">Agenda limitada: apenas 5 novos clientes por trimestre</span>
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
                 <Star className="w-4 h-4 fill-black text-black" /> Minha Jornada
               </div>
               
               <h2 className="text-4xl font-bold text-slate-900">Leonardo Sousa</h2>
               
               <p className="text-gray-900 font-medium leading-relaxed">
                 Confiança se constrói com tempo, propósito e entrega.
               </p>

               <p className="text-gray-600 leading-relaxed">
                 Minha história no mercado financeiro nunca foi sobre vender produtos. Sempre foi sobre pessoas. Famílias que buscam mais do que rentabilidade: buscam segurança, tranquilidade e um legado com significado.
               </p>

               <p className="text-gray-600 leading-relaxed">
                 Comecei com um objetivo simples: democratizar o acesso à inteligência financeira, oferecendo um atendimento humano, educativo e alinhado ao perfil de cada cliente. Com o tempo, esse propósito amadureceu — e se fortaleceu a cada vida impactada, a cada patrimônio protegido com estratégia e sensibilidade.
               </p>
               
               <div className="grid grid-cols-2 gap-6 pt-8 border-gray-100 mt-8">
                 <div className="bg-gray-50 p-6 rounded-2xl">
                   <div className="text-gray-900 mb-3">
                     <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-graduation-cap"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
                   </div>
                   <div className="font-bold text-gray-900 mb-1">Especialização</div>
                   <div className="text-sm text-gray-500">Finanças, Investimentos e Banking – PUC-RS</div>
                 </div>
                 <div className="bg-gray-50 p-6 rounded-2xl">
                   <div className="text-gray-900 mb-3">
                     <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trophy"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>
                   </div>
                   <div className="font-bold text-gray-900 mb-1">Prêmio Global</div>
                   <div className="text-sm text-gray-500">Top 25 da Prudential – Dubai, 2025</div>
                 </div>
               </div>
             </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-gray-50/50">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div {...fadeInUp} className="max-w-2xl mb-12">
             <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-gray-900 mb-4">
               <Star className="w-4 h-4 fill-black text-black" /> Serviços
             </div>
             <h2 className="text-3xl md:text-4xl font-bold mb-4">
               Minhas <span className="text-primary">Soluções</span>
             </h2>
             <p className="text-gray-600">
               Soluções financeiras completas adaptadas às suas necessidades e objetivos únicos.
             </p>
          </motion.div>
          
          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {/* Service 1 */}
            <motion.div variants={fadeIn}>
              <Card className="border-none shadow-sm hover:shadow-md transition-all duration-300 bg-white group hover:bg-primary h-full">
                <CardContent className="p-8 space-y-4">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-primary group-hover:text-white transition-colors">
                    <Users className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-primary mb-1 uppercase tracking-wider group-hover:text-white/80">Consultoria Personalizada</div>
                    <h3 className="text-xl font-bold group-hover:text-white">Atendimento Individualizado</h3>
                  </div>
                  <p className="text-sm text-gray-500 leading-relaxed group-hover:text-white/90">
                    Soluções sob medida com acompanhamento direto e discrição total.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Service 2 */}
            <motion.div variants={fadeIn}>
              <Card className="border-none shadow-sm hover:shadow-md transition-all duration-300 bg-white group hover:bg-primary h-full">
                <CardContent className="p-8 space-y-4">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-primary group-hover:text-white transition-colors">
                    <Calculator className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-primary mb-1 uppercase tracking-wider group-hover:text-white/80">Diagnóstico Patrimonial</div>
                    <h3 className="text-xl font-bold group-hover:text-white">Mapeamento de Patrimônio</h3>
                  </div>
                  <p className="text-sm text-gray-500 leading-relaxed group-hover:text-white/90">
                    Visão completa da sua vida financeira para orientar decisões estratégicas.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Service 3 */}
            <motion.div variants={fadeIn}>
              <Card className="border-none shadow-sm hover:shadow-md transition-all duration-300 bg-white group hover:bg-primary h-full">
                <CardContent className="p-8 space-y-4">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-primary group-hover:text-white transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-piggy-bank w-6 h-6"><path d="M19 5c-1.5 0-2.8 1.4-3 2-3.5-1.5-11-.3-11 5 0 1.8 0 3 2 4.5V20h4v-2h3v2h4v-4c1-.5 1.7-1 2-2.5V5z"/><path d="M2 9v1c0 1.1.9 2 2 2h1"/><path d="M16 11h.01"/></svg>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-primary mb-1 uppercase tracking-wider group-hover:text-white/80">Planejamento Financeiro Pessoal</div>
                    <h3 className="text-xl font-bold group-hover:text-white">Organização Financeira</h3>
                  </div>
                  <p className="text-sm text-gray-500 leading-relaxed group-hover:text-white/90">
                    Clareza, metas reais e liberdade para tomar decisões com inteligência.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Service 4 */}
            <motion.div variants={fadeIn}>
              <Card className="border-none shadow-sm hover:shadow-md transition-all duration-300 bg-white group hover:bg-primary h-full">
                <CardContent className="p-8 space-y-4">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-primary group-hover:text-white transition-colors">
                    <Briefcase className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-primary mb-1 uppercase tracking-wider group-hover:text-white/80">Gestão de Investimentos</div>
                    <h3 className="text-xl font-bold group-hover:text-white">Portfólios Estratégicos</h3>
                  </div>
                  <p className="text-sm text-gray-500 leading-relaxed group-hover:text-white/90">
                    Personalização absoluta com foco em proteção, performance e longo prazo.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Service 5 */}
            <motion.div variants={fadeIn}>
              <Card className="border-none shadow-sm hover:shadow-md transition-all duration-300 bg-white group hover:bg-primary h-full">
                <CardContent className="p-8 space-y-4">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-primary group-hover:text-white transition-colors">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-primary mb-1 uppercase tracking-wider group-hover:text-white/80">Sucessão e Tributação</div>
                    <h3 className="text-xl font-bold group-hover:text-white">Planejamento Sucessório</h3>
                  </div>
                  <p className="text-sm text-gray-500 leading-relaxed group-hover:text-white/90">
                    Transforme patrimônio em legado com estratégias jurídicas e fiscais sob medida.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Service 6 */}
            <motion.div variants={fadeIn}>
              <Card className="border-none shadow-sm hover:shadow-md transition-all duration-300 bg-white group hover:bg-primary h-full">
                <CardContent className="p-8 space-y-4">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-primary group-hover:text-white transition-colors">
                    <FileText className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-primary mb-1 uppercase tracking-wider group-hover:text-white/80">Educação Financeira</div>
                    <h3 className="text-xl font-bold group-hover:text-white">Conteúdos Exclusivos</h3>
                  </div>
                  <p className="text-sm text-gray-500 leading-relaxed group-hover:text-white/90">
                    Materiais estratégicos para quem busca investir com mais consciência e clareza.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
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
                    <Star className="w-4 h-4 fill-black text-black" /> Diferenciais
                  </div>
                  <h2 className="text-4xl font-bold text-slate-900">Por que escolher <span className="text-primary">Leonardo Sousa?</span></h2>
                  <p className="text-gray-600">Consultoria que vai além dos números — com estratégia, ética e compromisso real com o seu futuro financeiro.</p>
               </div>

               <div className="grid sm:grid-cols-2 gap-6">
                 <div className="bg-gray-50 p-6 rounded-2xl hover:bg-white hover:shadow-lg transition-all duration-300 border border-transparent hover:border-gray-100">
                   <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-primary mb-4">
                     <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trophy w-5 h-5"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>
                   </div>
                   <h4 className="font-bold text-lg mb-2 text-slate-900">Reconhecimento Global</h4>
                   <p className="text-xs text-gray-500 leading-relaxed">Entre os Top 25 da Prudential no mundo, com premiação internacional em Dubai — reconhecimento por excelência em planejamento patrimonial e entrega consistente.</p>
                 </div>

                 <div className="bg-gray-50 p-6 rounded-2xl hover:bg-white hover:shadow-lg transition-all duration-300 border border-transparent hover:border-gray-100">
                   <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-primary mb-4">
                     <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-graduation-cap w-5 h-5"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
                   </div>
                   <h4 className="font-bold text-lg mb-2 text-slate-900">Especialização com Certificação de Mercado</h4>
                   <p className="text-xs text-gray-500 leading-relaxed">Especialista em Investimentos (CEA - ANBIMA) e pós-graduado em Finanças, Investimentos e Banking pela PUC-RS. Formação técnica aliada à experiência prática.</p>
                 </div>

                 <div className="bg-gray-50 p-6 rounded-2xl hover:bg-white hover:shadow-lg transition-all duration-300 border border-transparent hover:border-gray-100">
                   <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-primary mb-4">
                     <Users className="w-5 h-5" />
                   </div>
                   <h4 className="font-bold text-lg mb-2 text-slate-900">Atendimento Sob Medida</h4>
                   <p className="text-xs text-gray-500 leading-relaxed">Análise profunda do perfil, estratégias personalizadas e acompanhamento contínuo — tudo com foco na construção de patrimônio, proteção e legado.</p>
                 </div>

                 <div className="bg-gray-50 p-6 rounded-2xl hover:bg-white hover:shadow-lg transition-all duration-300 border border-transparent hover:border-gray-100">
                   <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-primary mb-4">
                     <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-lock w-5 h-5"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                   </div>
                   <h4 className="font-bold text-lg mb-2 text-slate-900">Ética e Discrição Incondicionais</h4>
                   <p className="text-xs text-gray-500 leading-relaxed">Atuação transparente, sem conflito de interesses. Atendimento sigiloso, independente e guiado por princípios inegociáveis.</p>
                 </div>
               </div>

               <Button 
                 data-testid="button-differentials-agendar"
                 onClick={() => setIsSchedulingModalOpen(true)}
                 className="bg-[#28bd76] hover:bg-[#28bd76]/90 text-white rounded-full px-8 h-12"
               >
                 Vamos conversar sobre seu futuro financeiro <ArrowRight className="ml-2 w-4 h-4" />
               </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Industries Served Banner */}
      <section className="py-10 bg-[#EAFBF4] border-y border-primary/10 overflow-hidden">
         <div className="container mx-auto px-4">
           <div className="flex flex-col items-center justify-center gap-6 text-center">
             <span className="font-bold text-gray-900 whitespace-nowrap">Quem confia no meu trabalho:</span>
             <div className="flex flex-wrap justify-center gap-4">
               {["Empresários e Donos de Negócios", "Profissionais Liberais e Autônomos", "Investidores Patrimoniais", "Famílias de Alta Renda", "Brasileiros com Vida Financeira Internacional"].map((industry) => (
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
               <Star className="w-4 h-4 fill-black text-black" /> Depoimentos
             </div>
             <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
               Resultados que constroem <span className="text-primary">confiança</span>
             </h2>
             <p className="text-gray-600 mt-4">Depoimentos reais de quem vive o impacto de um planejamento feito com propósito.</p>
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

      {/* FAQ Section */}
      <section className="py-20 bg-[#F8FAFC]">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-12 gap-12">
            <motion.div {...fadeInLeft} className="md:col-span-4">
               <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-gray-900 mb-4">
                 <Star className="w-4 h-4 fill-black text-black" /> Dúvidas
               </div>
               <h2 className="text-3xl font-bold text-slate-900 mb-4">
                 Perguntas <span className="text-primary">Frequentes</span>
               </h2>
               <p className="text-gray-600 mb-8">
                 Tire suas dúvidas sobre como funciona a consultoria e o acompanhamento personalizado.
               </p>
            </motion.div>

            <motion.div {...fadeInRight} className="md:col-span-8">
              <Accordion type="single" collapsible className="w-full space-y-4">
                <AccordionItem value="item-1" className="bg-white px-6 rounded-xl border-none shadow-sm">
                  <AccordionTrigger className="hover:no-underline font-bold text-gray-800 py-6 text-left">Qual é o perfil ideal para contar com sua consultoria?</AccordionTrigger>
                  <AccordionContent className="text-gray-500 pb-6 leading-relaxed">
                    Minha atuação é direcionada a pessoas e famílias que valorizam planejamento financeiro estratégico, proteção patrimonial e construção de legado.
                    Atendo especialmente empresários, investidores e profissionais liberais com objetivos de longo prazo.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2" className="bg-white px-6 rounded-xl border-none shadow-sm">
                  <AccordionTrigger className="hover:no-underline font-bold text-gray-800 py-6 text-left">Existe um valor mínimo de patrimônio para ser atendido?</AccordionTrigger>
                  <AccordionContent className="text-gray-500 pb-6 leading-relaxed">
                    Trabalho com clientes que possuem patrimônio a partir de R$ 300 mil em investimentos ou capacidade de aporte mensal significativo.
                    Isso garante que possamos implementar estratégias diversificadas e personalizadas com real impacto no seu futuro financeiro.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-3" className="bg-white px-6 rounded-xl border-none shadow-sm">
                  <AccordionTrigger className="hover:no-underline font-bold text-gray-800 py-6 text-left">Como funciona o processo de atendimento?</AccordionTrigger>
                  <AccordionContent className="text-gray-500 pb-6 leading-relaxed">
                    O processo começa com uma reunião estratégica gratuita de 30 minutos para entender sua situação atual e objetivos.
                    Em seguida, faço um diagnóstico patrimonial completo e apresento uma proposta personalizada. Após a contratação, você terá acompanhamento contínuo com reuniões periódicas e acesso direto via WhatsApp.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-4" className="bg-white px-6 rounded-xl border-none shadow-sm">
                  <AccordionTrigger className="hover:no-underline font-bold text-gray-800 py-6 text-left">Quanto custa sua consultoria?</AccordionTrigger>
                  <AccordionContent className="text-gray-500 pb-6 leading-relaxed">
                    O investimento varia de acordo com o tipo de planejamento e o grau de complexidade de cada caso.
                    Tudo começa com uma conversa estratégica gratuita. A partir dela, apresento uma proposta personalizada e transparente, sem surpresas.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-5" className="bg-white px-6 rounded-xl border-none shadow-sm">
                  <AccordionTrigger className="hover:no-underline font-bold text-gray-800 py-6 text-left">Você atende clientes de outros estados ou países?</AccordionTrigger>
                  <AccordionContent className="text-gray-500 pb-6 leading-relaxed">
                    Sim. Atendo clientes em todo o Brasil e também brasileiros com vida financeira internacional.
                    A estrutura é 100% online, mantendo o mesmo nível de proximidade, confidencialidade e excelência.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-6" className="bg-white px-6 rounded-xl border-none shadow-sm">
                  <AccordionTrigger className="hover:no-underline font-bold text-gray-800 py-6 text-left">Qual a diferença entre seu trabalho e o de um banco ou corretora?</AccordionTrigger>
                  <AccordionContent className="text-gray-500 pb-6 leading-relaxed">
                    Atuo de forma independente, sem conflitos de interesse ou metas de venda.
                    Cada orientação é feita com foco exclusivo no seu perfil, seus objetivos e sua realidade — com total transparência e ética.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-7" className="bg-white px-6 rounded-xl border-none shadow-sm">
                  <AccordionTrigger className="hover:no-underline font-bold text-gray-800 py-6 text-left">Quanto tempo leva para ver resultados?</AccordionTrigger>
                  <AccordionContent className="text-gray-500 pb-6 leading-relaxed">
                    Os primeiros resultados de organização e clareza financeira são percebidos já nas primeiras semanas.
                    Resultados de crescimento patrimonial significativo geralmente aparecem em 6 a 12 meses, dependendo dos objetivos e estratégias implementadas. Meu foco é sempre no longo prazo, construindo patrimônio sólido e sustentável.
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
                   Chegou a hora de transformar seu patrimônio em estratégia.
                 </h2>
                 <p className="text-gray-300 max-w-md leading-relaxed">
                   Vamos conversar sobre seus objetivos, seus desafios e o que podemos construir juntos com inteligência financeira, proteção e visão de longo prazo.
                 </p>
                 <Button 
                   data-testid="button-cta-agendar"
                   onClick={() => setIsSchedulingModalOpen(true)}
                   className="bg-white text-[#0A2A28] hover:bg-gray-100 rounded-full px-8 py-6 h-auto w-fit mt-4 text-base font-medium"
                 >
                   Agendar conversa estratégica <ArrowRight className="ml-2 w-4 h-4" />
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
                  Consultoria financeira personalizada para quem exige mais do que o básico.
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
                 <li><a href="#about" className="hover:text-primary transition-colors">Sobre</a></li>
                 <li><a href="#services" className="hover:text-primary transition-colors">Serviços</a></li>
                 <li><Link href="/materiais" data-testid="link-footer-materiais" className="hover:text-primary transition-colors">Materiais Gratuitos</Link></li>
                 <li><button data-testid="button-footer-agendar" onClick={() => setIsSchedulingModalOpen(true)} className="hover:text-primary transition-colors">Agendar Reunião</button></li>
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
            <p>© 2025 Leonardo Sousa. Todos os direitos reservados.</p>
            <p>Desenvolvido por Leonardo Sousa</p>
          </div>
        </div>
      </footer>

      <SchedulingModal open={isSchedulingModalOpen} onOpenChange={setIsSchedulingModalOpen} />
      <WhatsAppButton />
    </div>
  );
}
