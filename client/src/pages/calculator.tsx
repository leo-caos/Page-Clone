import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { 
  ArrowLeft, 
  Calculator as CalcIcon,
  TrendingUp,
  PiggyBank,
  Target,
  Info,
  BarChart3,
  CheckCircle2,
  Loader2,
  Send
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { SchedulingModal } from "@/components/scheduling-modal";
import { useToast } from "@/hooks/use-toast";

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 0.6 }
};

function formatCurrency(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(value);
}

function parseCurrency(value: string): number {
  return Number(value.replace(/\D/g, '')) || 0;
}

interface EmailCaptureProps {
  simulationData: Record<string, unknown>;
  calculatorType: string;
  onClose: () => void;
}

function EmailCaptureModal({ simulationData, calculatorType, onClose }: EmailCaptureProps) {
  const [formData, setFormData] = useState({ name: "", email: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/leads/calculator", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          calculatorType,
          simulationData
        }),
      });

      if (!response.ok) throw new Error("Failed to save");
      setIsSuccess(true);
      
      import('@/lib/analytics').then(({ trackLead }) => {
        trackLead('Calculadora - ' + calculatorType);
      });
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

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold">
            {isSuccess ? "Relatório Enviado!" : "Receba seu Relatório Personalizado"}
          </DialogTitle>
        </DialogHeader>
        
        {isSuccess ? (
          <div className="py-6 text-center space-y-4">
            <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8 text-primary" />
            </div>
            <p className="text-gray-600">
              Enviamos o relatório completo da sua simulação para o seu e-mail.
            </p>
            <Button onClick={onClose} className="mt-4 bg-primary hover:bg-primary/90">
              Fechar
            </Button>
          </div>
        ) : (
          <>
            <p className="text-gray-600 text-sm mb-4">
              Receba um PDF detalhado com sua simulação, gráficos de evolução e recomendações personalizadas.
            </p>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="capture-name">Nome</Label>
                <Input
                  id="capture-name"
                  data-testid="input-capture-name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  placeholder="Seu nome"
                  className="h-11"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="capture-email">E-mail</Label>
                <Input
                  id="capture-email"
                  type="email"
                  data-testid="input-capture-email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  placeholder="seu@email.com"
                  className="h-11"
                />
              </div>
              <Button
                type="submit"
                data-testid="button-capture-submit"
                className="w-full bg-primary hover:bg-primary/90 text-white h-11"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Enviando...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-2" />
                    Receber Relatório
                  </>
                )}
              </Button>
              <p className="text-xs text-gray-500 text-center">
                Seus dados estão seguros. Não enviamos spam.
              </p>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

