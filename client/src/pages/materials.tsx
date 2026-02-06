import { useState, useEffect } from "react";
import { useMutation } from "@tanstack/react-query";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowLeft, ArrowRight, CheckCircle2, Download, Loader2, 
  ClipboardCheck, Shield, ShieldCheck, AlertTriangle, UserCheck, 
  Globe, BookOpen, Calculator, FileText, Search, Lock, X
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { loadRecaptcha, getRecaptchaToken, RECAPTCHA_SITE_KEY } from "@/lib/analytics";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  initial: {},
  animate: { transition: { staggerChildren: 0.1 } }
};

type Category = "todos" | "liquidez" | "protecao" | "investimentos" | "aposentadoria" | "sucessao" | "consultoria";

interface Material {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
  format: string;
  pages: string;
  color: string;
  category: Category[];
  fileName: string;
  badge?: "novo" | "mais_baixado";
  order: number;
}

const materials: Material[] = [
  {
    id: "checklist-5-areas",
    title: "Checklist das 5 Áreas da Vida Financeira",
    description: "Autodiagnóstico rápido para avaliar sua situação em liquidez, proteção, investimentos, aposentadoria e sucessão.",
    icon: ClipboardCheck,
    format: "PDF",
    pages: "10 páginas",
    color: "#10B981",
    category: ["liquidez", "protecao", "investimentos", "aposentadoria", "sucessao"],
    fileName: "checklist_5_areas_vida_financeira_1770406178506.pdf",
    badge: "mais_baixado",
    order: 1
  },
  {
    id: "guia-reserva",
    title: "Guia da Reserva de Emergência",
    description: "Passo a passo para construir e manter uma reserva de emergência que realmente funciona.",
    icon: Shield,
    format: "PDF",
    pages: "10 páginas",
    color: "#10B981",
    category: ["liquidez"],
    fileName: "guia_reserva_emergencia_1770406178506.pdf",
    order: 2
  },
  {
    id: "checklist-protecao",
    title: "Checklist de Proteção Patrimonial",
    description: "Lista completa de seguros e coberturas que todo investidor deveria ter — e como avaliar se você está protegido.",
    icon: ShieldCheck,
    format: "PDF",
    pages: "10 páginas",
    color: "#3B82F6",
    category: ["protecao"],
    fileName: "checklist_protecao_patrimonial_1770406178506.pdf",
    order: 3
  },
  {
    id: "7-erros-patrimonio",
    title: "7 Erros que Destroem o Patrimônio de Alta Renda",
    description: "Os erros mais comuns que empresários e profissionais de alta renda cometem — e como evitá-los.",
    icon: AlertTriangle,
    format: "PDF",
    pages: "10 páginas",
    color: "#F59E0B",
    category: ["investimentos"],
    fileName: "7_erros_patrimonio_alta_renda_1770406178506.pdf",
    order: 4
  },
  {
    id: "perfil-investidor",
    title: "Descubra Seu Perfil de Investidor",
    description: "Entenda seu perfil de risco, veja qual alocação faz sentido para você e descubra se sua carteira está alinhada.",
    icon: UserCheck,
    format: "PDF",
    pages: "10 páginas",
    color: "#F59E0B",
    category: ["investimentos"],
    fileName: "descubra_seu_perfil_investidor_1770406178505.pdf",
    badge: "novo",
    order: 5
  },
  {
    id: "diversificacao-internacional",
    title: "Guia de Diversificação Internacional",
    description: "Por que, como e quanto investir fora do Brasil — um guia prático para proteger e acelerar a construção do patrimônio.",
    icon: Globe,
    format: "PDF",
    pages: "10 páginas",
    color: "#F59E0B",
    category: ["investimentos"],
    fileName: "guia_diversificacao_internacional_1770406178505.pdf",
    badge: "novo",
    order: 6
  },
  {
    id: "pgbl-vgbl",
    title: "PGBL vs. VGBL: Qual Escolher?",
    description: "Entenda as diferenças e saiba qual é a melhor opção para o seu perfil tributário e seus objetivos de aposentadoria.",
    icon: BookOpen,
    format: "PDF",
    pages: "10 páginas",
    color: "#8B5CF6",
    category: ["aposentadoria"],
    fileName: "pgbl_vs_vgbl_qual_escolher_1770406178506.pdf",
    order: 7
  },
  {
    id: "quanto-aposentar",
    title: "Quanto Você Precisa para se Aposentar?",
    description: "A fórmula, as contas e a planilha prática para calcular seu número e montar um plano real de aposentadoria.",
    icon: Calculator,
    format: "PDF",
    pages: "10 páginas",
    color: "#8B5CF6",
    category: ["aposentadoria"],
    fileName: "quanto_precisa_aposentar_1770406178505.pdf",
    badge: "novo",
    order: 8
  },
  {
    id: "planejamento-sucessorio",
    title: "Planejamento Sucessório: Por Onde Começar?",
    description: "O guia essencial para proteger sua família e garantir que seu patrimônio chegue a quem importa — com o menor custo possível.",
    icon: FileText,
    format: "PDF",
    pages: "10 páginas",
    color: "#14B8A6",
    category: ["sucessao"],
    fileName: "planejamento_sucessorio_por_onde_comecar_1770406178493.pdf",
    badge: "novo",
    order: 9
  },
  {
    id: "escolher-consultor",
    title: "Como Escolher um Consultor Financeiro",
    description: "Os 7 critérios que separam um bom profissional de alguém que pode custar caro ao seu patrimônio.",
    icon: Search,
    format: "PDF",
    pages: "10 páginas",
    color: "#EF4444",
    category: ["consultoria"],
    fileName: "como_escolher_consultor_financeiro_1770406178505.pdf",
    order: 10
  }
];

