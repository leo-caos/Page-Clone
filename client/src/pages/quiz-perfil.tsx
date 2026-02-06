import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Clock, BarChart3, CheckCircle } from "lucide-react";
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
  { id: 1, dimension: "tolerancia", text: "Se seus investimentos caíssem 20% em um mês, o que você faria?", options: [
    { text: "Venderia tudo imediatamente", points: 1 },
    { text: "Venderia parte para reduzir o risco", points: 2 },
    { text: "Não faria nada, esperaria recuperar", points: 3 },
    { text: "Compraria mais, aproveitando o preço baixo", points: 4 }
  ]},
  { id: 2, dimension: "tolerancia", text: "Qual frase mais combina com você?", options: [
    { text: "Prefiro ganhar pouco mas nunca perder", points: 1 },
    { text: "Aceito pequenas oscilações por um retorno melhor", points: 2 },
    { text: "Aceito oscilações relevantes para buscar retornos altos", points: 3 },
    { text: "Estou disposto a grandes oscilações por máximo retorno", points: 4 }
  ]},
  { id: 3, dimension: "horizonte", text: "Quando você pretende usar a maior parte desse dinheiro?", options: [
    { text: "Em menos de 2 anos", points: 1 },
    { text: "Entre 2 e 5 anos", points: 2 },
    { text: "Entre 5 e 10 anos", points: 3 },
    { text: "Mais de 10 anos", points: 4 }
  ]},
  { id: 4, dimension: "horizonte", text: "Qual sua idade?", options: [
    { text: "Mais de 60 anos", points: 1 },
    { text: "46-60 anos", points: 2 },
    { text: "31-45 anos", points: 3 },
    { text: "Até 30 anos", points: 4 }
  ]},
  { id: 5, dimension: "liquidez", text: "Qual porcentagem do seu patrimônio você pode precisar acessar nos próximos 12 meses?", options: [
    { text: "Mais de 50%", points: 1 },
    { text: "Entre 25% e 50%", points: 2 },
    { text: "Entre 10% e 25%", points: 3 },
    { text: "Menos de 10%", points: 4 }
  ]},
  { id: 6, dimension: "liquidez", text: "Sua renda mensal cobre suas despesas com folga?", options: [
    { text: "Não, frequentemente falta", points: 1 },
    { text: "Cobre, mas sem sobra", points: 2 },
    { text: "Sobra um pouco todo mês", points: 3 },
    { text: "Sobra bastante, consigo poupar mais de 20%", points: 4 }
  ]},
  { id: 7, dimension: "experiencia", text: "Há quanto tempo você investe?", options: [
    { text: "Nunca investi além da poupança", points: 1 },
    { text: "Menos de 2 anos", points: 2 },
    { text: "2 a 5 anos", points: 3 },
    { text: "Mais de 5 anos", points: 4 }
  ]},
  { id: 8, dimension: "experiencia", text: "Quais desses produtos você já investiu? (marque o mais avançado)", options: [
    { text: "Apenas poupança/CDB", points: 1 },
    { text: "Fundos de investimento ou Tesouro Direto", points: 2 },
    { text: "Ações, FIIs ou ETFs", points: 3 },
    { text: "Investimentos internacionais, derivativos ou alternativos", points: 4 }
  ]},
  { id: 9, dimension: "estabilidade", text: "Qual a principal fonte da sua renda?", options: [
    { text: "Autônomo/informal, renda variável", points: 1 },
    { text: "Empresário com faturamento oscilante", points: 2 },
    { text: "CLT ou servidor público", points: 3 },
    { text: "Renda diversificada (CLT + aluguéis + investimentos)", points: 4 }
  ]},
  { id: 10, dimension: "estabilidade", text: "Como você descreveria a previsibilidade da sua renda nos próximos 2 anos?", options: [
    { text: "Muito incerta", points: 1 },
    { text: "Razoavelmente incerta", points: 2 },
    { text: "Razoavelmente previsível", points: 3 },
    { text: "Muito previsível e estável", points: 4 }
  ]}
];

const profiles = [
  { min: 0, max: 25, name: "Conservador", color: "#3B82F6" },
  { min: 26, max: 45, name: "Moderado-Conservador", color: "#06B6D4" },
  { min: 46, max: 60, name: "Moderado", color: "#EAB308" },
  { min: 61, max: 75, name: "Moderado-Arrojado", color: "#F59E0B" },
  { min: 76, max: 100, name: "Arrojado", color: "#EF4444" }
];

const allocations: Record<string, Record<string, number>> = {
  "Conservador": { "Liquidez": 15, "Renda Fixa": 60, "Fundos": 15, "Renda Variável": 5, "Internacional": 5, "Alternativos": 0 },
  "Moderado-Conservador": { "Liquidez": 10, "Renda Fixa": 50, "Fundos": 20, "Renda Variável": 10, "Internacional": 10, "Alternativos": 0 },
  "Moderado": { "Liquidez": 5, "Renda Fixa": 35, "Fundos": 25, "Renda Variável": 20, "Internacional": 10, "Alternativos": 5 },
  "Moderado-Arrojado": { "Liquidez": 5, "Renda Fixa": 25, "Fundos": 25, "Renda Variável": 25, "Internacional": 15, "Alternativos": 5 },
  "Arrojado": { "Liquidez": 5, "Renda Fixa": 15, "Fundos": 20, "Renda Variável": 30, "Internacional": 20, "Alternativos": 10 }
};

const getProfile = (score: number) => {
  return profiles.find(p => score >= p.min && score <= p.max) || profiles[2];
};

