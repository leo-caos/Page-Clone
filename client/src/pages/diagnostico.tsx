import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Clock, Lock, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const questions = [
  { id: 1, area: "LIQUIDEZ", text: "Você tem uma reserva de emergência?", options: [
    { text: "Não tenho reserva de emergência", points: 0 },
    { text: "Tenho, mas cobre menos de 3 meses de despesas", points: 5 },
    { text: "Tenho, cobre de 3 a 6 meses", points: 15 },
    { text: "Tenho, cobre mais de 6 meses", points: 20 }
  ]},
  { id: 2, area: "LIQUIDEZ", text: "Onde está sua reserva de emergência?", options: [
    { text: "Não tenho reserva", points: 0 },
    { text: "Poupança", points: 3 },
    { text: "CDB de liquidez diária ou Tesouro Selic", points: 5 },
    { text: "Conta corrente", points: 1 }
  ]},
  { id: 3, area: "LIQUIDEZ", text: "Se você perdesse sua renda hoje, por quantos meses conseguiria manter seu padrão de vida?", options: [
    { text: "Menos de 1 mês", points: 0 },
    { text: "1 a 3 meses", points: 3 },
    { text: "3 a 6 meses", points: 7 },
    { text: "6 a 12 meses", points: 10 },
    { text: "Mais de 12 meses", points: 15 }
  ]},
  { id: 4, area: "PROTEÇÃO", text: "Você tem seguro de vida?", options: [
    { text: "Não", points: 0 },
    { text: "Sim, fornecido pela empresa", points: 5 },
    { text: "Sim, contratei por conta própria", points: 10 },
    { text: "Sim, com cobertura revisada nos últimos 2 anos", points: 15 }
  ]},
  { id: 5, area: "PROTEÇÃO", text: "Você tem plano de saúde?", options: [
    { text: "Não", points: 0 },
    { text: "Sim, básico", points: 5 },
    { text: "Sim, com boa cobertura", points: 10 }
  ]},
  { id: 6, area: "PROTEÇÃO", text: "Seu patrimônio (imóveis, veículos) está segurado?", options: [
    { text: "Não tenho seguros patrimoniais", points: 0 },
    { text: "Parcialmente (só o carro, por exemplo)", points: 5 },
    { text: "Sim, tudo segurado e revisado", points: 10 }
  ]},
  { id: 7, area: "INVESTIMENTOS", text: "Como estão seus investimentos hoje?", options: [
    { text: "Não tenho investimentos", points: 0 },
    { text: "Tenho, mas só em poupança/CDB", points: 3 },
    { text: "Tenho investimentos diversificados no Brasil", points: 10 },
    { text: "Tenho investimentos diversificados no Brasil e exterior", points: 15 }
  ]},
  { id: 8, area: "INVESTIMENTOS", text: "Você sabe qual é seu perfil de investidor?", options: [
    { text: "Não sei / nunca fiz o teste", points: 0 },
    { text: "Fiz o teste do banco, mas não lembro", points: 3 },
    { text: "Sei meu perfil e invisto de acordo", points: 10 }
  ]},
  { id: 9, area: "INVESTIMENTOS", text: "Com que frequência você revisa sua carteira de investimentos?", options: [
    { text: "Nunca revisei", points: 0 },
    { text: "Uma vez por ano ou menos", points: 3 },
    { text: "A cada trimestre", points: 7 },
    { text: "Mensalmente com um profissional", points: 10 }
  ]},
  { id: 10, area: "APOSENTADORIA", text: "Você tem previdência privada (PGBL ou VGBL)?", options: [
    { text: "Não", points: 0 },
    { text: "Sim, mas não sei os detalhes", points: 3 },
    { text: "Sim, e sei que está alinhada com meu perfil", points: 10 }
  ]},
  { id: 11, area: "APOSENTADORIA", text: "Você já calculou quanto precisa acumular para se aposentar?", options: [
    { text: "Nunca pensei nisso", points: 0 },
    { text: "Tenho uma ideia vaga", points: 3 },
    { text: "Sim, tenho um número-alvo definido", points: 10 }
  ]},
  { id: 12, area: "APOSENTADORIA", text: "Qual sua principal estratégia para aposentadoria?", options: [
    { text: "Estou contando com o INSS", points: 0 },
    { text: "Tenho imóveis para renda", points: 5 },
    { text: "Tenho investimentos específicos para isso", points: 10 },
    { text: "Tenho um plano completo com previdência + investimentos", points: 15 }
  ]},
  { id: 13, area: "SUCESSÃO", text: "Você tem testamento ou planejamento sucessório?", options: [
    { text: "Não", points: 0 },
    { text: "Estou pensando em fazer", points: 3 },
    { text: "Sim, tenho testamento", points: 7 },
    { text: "Sim, tenho holding/testamento/planejamento completo", points: 15 }
  ]},
  { id: 14, area: "SUCESSÃO", text: "Seus herdeiros sabem da sua situação patrimonial?", options: [
    { text: "Não, ninguém sabe dos detalhes", points: 0 },
    { text: "Parcialmente", points: 5 },
    { text: "Sim, está tudo documentado e compartilhado", points: 10 }
  ]},
  { id: 15, area: "SUCESSÃO", text: "Você já pensou na tributação sobre a transferência do seu patrimônio?", options: [
    { text: "Nunca pensei nisso", points: 0 },
    { text: "Sei que existe ITCMD, mas não planejei", points: 3 },
    { text: "Sim, tenho estratégia para minimizar impostos", points: 10 }
  ]}
];