function InvestmentCalculator({ onSaveSimulation }: { onSaveSimulation: (data: Record<string, unknown>, type: string) => void }) {
  const [initialAmount, setInitialAmount] = useState(50000);
  const [monthlyContribution, setMonthlyContribution] = useState(2000);
  const [years, setYears] = useState(10);
  const [annualRate, setAnnualRate] = useState(12);

  const monthlyRate = annualRate / 100 / 12;
  const months = years * 12;

  const futureValue = initialAmount * Math.pow(1 + monthlyRate, months) +
    monthlyContribution * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate);

  const totalInvested = initialAmount + (monthlyContribution * months);
  const totalEarnings = futureValue - totalInvested;

  const handleSave = () => {
    onSaveSimulation({
      initialAmount,
      monthlyContribution,
      years,
      annualRate,
      futureValue,
      totalInvested,
      totalEarnings
    }, "Simulador de Investimentos");
  };

  return (
    <div className="space-y-8">
      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="space-y-3">
            <Label htmlFor="initial" className="text-base font-medium">
              Quanto você tem hoje para investir?
            </Label>
            <Input
              id="initial"
              data-testid="input-initial-amount"
              type="text"
              value={formatCurrency(initialAmount)}
              onChange={(e) => setInitialAmount(parseCurrency(e.target.value))}
              className="text-lg h-12"
            />
          </div>

          <div className="space-y-3">
            <Label htmlFor="monthly" className="text-base font-medium">
              Quanto consegue aportar por mês?
            </Label>
            <Input
              id="monthly"
              data-testid="input-monthly-contribution"
              type="text"
              value={formatCurrency(monthlyContribution)}
              onChange={(e) => setMonthlyContribution(parseCurrency(e.target.value))}
              className="text-lg h-12"
            />
          </div>

          <div className="space-y-3">
            <div className="flex justify-between">
              <Label className="text-base font-medium">Em quantos anos quer alcançar o resultado? {years} anos</Label>
            </div>
            <Slider
              data-testid="slider-years"
              value={[years]}
              onValueChange={(v) => setYears(v[0])}
              min={1}
              max={40}
              step={1}
              className="py-4"
            />
          </div>

          <div className="space-y-3">
            <div className="flex justify-between">
              <Label className="text-base font-medium">Rentabilidade estimada ao ano: {annualRate}%</Label>
            </div>
            <Slider
              data-testid="slider-rate"
              value={[annualRate]}
              onValueChange={(v) => setAnnualRate(v[0])}
              min={4}
              max={20}
              step={0.5}
              className="py-4"
            />
          </div>
        </div>

        <Card className="bg-gradient-to-br from-primary to-primary/80 text-white border-0">
          <CardHeader>
            <CardTitle className="text-lg font-medium text-white/80">
              Seu patrimônio estimado em {years} anos
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-5xl font-bold">
              {formatCurrency(futureValue)}
            </div>

            <div className="space-y-4 pt-4 border-t border-white/20">
              <div className="flex justify-between items-center">
                <span className="text-white/80">O que você colocou</span>
                <span className="font-semibold">{formatCurrency(totalInvested)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-white/80">O que o tempo e os juros fizeram</span>
                <span className="font-semibold text-green-300">{formatCurrency(totalEarnings)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-white/80">Seu dinheiro se multiplicou</span>
                <span className="font-semibold">{totalInvested > 0 ? (futureValue / totalInvested).toFixed(1) : "0"}x</span>
              </div>
            </div>

            <Button 
              onClick={handleSave}
              className="w-full bg-white/20 hover:bg-white/30 text-white border-0"
              data-testid="button-save-investment"
            >
              <Send className="w-4 h-4 mr-2" />
              Receber relatório por e-mail
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-3">
        <Info className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
        <p className="text-sm text-amber-800">
          Simulação ilustrativa com base em juros compostos. Rentabilidade real depende da alocação, do cenário econômico e da disciplina de aporte. Para um planejamento com dados reais, converse com um consultor.
        </p>
      </div>
    </div>
  );
}

function RetirementCalculator({ onSaveSimulation }: { onSaveSimulation: (data: Record<string, unknown>, type: string) => void }) {
  const [currentAge, setCurrentAge] = useState(35);
  const [retirementAge, setRetirementAge] = useState(60);
  const [currentPatrimony, setCurrentPatrimony] = useState(100000);
  const [monthlyIncome, setMonthlyIncome] = useState(15000);
  const [annualRate, setAnnualRate] = useState(10);

  const yearsToRetirement = retirementAge - currentAge;
  const monthsToRetirement = yearsToRetirement * 12;
  const monthlyRate = annualRate / 100 / 12;

  const requiredPatrimony = monthlyIncome * 12 * 25;

  const futurePatrimonyWithoutContribution = currentPatrimony * Math.pow(1 + monthlyRate, monthsToRetirement);

  const deficit = requiredPatrimony - futurePatrimonyWithoutContribution;
  const monthlyContributionNeeded = deficit > 0 
    ? deficit / ((Math.pow(1 + monthlyRate, monthsToRetirement) - 1) / monthlyRate)
    : 0;

  const handleSave = () => {
    onSaveSimulation({
      currentAge,
      retirementAge,
      currentPatrimony,
      monthlyIncome,
      annualRate,
      requiredPatrimony,
      futurePatrimonyWithoutContribution,
      monthlyContributionNeeded
    }, "Planejador de Aposentadoria");
  };

  return (
    <div className="space-y-8">
      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-3">
              <Label className="text-base font-medium">Idade Atual</Label>
              <Input
                data-testid="input-current-age"
                type="number"
                value={currentAge}
                onChange={(e) => setCurrentAge(Number(e.target.value))}
                className="text-lg h-12"
              />
            </div>
            <div className="space-y-3">
              <Label className="text-base font-medium">Aposentar aos</Label>
              <Input
                data-testid="input-retirement-age"
                type="number"
                value={retirementAge}
                onChange={(e) => setRetirementAge(Number(e.target.value))}
                className="text-lg h-12"
              />
            </div>
          </div>

          <div className="space-y-3">
            <Label className="text-base font-medium">Patrimônio Atual</Label>
            <Input
              data-testid="input-current-patrimony"
              type="text"
              value={formatCurrency(currentPatrimony)}
              onChange={(e) => setCurrentPatrimony(parseCurrency(e.target.value))}
              className="text-lg h-12"
            />
          </div>

          <div className="space-y-3">
            <Label className="text-base font-medium">Renda Mensal Desejada na Aposentadoria</Label>
            <Input
              data-testid="input-monthly-income"
              type="text"
              value={formatCurrency(monthlyIncome)}
              onChange={(e) => setMonthlyIncome(parseCurrency(e.target.value))}
              className="text-lg h-12"
            />
          </div>

          <div className="space-y-3">
            <div className="flex justify-between">
              <Label className="text-base font-medium">Rentabilidade esperada: {annualRate}% a.a.</Label>
            </div>
            <Slider
              data-testid="slider-retirement-rate"
              value={[annualRate]}
              onValueChange={(v) => setAnnualRate(v[0])}
              min={4}
              max={15}
              step={0.5}
              className="py-4"
            />
          </div>
        </div>

        <Card className="bg-gradient-to-br from-primary to-primary/80 text-white border-0">
          <CardHeader>
            <CardTitle className="text-lg font-medium text-white/80">
              Seu Plano de Aposentadoria
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <div className="text-white/80 text-sm mb-1">Patrimônio necessário</div>
              <div className="text-3xl font-bold">{formatCurrency(requiredPatrimony)}</div>
            </div>

            <div className="space-y-4 pt-4 border-t border-white/20">
              <div className="flex justify-between items-center">
                <span className="text-white/80">Anos até aposentar</span>
                <span className="font-semibold">{yearsToRetirement} anos</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-white/80">Seu patrimônio projetado</span>
                <span className="font-semibold">{formatCurrency(futurePatrimonyWithoutContribution)}</span>
              </div>
              {monthlyContributionNeeded > 0 && (
                <div className="bg-white/10 rounded-xl p-4 mt-4">
                  <div className="text-white/80 text-sm mb-1">Aporte mensal necessário</div>
                  <div className="text-2xl font-bold text-green-300">
                    {formatCurrency(monthlyContributionNeeded)}
                  </div>
                </div>
              )}
              {monthlyContributionNeeded <= 0 && (
                <div className="bg-green-500/20 rounded-xl p-4 mt-4">
                  <div className="text-green-300 font-medium">
                    Parabéns! Seu patrimônio atual já é suficiente para atingir sua meta!
                  </div>
                </div>
              )}
            </div>

            <Button 
              onClick={handleSave}
              className="w-full bg-white/20 hover:bg-white/30 text-white border-0"
              data-testid="button-save-retirement"
            >
              <Send className="w-4 h-4 mr-2" />
              Receber relatório por e-mail
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-3">
        <Info className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
        <p className="text-sm text-amber-800">
          Este cálculo utiliza a regra dos 4% (patrimônio = renda anual × 25) como referência.
          Uma análise personalizada pode considerar outros fatores como inflação, impostos e estilo de vida.
        </p>
      </div>
    </div>
  );
}

function CDIComparisonCalculator({ onSaveSimulation }: { onSaveSimulation: (data: Record<string, unknown>, type: string) => void }) {
  const [initialAmount, setInitialAmount] = useState(100000);
  const [years, setYears] = useState(10);
  const [cdiRate, setCdiRate] = useState(10.5);
  const [strategicRate, setStrategicRate] = useState(14);

  const months = years * 12;
  
  const cdiMonthlyRate = cdiRate / 100 / 12;
  const strategicMonthlyRate = strategicRate / 100 / 12;

  const cdiFutureValue = initialAmount * Math.pow(1 + cdiMonthlyRate, months);
  const strategicFutureValue = initialAmount * Math.pow(1 + strategicMonthlyRate, months);

  const cdiEarnings = cdiFutureValue - initialAmount;
  const strategicEarnings = strategicFutureValue - initialAmount;
  const difference = strategicFutureValue - cdiFutureValue;
  const percentageGain = ((strategicFutureValue / cdiFutureValue) - 1) * 100;

  const handleSave = () => {
    onSaveSimulation({
      initialAmount,
      years,
      cdiRate,
      strategicRate,
      cdiFutureValue,
      strategicFutureValue,
      difference,
      percentageGain
    }, "CDI vs Alocação Estratégica");
  };

  return (
    <div className="space-y-8">
      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="space-y-3">
            <Label htmlFor="cdi-initial" className="text-base font-medium">
              Valor Investido
            </Label>
            <Input
              id="cdi-initial"
              data-testid="input-cdi-initial"
              type="text"
              value={formatCurrency(initialAmount)}
              onChange={(e) => setInitialAmount(parseCurrency(e.target.value))}
              className="text-lg h-12"
            />
          </div>

          <div className="space-y-3">
            <div className="flex justify-between">
              <Label className="text-base font-medium">Prazo: {years} anos</Label>
            </div>
            <Slider
              data-testid="slider-cdi-years"
              value={[years]}
              onValueChange={(v) => setYears(v[0])}
              min={1}
              max={30}
              step={1}
              className="py-4"
            />
          </div>

          <div className="space-y-3">
            <div className="flex justify-between">
              <Label className="text-base font-medium">Taxa CDI: {cdiRate}% a.a.</Label>
            </div>
            <Slider
              data-testid="slider-cdi-rate"
              value={[cdiRate]}
              onValueChange={(v) => setCdiRate(v[0])}
              min={6}
              max={15}
              step={0.5}
              className="py-4"
            />
          </div>

          <div className="space-y-3">
            <div className="flex justify-between">
              <Label className="text-base font-medium">Alocação Estratégica: {strategicRate}% a.a.</Label>
            </div>
            <Slider
              data-testid="slider-strategic-rate"
              value={[strategicRate]}
              onValueChange={(v) => setStrategicRate(v[0])}
              min={8}
              max={20}
              step={0.5}
              className="py-4"
            />
          </div>
        </div>

        <div className="space-y-4">
          <Card className="bg-gray-100 border-0">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
                  <PiggyBank className="w-5 h-5 text-gray-600" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">100% CDI</h4>
                  <p className="text-sm text-gray-600">Renda fixa conservadora</p>
                </div>
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">
                {formatCurrency(cdiFutureValue)}
              </div>
              <div className="text-sm text-gray-600">
                Rendimento: {formatCurrency(cdiEarnings)}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-primary to-primary/80 text-white border-0">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="font-bold">Alocação Estratégica</h4>
                  <p className="text-sm text-white/80">Carteira diversificada</p>
                </div>
              </div>
              <div className="text-3xl font-bold mb-2">
                {formatCurrency(strategicFutureValue)}
              </div>
              <div className="text-sm text-white/80">
                Rendimento: {formatCurrency(strategicEarnings)}
              </div>
            </CardContent>
          </Card>

          <div className={`${difference >= 0 ? 'bg-green-100 border-green-200' : 'bg-red-100 border-red-200'} border rounded-xl p-4 text-center`}>
            <div className={`${difference >= 0 ? 'text-green-800' : 'text-red-800'} font-bold text-lg mb-1`}>
              {difference >= 0 ? '+' : ''} {formatCurrency(difference)} a mais
            </div>
            <div className={`${difference >= 0 ? 'text-green-600' : 'text-red-600'} text-sm`}>
              {percentageGain.toFixed(1)}% de ganho adicional em {years} anos
            </div>
          </div>

          <Button 
            onClick={handleSave}
            className="w-full bg-primary hover:bg-primary/90 text-white"
            data-testid="button-save-cdi"
          >
            <Send className="w-4 h-4 mr-2" />
            Receber comparativo por e-mail
          </Button>
        </div>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-3">
        <Info className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
        <p className="text-sm text-amber-800">
          Esta comparação é ilustrativa. Alocações estratégicas envolvem maior risco e volatilidade no curto prazo,
          mas historicamente tendem a superar o CDI em horizontes longos. Consulte um profissional para definir a melhor estratégia para você.
        </p>
      </div>
    </div>
  );
}

export default function CalculatorPage() {
  const [isSchedulingModalOpen, setIsSchedulingModalOpen] = useState(false);
  const [captureData, setCaptureData] = useState<{ data: Record<string, unknown>; type: string } | null>(null);

  const handleSaveSimulation = (data: Record<string, unknown>, type: string) => {
    setCaptureData({ data, type });
  };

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
            <Button data-testid="button-voltar-calculator" variant="ghost" className="text-white hover:bg-white/10">
              <ArrowLeft className="w-4 h-4 mr-2" /> Voltar ao site
            </Button>
          </Link>
        </div>
      </nav>

      <section className="py-16 md:py-24 bg-[#0A2A28]">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div {...fadeInUp} className="max-w-3xl mx-auto text-center">
            <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <CalcIcon className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Simulador Financeiro
            </h1>
            <p className="text-gray-300 text-lg">
              Descubra quanto seu patrimônio pode crescer — e o que está deixando na mesa ao não ter uma estratégia
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <motion.div {...fadeInUp}>
            <Tabs defaultValue="investment" className="w-full">
              <TabsList className="grid w-full grid-cols-3 mb-8 h-14">
                <TabsTrigger 
                  data-testid="tab-investment"
                  value="investment" 
                  className="text-sm data-[state=active]:bg-primary data-[state=active]:text-white"
                >
                  <TrendingUp className="w-4 h-4 mr-2 hidden sm:block" />
                  Patrimônio
                </TabsTrigger>
                <TabsTrigger 
                  data-testid="tab-retirement"
                  value="retirement"
                  className="text-sm data-[state=active]:bg-primary data-[state=active]:text-white"
                >
                  <PiggyBank className="w-4 h-4 mr-2 hidden sm:block" />
                  Aposentadoria
                </TabsTrigger>
                <TabsTrigger 
                  data-testid="tab-cdi"
                  value="cdi"
                  className="text-sm data-[state=active]:bg-primary data-[state=active]:text-white"
                >
                  <BarChart3 className="w-4 h-4 mr-2 hidden sm:block" />
                  CDI vs Estratégica
                </TabsTrigger>
              </TabsList>

              <TabsContent value="investment">
                <InvestmentCalculator onSaveSimulation={handleSaveSimulation} />
              </TabsContent>

              <TabsContent value="retirement">
                <RetirementCalculator onSaveSimulation={handleSaveSimulation} />
              </TabsContent>

              <TabsContent value="cdi">
                <CDIComparisonCalculator onSaveSimulation={handleSaveSimulation} />
              </TabsContent>
            </Tabs>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-primary">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div {...fadeInUp}>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Números genéricos mostram possibilidades. Um plano mostra o caminho.
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
              Esta simulação usa médias. Um planejamento real considera o seu patrimônio, o seu perfil de risco e os seus objetivos. A diferença entre um e outro pode valer centenas de milhares de reais.
            </p>
            <Button 
              data-testid="button-calculator-agendar"
              onClick={() => setIsSchedulingModalOpen(true)}
              size="lg"
              className="bg-white text-primary hover:bg-gray-100 text-lg px-8 py-6"
            >
              <Target className="w-5 h-5 mr-2" />
              Quero um plano feito para mim
            </Button>
          </motion.div>
        </div>
      </section>

      <footer className="bg-[#0A2A28] text-white py-8">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <p className="text-gray-400 text-sm">
            © 2026 Leonardo Sousa. Todos os direitos reservados.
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
      
      {captureData && (
        <EmailCaptureModal 
          simulationData={captureData.data}
          calculatorType={captureData.type}
          onClose={() => setCaptureData(null)}
        />
      )}
    </div>
  );
}