export default function QuizPerfil() {
  const [step, setStep] = useState<"intro" | "quiz" | "result" | "unlocked">("intro");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [formData, setFormData] = useState({ name: "", email: "" });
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

  const calculateScore = () => {
    const dimensionScores: Record<string, number[]> = {
      tolerancia: [],
      horizonte: [],
      liquidez: [],
      experiencia: [],
      estabilidade: []
    };

    questions.forEach((q) => {
      if (answers[q.id] !== undefined) {
        dimensionScores[q.dimension].push(answers[q.id]);
      }
    });

    const weights = { tolerancia: 0.30, horizonte: 0.25, liquidez: 0.20, experiencia: 0.15, estabilidade: 0.10 };
    
    let weightedScore = 0;
    Object.entries(dimensionScores).forEach(([dim, scores]) => {
      const avg = scores.length > 0 ? scores.reduce((a, b) => a + b, 0) / scores.length : 0;
      weightedScore += (avg / 4) * weights[dim as keyof typeof weights];
    });

    return Math.round(weightedScore * 100);
  };

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const score = calculateScore();
    const profile = getProfile(score);

    try {
      const response = await fetch("/api/leads/quiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          answers,
          scoreTotal: score,
          profile: profile.name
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

  const score = calculateScore();
  const profile = getProfile(score);
  const allocation = allocations[profile.name];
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
                ★ Quiz Gratuito
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Qual é o Seu Perfil de <span className="text-primary">Investidor?</span>
              </h1>
              <p className="text-white/70 text-lg mb-8">
                Descubra em 3 minutos como seus investimentos deveriam estar distribuídos — baseado no seu momento de vida, seus objetivos e sua tolerância a risco.
              </p>
              <div className="flex flex-wrap justify-center gap-4 mb-8">
                <div className="flex items-center gap-2 text-white/70">
                  <Clock className="w-5 h-5 text-primary" />
                  10 perguntas, 3 minutos
                </div>
                <div className="flex items-center gap-2 text-white/70">
                  <BarChart3 className="w-5 h-5 text-primary" />
                  Resultado com alocação personalizada
                </div>
              </div>
              <Button
                size="lg"
                onClick={() => setStep("quiz")}
                className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 h-14 text-lg"
                data-testid="button-start-quiz"
              >
                Começar o quiz <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </motion.div>
          )}

          {step === "quiz" && (
            <motion.div {...fadeInUp}>
              <div className="mb-8">
                <div className="flex justify-between text-sm text-white/60 mb-2">
                  <span>Pergunta {currentQuestion + 1} de {questions.length}</span>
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
                <h2 className="text-2xl font-bold text-white mb-4">Seu perfil de investidor é:</h2>
                <div 
                  className="inline-block px-8 py-4 rounded-full text-2xl font-bold text-white"
                  style={{ backgroundColor: profile.color }}
                >
                  {profile.name}
                </div>
                <p className="text-white/70 mt-4">Score: {score}/100</p>
              </div>

              <Card className="bg-white">
                <CardContent className="p-8">
                  <div className="text-center mb-6">
                    <BarChart3 className="w-8 h-8 text-primary mx-auto mb-2" />
                    <h3 className="text-xl font-bold text-gray-900">Veja sua alocação recomendada por classe de ativo</h3>
                    <p className="text-gray-600 text-sm mt-2">
                      Descubra exatamente como distribuir seus investimentos entre renda fixa, ações, fundos, internacional e alternativos.
                    </p>
                  </div>
                  <form onSubmit={handleUnlock} className="space-y-4">
                    <Input
                      type="text"
                      placeholder="Seu nome"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      data-testid="input-quiz-name"
                    />
                    <Input
                      type="email"
                      placeholder="seu@email.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      data-testid="input-quiz-email"
                    />
                    <Button
                      type="submit"
                      className="w-full bg-primary hover:bg-primary/90 text-white"
                      disabled={isSubmitting}
                      data-testid="button-unlock-quiz"
                    >
                      {isSubmitting ? "Processando..." : "Ver minha alocação →"}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {step === "unlocked" && (
            <motion.div {...fadeInUp}>
              <div className="text-center mb-8">
                <CheckCircle className="w-16 h-16 text-primary mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-white mb-2">Sua Alocação Recomendada</h2>
                <div 
                  className="inline-block px-6 py-2 rounded-full text-lg font-bold text-white mt-2"
                  style={{ backgroundColor: profile.color }}
                >
                  Perfil {profile.name}
                </div>
              </div>

              <Card className="bg-white mb-8">
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {Object.entries(allocation).map(([asset, percentage]) => (
                      <div key={asset}>
                        <div className="flex justify-between text-sm text-gray-800 mb-1">
                          <span>{asset}</span>
                          <span className="font-bold">{percentage}%</span>
                        </div>
                        <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                          <div 
                            className="h-full rounded-full bg-primary transition-all duration-500"
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-primary">
                <CardContent className="p-8 text-center">
                  <h3 className="text-xl font-bold text-white mb-2">
                    Este é o ponto de partida.
                  </h3>
                  <p className="text-white/80 mb-6">
                    A alocação ideal depende de fatores que só uma análise personalizada pode revelar.
                  </p>
                  <a href="https://wa.me/5511989505174?text=Ol%C3%A1%20Leonardo%2C%20fiz%20o%20quiz%20de%20perfil%20e%20gostaria%20de%20agendar%20uma%20an%C3%A1lise%20personalizada." target="_blank" rel="noopener noreferrer">
                    <Button className="bg-white text-primary hover:bg-gray-100">
                      Agendar minha análise personalizada <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </a>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </div>
      </main>
    </div>
  );
}
