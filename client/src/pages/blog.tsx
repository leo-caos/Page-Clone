import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { 
  ArrowLeft, 
  ArrowRight,
  BookOpen,
  Calendar,
  Clock,
  Search,
  Tag
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { WhatsAppButton } from "@/components/whatsapp-button";

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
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

const articles = [
  {
    id: "7-erros-destroem-patrimonio",
    title: "7 Erros que Destroem o Patrimônio de Alta Renda",
    excerpt: "Descubra os erros mais comuns que empresários e profissionais cometem ao gerenciar suas finanças e como evitá-los.",
    category: "Planejamento Financeiro",
    date: "15 Jan 2025",
    readTime: "8 min",
    featured: true
  },
  {
    id: "planejamento-sucessorio-guia",
    title: "Planejamento Sucessório: O Guia Completo para Proteger Seu Legado",
    excerpt: "Entenda como estruturar a sucessão do seu patrimônio de forma eficiente e protegida.",
    category: "Sucessão",
    date: "10 Jan 2025",
    readTime: "12 min",
    featured: true
  },
  {
    id: "independencia-financeira-passos",
    title: "Os 5 Passos para a Independência Financeira",
    excerpt: "Um roteiro prático para conquistar sua liberdade financeira e viver de renda passiva.",
    category: "Investimentos",
    date: "5 Jan 2025",
    readTime: "10 min",
    featured: false
  },
  {
    id: "holding-familiar-quando-criar",
    title: "Holding Familiar: Quando e Por Que Criar Uma?",
    excerpt: "Descubra se uma holding familiar é a estratégia certa para proteger seu patrimônio.",
    category: "Proteção Patrimonial",
    date: "28 Dez 2024",
    readTime: "9 min",
    featured: false
  },
  {
    id: "investimentos-renda-fixa-2025",
    title: "Renda Fixa em 2025: Onde Investir com Segurança",
    excerpt: "Análise das melhores opções de renda fixa para o cenário econômico atual.",
    category: "Investimentos",
    date: "20 Dez 2024",
    readTime: "7 min",
    featured: false
  },
  {
    id: "previdencia-privada-vale-pena",
    title: "Previdência Privada: Vale a Pena em 2025?",
    excerpt: "Uma análise completa sobre quando a previdência privada faz sentido no seu planejamento.",
    category: "Aposentadoria",
    date: "15 Dez 2024",
    readTime: "11 min",
    featured: false
  },
  {
    id: "diversificacao-carteira-erros",
    title: "Os Maiores Erros na Diversificação de Carteira",
    excerpt: "Aprenda a diversificar corretamente e evite os erros que a maioria dos investidores comete.",
    category: "Investimentos",
    date: "10 Dez 2024",
    readTime: "8 min",
    featured: false
  },
  {
    id: "planejamento-tributario-empresarios",
    title: "Planejamento Tributário para Empresários: Economize Legalmente",
    excerpt: "Estratégias legais para reduzir sua carga tributária e aumentar seu patrimônio líquido.",
    category: "Tributação",
    date: "5 Dez 2024",
    readTime: "10 min",
    featured: false
  },
  {
    id: "educacao-financeira-filhos",
    title: "Como Ensinar Educação Financeira aos Filhos",
    excerpt: "Prepare a próxima geração para administrar e multiplicar o patrimônio da família.",
    category: "Educação Financeira",
    date: "1 Dez 2024",
    readTime: "7 min",
    featured: false
  },
  {
    id: "reserva-emergencia-quanto",
    title: "Reserva de Emergência: Quanto Você Realmente Precisa?",
    excerpt: "Descubra o valor ideal da sua reserva de emergência baseado no seu perfil e estilo de vida.",
    category: "Planejamento Financeiro",
    date: "25 Nov 2024",
    readTime: "6 min",
    featured: false
  },
  {
    id: "aposentadoria-antecipada-fire",
    title: "Aposentadoria Antecipada (FIRE): É Possível no Brasil?",
    excerpt: "Entenda o movimento FIRE e como adaptá-lo à realidade brasileira.",
    category: "Aposentadoria",
    date: "20 Nov 2024",
    readTime: "9 min",
    featured: false
  },
  {
    id: "investimentos-exterior-guia",
    title: "Investimentos no Exterior: Guia para Brasileiros",
    excerpt: "Como e por que diversificar seu patrimônio com investimentos internacionais.",
    category: "Investimentos",
    date: "15 Nov 2024",
    readTime: "13 min",
    featured: false
  }
];

const categories = [
  "Todos",
  "Investimentos",
  "Planejamento Financeiro",
  "Sucessão",
  "Proteção Patrimonial",
  "Tributação",
  "Aposentadoria",
  "Educação Financeira"
];

export default function Blog() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Todos");

  const filteredArticles = articles.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "Todos" || article.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const featuredArticles = articles.filter(a => a.featured);
  const regularArticles = filteredArticles.filter(a => !a.featured);

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-[#0A2A28] text-white py-4">
        <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
          <Link href="/">
            <div className="font-bold text-2xl tracking-tighter font-sans italic text-primary cursor-pointer">
              Leonardo Sousa
            </div>
          </Link>
          <Link href="/">
            <Button data-testid="button-voltar-blog" variant="ghost" className="text-white hover:bg-white/10">
              <ArrowLeft className="w-4 h-4 mr-2" /> Voltar ao site
            </Button>
          </Link>
        </div>
      </nav>

      <section className="py-16 md:py-24 bg-[#0A2A28]">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div {...fadeInUp} className="max-w-3xl mx-auto text-center">
            <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <BookOpen className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Blog & Insights
            </h1>
            <p className="text-gray-300 text-lg mb-8">
              Artigos estratégicos sobre finanças, investimentos e proteção patrimonial
            </p>
            <div className="relative max-w-md mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                data-testid="input-blog-search"
                type="text"
                placeholder="Buscar artigos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-12 h-14 bg-white text-gray-900 border-0"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {selectedCategory === "Todos" && searchTerm === "" && (
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <motion.div {...fadeInUp} className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900">Artigos em Destaque</h2>
            </motion.div>
            <div className="grid md:grid-cols-2 gap-8">
              {featuredArticles.map((article) => (
                <motion.div key={article.id} {...fadeInUp}>
                  <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-shadow overflow-hidden group cursor-pointer">
                    <div className="h-48 bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center">
                      <BookOpen className="w-16 h-16 text-white/30" />
                    </div>
                    <CardContent className="p-6">
                      <Badge variant="secondary" className="mb-3">{article.category}</Badge>
                      <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-primary transition-colors">
                        {article.title}
                      </h3>
                      <p className="text-gray-600 mb-4">{article.excerpt}</p>
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" /> {article.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" /> {article.readTime}
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-wrap gap-2 mb-8">
            {categories.map((category) => (
              <Button
                key={category}
                data-testid={`button-category-${category.toLowerCase().replace(/\s+/g, '-')}`}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className={selectedCategory === category ? "bg-primary hover:bg-primary/90" : ""}
              >
                {category}
              </Button>
            ))}
          </div>

          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {(selectedCategory === "Todos" && searchTerm === "" ? regularArticles : filteredArticles).map((article) => (
              <motion.div key={article.id} variants={fadeInUp}>
                <Card className="h-full border-0 shadow-md hover:shadow-lg transition-shadow cursor-pointer group">
                  <CardContent className="p-6">
                    <Badge variant="outline" className="mb-3 text-primary border-primary">
                      {article.category}
                    </Badge>
                    <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-primary transition-colors line-clamp-2">
                      {article.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">{article.excerpt}</p>
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" /> {article.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" /> {article.readTime}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          {filteredArticles.length === 0 && (
            <div className="text-center py-16">
              <p className="text-gray-500 text-lg">Nenhum artigo encontrado para sua busca.</p>
            </div>
          )}
        </div>
      </section>

      <section className="py-16 bg-primary">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div {...fadeInUp}>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Quer Receber Conteúdos Exclusivos?
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
              Baixe nosso guia gratuito sobre os 7 erros que destroem patrimônios e receba insights semanais.
            </p>
            <Link href="/materiais">
              <Button 
                data-testid="button-blog-materiais"
                size="lg"
                className="bg-white text-primary hover:bg-gray-100 text-lg px-8 py-6"
              >
                Baixar Materiais Gratuitos <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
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
    </div>
  );
}