const categories: { id: Category; label: string; color?: string }[] = [
  { id: "todos", label: "Todos" },
  { id: "liquidez", label: "Liquidez", color: "#10B981" },
  { id: "protecao", label: "Proteção", color: "#3B82F6" },
  { id: "investimentos", label: "Investimentos", color: "#F59E0B" },
  { id: "aposentadoria", label: "Aposentadoria", color: "#8B5CF6" },
  { id: "sucessao", label: "Sucessão", color: "#14B8A6" },
  { id: "consultoria", label: "Consultoria", color: "#EF4444" }
];

export default function Materials() {
  const [selectedMaterial, setSelectedMaterial] = useState<Material | null>(null);
  const [formData, setFormData] = useState({ name: "", email: "", whatsapp: "" });
  const [downloadedMaterials, setDownloadedMaterials] = useState<Set<string>>(new Set());
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<Category>("todos");

  useEffect(() => {
    if (RECAPTCHA_SITE_KEY) {
      loadRecaptcha();
    }
    const saved = localStorage.getItem("downloaded_materials");
    if (saved) {
      setDownloadedMaterials(new Set(JSON.parse(saved)));
    }
    const savedEmail = localStorage.getItem("material_user_email");
    if (savedEmail) {
      setUserEmail(savedEmail);
    }
  }, []);

  const filteredMaterials = materials
    .filter(m => activeFilter === "todos" || m.category.includes(activeFilter))
    .sort((a, b) => a.order - b.order);

  const triggerDownload = (material: Material) => {
    const link = document.createElement('a');
    link.href = `/attached_assets/${material.fileName}`;
    link.download = material.fileName;
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const mutation = useMutation({
    mutationFn: async (data: { name: string; email: string; whatsapp?: string; materialId: string; materialTitle: string; materialDescription: string; materialFormat: string; materialPages: string; materialFileName: string }) => {
      let recaptchaToken: string | null = null;
      if (RECAPTCHA_SITE_KEY) {
        recaptchaToken = await getRecaptchaToken('materials_form');
      }
      const response = await fetch("/api/leads/materials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          name: data.name, 
          email: data.email,
          phone: data.whatsapp,
          materialId: data.materialId,
          materialTitle: data.materialTitle,
          materialDescription: data.materialDescription,
          materialFormat: data.materialFormat,
          materialPages: data.materialPages,
          materialFileName: data.materialFileName,
          recaptchaToken 
        }),
      });
      if (!response.ok) throw new Error("Erro ao enviar");
      return response.json();
    },
    onSuccess: (_, variables) => {
      const newDownloaded = new Set(downloadedMaterials);
      newDownloaded.add(variables.materialId);
      setDownloadedMaterials(newDownloaded);
      localStorage.setItem("downloaded_materials", JSON.stringify(Array.from(newDownloaded)));
      localStorage.setItem("material_user_email", variables.email);
      setUserEmail(variables.email);
      setFormData({ name: "", email: "", whatsapp: "" });
      const material = materials.find(m => m.id === variables.materialId);
      if (material) {
        triggerDownload(material);
      }
      import('@/lib/analytics').then(({ trackLead }) => {
        trackLead('Material Gratuito - ' + variables.materialTitle);
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMaterial) return;
    mutation.mutate({ 
      ...formData, 
      materialId: selectedMaterial.id,
      materialTitle: selectedMaterial.title,
      materialDescription: selectedMaterial.description,
      materialFormat: selectedMaterial.format,
      materialPages: selectedMaterial.pages,
      materialFileName: selectedMaterial.fileName
    });
  };

  const handleMaterialClick = (material: Material) => {
    if (userEmail) {
      triggerDownload(material);
      const newDownloaded = new Set(downloadedMaterials);
      newDownloaded.add(material.id);
      setDownloadedMaterials(newDownloaded);
      localStorage.setItem("downloaded_materials", JSON.stringify(Array.from(newDownloaded)));
      import('@/lib/analytics').then(({ trackLead }) => {
        trackLead('Material Gratuito (Retorno) - ' + material.title);
      });
      return;
    }
    setSelectedMaterial(material);
  };

  const closeModal = () => {
    setSelectedMaterial(null);
    mutation.reset();
  };

  return (
    <div className="min-h-screen bg-[#1B2B23]">
      <nav className="bg-[#1B2B23] text-white py-4 border-b border-white/10 sticky top-0 z-50">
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
        <motion.div {...fadeIn} className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 bg-primary/20 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Download className="w-4 h-4" /> Biblioteca de Materiais
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-4">
            Materiais Gratuitos para{" "}
            <span className="text-primary italic">Investidores</span>
          </h1>
          <p className="text-gray-300 text-lg leading-relaxed">
            10 guias práticos desenvolvidos para quem leva patrimônio a sério.
            <br />Baixe gratuitamente e comece a aplicar hoje.
          </p>
        </motion.div>

        <motion.div {...fadeIn} className="flex flex-wrap justify-center gap-2 mb-12 max-w-4xl mx-auto">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveFilter(cat.id)}
              data-testid={`filter-${cat.id}`}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                activeFilter === cat.id
                  ? "bg-primary text-white"
                  : "bg-transparent border border-[#2D3D35] text-gray-400 hover:border-primary hover:text-white"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </motion.div>

        <motion.div 
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto"
        >
          <AnimatePresence mode="popLayout">
            {filteredMaterials.map((material) => {
              const Icon = material.icon;
              const isDownloaded = downloadedMaterials.has(material.id);
              
              return (
                <motion.div 
                  key={material.id} 
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card 
                    className="bg-[#1F2F27] border-[#2D3D35] hover:border-primary/50 transition-all duration-300 cursor-pointer h-full hover:shadow-lg hover:shadow-primary/5"
                    onClick={() => handleMaterialClick(material)}
                    data-testid={`card-material-${material.id}`}
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4 mb-4">
                        <div 
                          className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                          style={{ backgroundColor: `${material.color}15` }}
                        >
                          <Icon className="w-6 h-6" style={{ color: material.color }} />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1 flex-wrap">
                            <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-[#2D3D35] text-gray-400">
                              {material.format}
                            </span>
                            <span className="text-xs text-gray-500">{material.pages}</span>
                          </div>
                          <div className="flex items-center gap-2 flex-wrap">
                            {material.badge === "mais_baixado" && (
                              <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-[#F59E0B] text-[#1B2B23]">
                                MAIS BAIXADO
                              </span>
                            )}
                            {material.badge === "novo" && (
                              <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-primary text-white">
                                NOVO
                              </span>
                            )}
                            {isDownloaded && (
                              <span className="text-xs font-medium text-primary flex items-center gap-1">
                                <CheckCircle2 className="w-3 h-3" /> Baixado
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                      <h3 className="text-lg font-bold text-white mb-2 leading-tight">
                        {material.title}
                      </h3>
                      <p className="text-gray-400 text-sm leading-relaxed line-clamp-2">
                        {material.description}
                      </p>
                      <Button 
                        className="w-full mt-4 bg-primary hover:bg-primary/90 text-white border-0 rounded-lg"
                        data-testid={`button-download-${material.id}`}
                      >
                        <Download className="w-4 h-4 mr-2" />
                        Baixar gratuitamente
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        <motion.div 
          {...fadeIn} 
          className="mt-20 max-w-4xl mx-auto bg-[#1F2F27] border border-[#2D3D35] rounded-2xl p-8 md:p-12 text-center"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Quer um diagnóstico personalizado?
          </h2>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            Os materiais são o primeiro passo. O Diagnóstico V.I.D.A. analisa suas 5 áreas e monta um plano sob medida para o seu momento.
          </p>
          <Link href="/diagnostico">
            <Button 
              data-testid="button-cta-diagnostico"
              className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 h-12 text-base font-medium"
            >
              Fazer meu Diagnóstico Gratuito <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </motion.div>
      </div>

      <Dialog open={!!selectedMaterial} onOpenChange={() => closeModal()}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <Download className="w-5 h-5 text-primary" />
              {mutation.isSuccess ? "Material Enviado!" : "Material gratuito"}
            </DialogTitle>
          </DialogHeader>
          
          {mutation.isSuccess ? (
            <div className="py-6 text-center space-y-4">
              <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8 text-primary" />
              </div>
              <p className="text-gray-600">
                O material <strong>{selectedMaterial?.title}</strong> foi enviado para o seu e-mail.
              </p>
              <Button 
                onClick={closeModal}
                className="mt-4 bg-primary hover:bg-primary/90"
              >
                Fechar
              </Button>
            </div>
          ) : (
            <>
              {selectedMaterial && (
                <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg mb-4">
                  <div 
                    className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: `${selectedMaterial.color}20` }}
                  >
                    <selectedMaterial.icon className="w-5 h-5" style={{ color: selectedMaterial.color }} />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900 text-sm">{selectedMaterial.title}</h4>
                    <p className="text-xs text-gray-500">{selectedMaterial.format} · {selectedMaterial.pages}</p>
                  </div>
                </div>
              )}
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Nome *</Label>
                  <Input
                    id="name"
                    data-testid="input-modal-name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    placeholder="Seu nome"
                    className="h-11"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">E-mail *</Label>
                  <Input
                    id="email"
                    type="email"
                    data-testid="input-modal-email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    placeholder="seu@email.com"
                    className="h-11"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="whatsapp">WhatsApp (opcional)</Label>
                  <Input
                    id="whatsapp"
                    type="tel"
                    data-testid="input-modal-whatsapp"
                    value={formData.whatsapp}
                    onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                    placeholder="(11) 99999-9999"
                    className="h-11"
                  />
                </div>
                <Button
                  type="submit"
                  data-testid="button-submit-modal"
                  className="w-full bg-primary hover:bg-primary/90 text-white h-11"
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
                      Baixar agora
                    </>
                  )}
                </Button>
                {mutation.isError && (
                  <p className="text-red-500 text-sm text-center">
                    Ocorreu um erro. Por favor, tente novamente.
                  </p>
                )}
                <p className="text-xs text-gray-500 text-center flex items-center justify-center gap-1">
                  <Lock className="w-3 h-3" /> Seus dados estão seguros. Não enviamos spam.
                </p>
              </form>
            </>
          )}
        </DialogContent>
      </Dialog>

      <WhatsAppButton />
    </div>
  );
}
