import { Link } from "wouter";
import { motion } from "framer-motion";
import { 
  ArrowRight, 
  Check,
  CheckCircle2,
  Menu, 
  Search, 
  Star,
  User,
  Monitor,
  Calendar
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

import leoDubaiImage from "@assets/foto-leo-dubai_1764953529943.jpeg";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

export default function About() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-[#0A2A28]/95 backdrop-blur-md border-b border-white/10 text-white py-4">
        <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
          <Link href="/">
            <div className="font-bold text-2xl tracking-tighter font-sans italic cursor-pointer">Leonardo Sousa</div>
          </Link>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
            <Link href="/"><a className="hover:text-primary transition-colors">Início</a></Link>
            <Link href="/about"><a className="text-white hover:text-primary transition-colors">Sobre</a></Link>
            <a href="/#services" className="hover:text-primary transition-colors">Serviços</a>
            <a href="/#materials" className="hover:text-primary transition-colors">Materiais Gratuitos</a>
            <a href="/#contact" className="hover:text-primary transition-colors">Agendar Reunião</a>
          </div>

          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 rounded-full">
              <Search className="w-5 h-5" />
            </Button>
            <Button className="hidden md:flex bg-primary hover:bg-primary/90 text-white rounded-full px-6">
              Contato
            </Button>
            <Button 
              variant="ghost" 
              size="icon" 
              className="md:hidden text-white"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <Menu className="w-6 h-6" />
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-[#0A2A28] text-white py-20 md:py-32 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent opacity-50 pointer-events-none"></div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div variants={fadeIn} initial="initial" animate="animate" className="space-y-6 max-w-3xl mx-auto">
            <p className="text-primary text-sm font-medium">
              ✦ Protejo o que grandes famílias construíram com esforço: patrimônio, legado e tranquilidade financeira.
            </p>
            <h1 className="text-4xl md:text-5xl font-bold">
              Sobre <span className="text-primary">Leonardo Sousa</span>
            </h1>
            <p className="text-gray-300 text-lg">
              Mais de 5 anos ajudando investidores a construir e proteger patrimônio através de estratégias inteligentes e personalizadas
            </p>
          </motion.div>
        </div>
      </section>

      {/* Minha Jornada Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <div className="space-y-8">
              <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-gray-900">
                <Star className="w-4 h-4 fill-black text-black" /> Minha Jornada
              </div>
              
              <h2 className="text-3xl font-bold text-slate-900">
                Confiança se constrói com tempo, propósito e entrega.
              </h2>

              <div className="space-y-6 text-gray-600 leading-relaxed">
                <p>
                  Minha história no mercado financeiro nunca foi sobre vender produtos. Sempre foi sobre pessoas. Famílias que buscam mais do que rentabilidade: querem segurança, tranquilidade e um legado que faça sentido.
                </p>

                <p>
                  Comecei com um objetivo simples: democratizar o acesso à inteligência financeira, com um atendimento mais humano, educativo e alinhado ao perfil de cada cliente. Com o tempo, esse propósito amadureceu — e se fortaleceu a cada vida impactada, a cada patrimônio protegido com estratégia e sensibilidade.
                </p>

                <p>
                  Em maio de 2025, esse compromisso ganhou palco internacional. Subir ao palco em Dubai para receber um dos maiores reconhecimentos da Prudential foi um marco na minha trajetória. Mais que um prêmio, foi a validação de uma filosofia de trabalho baseada em consistência, excelência e cuidado genuíno com o que realmente importa: as pessoas.
                </p>

                <p>
                  Fui reconhecido entre os Top 25 da Prudential, resultado de anos dedicados a entregar um planejamento patrimonial sólido, com foco em proteção, sucessão e objetivos de longo prazo.
                </p>

                <p>
                  Essa jornada não é sobre conquistas individuais. É sobre o impacto real que conseguimos gerar quando unimos visão de futuro, ética e inteligência financeira a serviço de quem confia em nós.
                </p>

                <div className="pt-4">
                  <p className="font-bold text-slate-900">Sigo com humildade, foco e a missão clara:</p>
                  <p className="text-gray-600">
                    elevar o padrão da assessoria de investimentos no Brasil — com estratégia, clareza e um compromisso inegociável com o legado dos meus clientes.
                  </p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="sticky top-32">
                <div className="relative">
                  <div className="absolute -top-4 -right-4 w-3 h-3 rounded-full bg-primary"></div>
                  <div className="absolute bottom-1/3 -right-4 w-3 h-3 rounded-full bg-primary"></div>
                  <div className="rounded-3xl overflow-hidden shadow-xl">
                    <img 
                      src={leoDubaiImage}
                      alt="Leonardo Sousa - Premiação Dubai" 
                      className="w-full h-auto object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Formação & Certificações Section */}
      <section className="py-20 md:py-32 bg-gray-50/50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-3xl p-10 md:p-16 shadow-sm border border-gray-100">
              <div className="text-center mb-12">
                <div className="flex items-center justify-center gap-2 text-sm font-bold uppercase tracking-wider text-gray-900 mb-4">
                  <Star className="w-4 h-4 fill-black text-black" /> Qualificações
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
                  Formação & Certificações
                </h2>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="bg-gray-50 border border-gray-100 rounded-2xl p-6 flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                    <Check className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-slate-900 font-medium">CEA - Especialista em Investimentos (Anbima)</span>
                </div>

                <div className="bg-gray-50 border border-gray-100 rounded-2xl p-6 flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                    <Check className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-slate-900 font-medium">Certificação ANCORD</span>
                </div>

                <div className="bg-gray-50 border border-gray-100 rounded-2xl p-6 flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                    <Check className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-slate-900 font-medium">Pós-graduação em Finanças, Investimentos e Banking pela PUC-RS</span>
                </div>

                <div className="bg-gray-50 border border-gray-100 rounded-2xl p-6 flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                    <Check className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-slate-900 font-medium">Especialização em Planejamento Financeiro</span>
                </div>
              </div>

              <div className="bg-[#EAFBF4] border border-primary/20 rounded-2xl p-6 text-center">
                <p className="text-gray-700">
                  Atualização constante através de cursos, seminários e participação em eventos do mercado financeiro
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Meus Valores Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-2 text-sm font-bold uppercase tracking-wider text-gray-900 mb-4">
              <Star className="w-4 h-4 fill-black text-black" /> Princípios
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Meus Valores
            </h2>
            <p className="text-gray-600 max-w-xl mx-auto">
              Princípios que guiam meu trabalho e garantem o melhor atendimento aos meus clientes
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="bg-gray-50 border border-gray-100 rounded-2xl p-8 hover:bg-white hover:shadow-lg transition-all duration-300">
              <h3 className="text-xl font-bold text-slate-900 mb-3">Transparência</h3>
              <p className="text-gray-600">Comunicação clara sobre riscos, custos e estratégias</p>
            </div>

            <div className="bg-gray-50 border border-gray-100 rounded-2xl p-8 hover:bg-white hover:shadow-lg transition-all duration-300">
              <h3 className="text-xl font-bold text-slate-900 mb-3">Personalização</h3>
              <p className="text-gray-600">Cada cliente recebe uma estratégia única para seus objetivos</p>
            </div>

            <div className="bg-gray-50 border border-gray-100 rounded-2xl p-8 hover:bg-white hover:shadow-lg transition-all duration-300">
              <h3 className="text-xl font-bold text-slate-900 mb-3">Educação</h3>
              <p className="text-gray-600">Capacito meus clientes para tomarem decisões informadas</p>
            </div>

            <div className="bg-gray-50 border border-gray-100 rounded-2xl p-8 hover:bg-white hover:shadow-lg transition-all duration-300">
              <h3 className="text-xl font-bold text-slate-900 mb-3">Ética</h3>
              <p className="text-gray-600">Seus interesses sempre em primeiro lugar</p>
            </div>
          </div>
        </div>
      </section>

      {/* Minha Abordagem Section */}
      <section className="py-20 md:py-32 bg-gray-50/50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-2 text-sm font-bold uppercase tracking-wider text-gray-900 mb-4">
              <Star className="w-4 h-4 fill-black text-black" /> Metodologia
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Minha Abordagem
            </h2>
            <p className="text-gray-600 max-w-xl mx-auto">
              Como trabalho para garantir que você alcance seus objetivos financeiros
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <div className="bg-white border border-gray-100 rounded-2xl p-8 text-center shadow-sm hover:shadow-lg transition-all duration-300">
              <div className="w-16 h-16 rounded-full bg-[#EAFBF4] flex items-center justify-center mx-auto mb-6">
                <User className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-primary mb-4">Conhecimento Profundo</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Antes de qualquer estratégia, eu escuto. Entendo seus objetivos, perfil e contexto para criar um plano verdadeiramente personalizado.
              </p>
            </div>

            <div className="bg-white border border-gray-100 rounded-2xl p-8 text-center shadow-sm hover:shadow-lg transition-all duration-300">
              <div className="w-16 h-16 rounded-full bg-[#EAFBF4] flex items-center justify-center mx-auto mb-6">
                <Monitor className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-primary mb-4">Educação Contínua</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Cada decisão de investimento é explicada de forma simples e direta. Você entende o que está fazendo — e por quê.
              </p>
            </div>

            <div className="bg-white border border-gray-100 rounded-2xl p-8 text-center shadow-sm hover:shadow-lg transition-all duration-300">
              <div className="w-16 h-16 rounded-full bg-[#EAFBF4] flex items-center justify-center mx-auto mb-6">
                <Calendar className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-primary mb-4">Acompanhamento Ativo</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Seus investimentos são acompanhados de perto. Quando o mercado ou sua vida muda, a estratégia acompanha.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto">
            <div className="flex items-center justify-center gap-2 text-sm font-bold uppercase tracking-wider text-gray-900 mb-4">
              <Star className="w-4 h-4 fill-black text-black" /> Próximos Passos
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
              Vamos construir seu <span className="text-primary">futuro financeiro</span> juntos?
            </h2>
            <p className="text-gray-600 mb-10">
              Agende uma conversa gratuita e descubra como posso ajudar você a alcançar seus objetivos com segurança, estratégia e visão de longo prazo.
            </p>
            <Button className="bg-primary hover:bg-primary/90 text-white rounded-full px-10 py-6 h-auto text-lg font-medium">
              Agendar Reunião Gratuita
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0A2A28] pt-20 pb-10">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-10 mb-16">
             <div className="col-span-2 lg:col-span-2 space-y-6">
                <div className="font-bold text-2xl tracking-tighter font-sans italic text-white">Leonardo Sousa</div>
                <p className="text-gray-400 text-sm max-w-xs leading-relaxed">
                  Consultoria financeira personalizada para quem exige mais do que o básico.
                </p>
                <div className="flex gap-4 pt-2">
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary hover:text-white transition-colors cursor-pointer text-white">
                    <span className="sr-only">Facebook</span>
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"></path></svg>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary hover:text-white transition-colors cursor-pointer text-white">
                    <span className="sr-only">Instagram</span>
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"></path><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line></svg>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary hover:text-white transition-colors cursor-pointer text-white">
                    <span className="sr-only">LinkedIn</span>
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z"></path><rect width="4" height="12" x="2" y="9"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                  </div>
                </div>
             </div>

             <div>
               <h4 className="font-bold mb-6 text-sm uppercase tracking-wider text-white">Navegação</h4>
               <ul className="space-y-4 text-sm text-gray-400">
                 <li><Link href="/"><a className="hover:text-primary transition-colors">Início</a></Link></li>
                 <li><Link href="/about"><a className="hover:text-primary transition-colors">Sobre</a></Link></li>
                 <li><a href="/#services" className="hover:text-primary transition-colors">Serviços</a></li>
                 <li><a href="/#materials" className="hover:text-primary transition-colors">Materiais Gratuitos</a></li>
                 <li><a href="/#contact" className="hover:text-primary transition-colors">Agendar Reunião</a></li>
               </ul>
             </div>

             <div>
               <h4 className="font-bold mb-6 text-sm uppercase tracking-wider text-white">Legal</h4>
               <ul className="space-y-4 text-sm text-gray-400">
                 <li><a href="#" className="hover:text-primary transition-colors">Política de Privacidade</a></li>
                 <li><a href="#" className="hover:text-primary transition-colors">Termos de Uso</a></li>
               </ul>
             </div>
          </div>

          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
            <p>© 2025 Leonardo Sousa. Todos os direitos reservados.</p>
            <p>Desenvolvido por Replit Agent</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
