import { useState, useEffect } from "react";
import { useMutation } from "@tanstack/react-query";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle2, Download, Loader2, FileText, Shield, TrendingUp, Clock, BookOpen, Calculator, PiggyBank, X } from "lucide-react";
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

const materials = [
  {
    id: "erros-patrimonio",
    title: "7 Erros que Destroem o Patrimônio de Alta Renda",
    description: "Os erros mais comuns que empresários e profissionais de alta renda cometem — e como evitá-los.",
    icon: Shield,
    format: "PDF",
    pages: "15 páginas",
    color: "#EF4444"
  },
  {
    id: "guia-reserva",
    title: "Guia da Reserva de Emergência",
    description: "Passo a passo para construir e manter uma reserva de emergência que realmente funciona.",
    icon: PiggyBank,
    format: "PDF",
    pages: "12 páginas",
    color: "#3B82F6"
  },
  {
    id: "checklist-seguros",
    title: "Checklist de Proteção Patrimonial",
    description: "Lista completa de seguros e coberturas que todo investidor deveria ter.",
    icon: Shield,
    format: "PDF",
    pages: "8 páginas",
    color: "#10B981"
  },
  {
    id: "pgbl-vgbl",
    title: "PGBL vs. VGBL: Qual Escolher?",
    description: "Entenda as diferenças e saiba qual é a melhor opção para o seu perfil tributário.",
    icon: BookOpen,
    format: "PDF",
    pages: "10 páginas",
    color: "#8B5CF6"
  },
  {
    id: "diversificacao",
    title: "Guia de Diversificação Internacional",
    description: "Como alocar parte do seu patrimônio no exterior com segurança e eficiência.",
    icon: TrendingUp,
    format: "PDF",
    pages: "14 páginas",
    color: "#F59E0B"
  },
  {
    id: "planilha-financeira",
    title: "Planilha de Controle Financeiro",
    description: "Template completo para organizar suas finanças e acompanhar seus investimentos.",
    icon: Calculator,
    format: "Excel",
    pages: "5 abas",
    color: "#06B6D4"
  },
  {
    id: "planejamento-sucessorio",
    title: "Introdução ao Planejamento Sucessório",
    description: "O que você precisa saber para começar a estruturar a transferência do seu patrimônio.",
    icon: FileText,
    format: "PDF",
    pages: "18 páginas",
    color: "#EC4899"
  }
];

export default function Materials() {
  const [selectedMaterial, setSelectedMaterial] = useState<typeof materials[0] | null>(null);
  const [formData, setFormData] = useState({ name: "", email: "" });
  const [downloadedMaterials, setDownloadedMaterials] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (RECAPTCHA_SITE_KEY) {
      loadRecaptcha();
    }
    // Load downloaded materials from localStorage
    const saved = localStorage.getItem("downloaded_materials");
    if (saved) {
      setDownloadedMaterials(new Set(JSON.parse(saved)));
    }
  }, []);

  const mutation = useMutation({
    mutationFn: async (data: { name: string; email: string; materialId: string; materialTitle: string }) => {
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
          materialId: data.materialId,
          materialTitle: data.materialTitle,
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
      setFormData({ name: "", email: "" });
      // Track conversion events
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
      materialTitle: selectedMaterial.title
    });
  };

  const handleMaterialClick = (material: typeof materials[0]) => {
    if (downloadedMaterials.has(material.id)) {
      // Already downloaded - could trigger re-download
      return;
    }
    setSelectedMaterial(material);
  };

  const closeModal = () => {
    setSelectedMaterial(null);
    mutation.reset();
  };

  return (
    <div className="min-h-screen bg-[#0A2A28]">
      <nav className="bg-[#0A2A28] text-white py-4 border-b border-white/10 sticky top-0 z-50">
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
        <motion.div {...fadeIn} className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/20 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Download className="w-4 h-4" /> Biblioteca de Materiais
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-4">
            Materiais Gratuitos para <span className="text-primary">Investidores</span>
          </h1>
          <p className="text-gray-300 text-lg leading-relaxed">
            Conteúdos exclusivos desenvolvidos para quem leva patrimônio a sério. 
            Baixe gratuitamente e comece a aplicar hoje.
          </p>
        </motion.div>

        <motion.div 
          variants={staggerContainer}
          initial="initial"
          animate="animate"
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto"
        >
          {materials.map((material) => {
            const Icon = material.icon;
            const isDownloaded = downloadedMaterials.has(material.id);
            
            return (
              <motion.div key={material.id} variants={fadeIn}>
                <Card 
                  className={`bg-white/5 border-white/10 hover:border-primary/50 transition-all duration-300 cursor-pointer h-full ${isDownloaded ? 'ring-2 ring-primary/50' : ''}`}
                  onClick={() => handleMaterialClick(material)}
                  data-testid={`card-material-${material.id}`}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4 mb-4">
                      <div 
                        className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: `${material.color}20` }}
                      >
                        <Icon className="w-6 h-6" style={{ color: material.color }} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-white/10 text-white/70">
                            {material.format}
                          </span>
                          <span className="text-xs text-white/50">{material.pages}</span>
                        </div>
                        {isDownloaded && (
                          <span className="text-xs font-medium text-primary flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3" /> Baixado
                          </span>
                        )}
                      </div>
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2 leading-tight">
                      {material.title}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {material.description}
                    </p>
                    <Button 
                      className="w-full mt-4 bg-white/10 hover:bg-white/20 text-white border-0"
                      disabled={isDownloaded}
                    >
                      {isDownloaded ? (
                        <>
                          <CheckCircle2 className="w-4 h-4 mr-2" />
                          Material enviado
                        </>
                      ) : (
                        <>
                          <Download className="w-4 h-4 mr-2" />
                          Baixar gratuitamente
                        </>
                      )}
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div {...fadeIn} className="text-center mt-16">
          <p className="text-gray-400 mb-4">
            Quer receber novos materiais diretamente no seu e-mail?
          </p>
          <Link href="/newsletter">
            <Button className="bg-primary hover:bg-primary/90 text-white">
              Assinar a Newsletter
            </Button>
          </Link>
        </motion.div>
      </div>

      {/* Download Modal */}
      <Dialog open={!!selectedMaterial} onOpenChange={() => closeModal()}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold">
              {mutation.isSuccess ? "Material Enviado!" : "Baixar Material"}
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
                      Receber no meu e-mail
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
        </DialogContent>
      </Dialog>

      <WhatsAppButton />
    </div>
  );
}