const areaMaxScores = {
  LIQUIDEZ: 40,
  PROTEÇÃO: 35,
  INVESTIMENTOS: 35,
  APOSENTADORIA: 35,
  SUCESSÃO: 35
};

const getClassification = (score: number) => {
  if (score <= 25) return { label: "Crítico", color: "#EF4444", emoji: "🔴" };
  if (score <= 45) return { label: "Preocupante", color: "#F59E0B", emoji: "🟠" };
  if (score <= 65) return { label: "Moderado", color: "#EAB308", emoji: "🟡" };
  if (score <= 85) return { label: "Saudável", color: "#22C55E", emoji: "🟢" };
  return { label: "Excelente", color: "#10B981", emoji: "✅" };
};

export default function Diagnostico() {
  const [step, setStep] = useState<"intro" | "quiz" | "result" | "unlocked">("intro");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [formData, setFormData] = useState({ name: "", email: "", phone: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleAnswer = (questionId: number, points: number) => {
    setAnswers({ ...answers, [questionId]: points });
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setStep("result");
    }
  };

  const calculateScores = () => {
    const areaScores: Record<string, number> = { LIQUIDEZ: 0, PROTEÇÃO: 0, INVESTIMENTOS: 0, APOSENTADORIA: 0, SUCESSÃO: 0 };
    
    questions.forEach((q) => {
      if (answers[q.id] !== undefined) {
        areaScores[q.area] += answers[q.id];
      }
    });

    const totalPoints = Object.values(answers).reduce((a, b) => a + b, 0);
    const totalScore = Math.round((totalPoints / 180) * 100);

    const normalizedScores: Record<string, number> = {};
    Object.keys(areaScores).forEach((area) => {
      normalizedScores[area] = Math.round((areaScores[area] / areaMaxScores[area as keyof typeof areaMaxScores]) * 100);
    });

    return { totalScore, areaScores: normalizedScores };
  };

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const { totalScore, areaScores } = calculateScores();
    const classification = getClassification(totalScore);

    try {
      const response = await fetch("/api/leads/diagnostico", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          answers,
          scoreTotal: totalScore,
          scoreLiquidez: areaScores.LIQUIDEZ,
          scoreProtecao: areaScores.PROTEÇÃO,
          scoreInvestimentos: areaScores.INVESTIMENTOS,
          scoreAposentadoria: areaScores.APOSENTADORIA,
          scoreSucessao: areaScores.SUCESSÃO,
          classification: classification.label
        }),
      });

      if (!response.ok) throw new Error("Failed to save");
      setStep("unlocked");
    } catch (error) {
      toast({
        title: "Erro",
        description: "Tente novamente mais tarde.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const { totalScore, areaScores } = calculateScores();
  const classification = getClassification(totalScore);
  const progress = ((currentQuestion + 1) / questions.length) * 100;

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

      <main className="py-12 md:py-20">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          {step === "intro" && (
            <motion.div {...fadeInUp} className="text-center">
              <div className="flex items-center justify-center gap-2 text-sm font-bold uppercase tracking-wider text-primary mb-4">
                ★ Diagnóstico Gratuito
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Descubra a Saúde Real do Seu <span className="text-primary">Patrimônio</span>
              </h1>
              <p className="text-white/70 text-lg mb-8">
                Responda 15 perguntas e descubra exatamente onde seu patrimônio está vulnerável — e o que fazer para protegê-lo.
              </p>
              <div className="flex flex-wrap justify-center gap-4 mb-8">
                <div className="flex items-center gap-2 text-white/70">
                  <Clock className="w-5 h-5 text-primary" />
                  Leva menos de 5 minutos
                </div>
                <div className="flex items-center gap-2 text-white/70">
                  <Lock className="w-5 h-5 text-primary" />
                  Seus dados estão protegidos
                </div>
              </div>
              <Button
                size="lg"
                onClick={() => setStep("quiz")}
                className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 h-14 text-lg"
                data-testid="button-start-diagnostico"
              >
                Começar Diagnóstico <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </motion.div>
          )}

          {step === "quiz" && (
            <motion.div {...fadeInUp}>
              <div className="mb-8">
                <div className="flex justify-between text-sm text-white/60 mb-2">
                  <span>Pergunta {currentQuestion + 1} de {questions.length}</span>
                  <span>{questions[currentQuestion].area}</span>
                </div>
                <Progress value={progress} className="h-2" />
              </div>

              <Card className="bg-white">
                <CardContent className="p-8">
                  <h2 className="text-xl font-bold text-gray-900 mb-6">
                    {questions[currentQuestion].text}
                  </h2>
                  <div className="space-y-3">
                    {questions[currentQuestion].options.map((option, index) => (
                      <button
                        key={index}
                        onClick={() => handleAnswer(questions[currentQuestion].id, option.points)}
                        className="w-full text-left p-4 rounded-lg border border-gray-200 hover:border-primary hover:bg-primary/5 transition-all"
                        data-testid={`option-${index}`}
                      >
                        {option.text}
                      </button>
                    ))}
                  </div>
                  {currentQuestion > 0 && (
                    <Button
                      variant="ghost"
                      onClick={() => setCurrentQuestion(currentQuestion - 1)}
                      className="mt-6"
                    >
                      <ArrowLeft className="w-4 h-4 mr-2" /> Anterior
                    </Button>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          )}

          {step === "result" && (
            <motion.div {...fadeInUp}>
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-white mb-2">Sua Saúde Financeira</h2>
                <div className="inline-flex items-center gap-3 text-6xl font-bold" style={{ color: classification.color }}>
                  {totalScore}/100
                </div>
                <p className="text-xl mt-2" style={{ color: classification.color }}>
                  {classification.emoji} {classification.label}
                </p>
              </div>

              <Card className="bg-white/5 border-white/10 mb-8">
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {Object.entries(areaScores).map(([area, score]) => (
                      <div key={area}>
                        <div className="flex justify-between text-sm text-white/80 mb-1">
                          <span>{area}</span>
                          <span>{score}/100</span>
                        </div>
                        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                          <div 
                            className="h-full rounded-full transition-all duration-500"
                            style={{ 
                              width: `${score}%`,
                              backgroundColor: getClassification(score).color
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white">
                <CardContent className="p-8">
                  <div className="text-center mb-6">
                    <Lock className="w-8 h-8 text-primary mx-auto mb-2" />
                    <h3 className="text-xl font-bold text-gray-900">Desbloqueie seu diagnóstico completo</h3>
                    <p className="text-gray-600 text-sm mt-2">
                      Veja recomendações personalizadas para cada uma das 5 áreas e descubra exatamente o que fazer para melhorar seu score.
                    </p>
                  </div>
                  <form onSubmit={handleUnlock} className="space-y-4">
                    <Input
                      type="text"
                      placeholder="Seu nome completo"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      data-testid="input-diagnostico-name"
                    />
                    <Input
                      type="email"
                      placeholder="seu@email.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      data-testid="input-diagnostico-email"
                    />
                    <Input
                      type="tel"
                      placeholder="(00) 00000-0000 - para receber o PDF"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      data-testid="input-diagnostico-phone"
                    />
                    <Button
                      type="submit"
                      className="w-full bg-primary hover:bg-primary/90 text-white"
                      disabled={isSubmitting}
                      data-testid="button-unlock-diagnostico"
                    >
                      {isSubmitting ? "Processando..." : "Receber meu diagnóstico em PDF →"}
                    </Button>
                  </form>
                  <p className="text-xs text-gray-500 text-center mt-4">
                    Seus dados estão seguros. Não enviamos spam. Após o diagnóstico, entraremos em contato para agendar uma conversa estratégica — sem compromisso.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {step === "unlocked" && (
            <motion.div {...fadeInUp}>
              <div className="text-center mb-8">
                <CheckCircle className="w-16 h-16 text-primary mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-white mb-2">Diagnóstico Completo</h2>
                <p className="text-white/70">Confira as recomendações para cada área</p>
              </div>

              <div className="space-y-6">
                {Object.entries(areaScores).map(([area, score]) => {
                  const areaClassification = getClassification(score);
                  return (
                    <Card key={area} className="bg-white">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <h3 className="font-bold text-lg text-gray-900">{area}</h3>
                          <span style={{ color: areaClassification.color }} className="font-bold">
                            {areaClassification.emoji} {score}/100
                          </span>
                        </div>
                        <div className="h-2 bg-gray-100 rounded-full overflow-hidden mb-4">
                          <div 
                            className="h-full rounded-full"
                            style={{ 
                              width: `${score}%`,
                              backgroundColor: areaClassification.color
                            }}
                          />
                        </div>
                        <p className="text-sm text-gray-600">
                          {score >= 80 
                            ? "✅ Esta área está bem cuidada. Continue assim!"
                            : score >= 50
                            ? "⚠️ Há espaço para melhorias. Agende uma conversa para otimizar."
                            : "🔴 Atenção prioritária necessária nesta área."}
                        </p>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>

              <Card className="bg-primary mt-8">
                <CardContent className="p-8 text-center">
                  <h3 className="text-xl font-bold text-white mb-2">
                    Quer transformar este diagnóstico em um plano de ação?
                  </h3>
                  <p className="text-white/80 mb-6">
                    Agende uma reunião confidencial comigo e vamos construir juntos a estratégia para sua vida financeira.
                  </p>
                  <a href="https://wa.me/5511989505174?text=Ol%C3%A1%20Leonardo%2C%20fiz%20o%20Diagn%C3%B3stico%20V.I.D.A.%20e%20gostaria%20de%20agendar%20uma%20reuni%C3%A3o." target="_blank" rel="noopener noreferrer">
                    <Button className="bg-white text-primary hover:bg-gray-100">
                      Agendar minha reunião <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </a>
                  <p className="text-white/60 text-sm mt-4">
                    Agenda limitada: apenas 5 novos clientes por trimestre
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </div>
      </main>
    </div>
  );
}
