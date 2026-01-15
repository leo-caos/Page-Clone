import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { 
  ArrowLeft, 
  Calculator as CalcIcon,
  TrendingUp,
  PiggyBank,
  Target,
  Info
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { SchedulingModal } from "@/components/scheduling-modal";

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

function InvestmentCalculator() {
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

  return (
    <div className="space-y-8">
      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="space-y-3">
            <Label htmlFor="initial" className="text-base font-medium">
              Investimento Inicial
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
              Aporte Mensal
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
              <Label className="text-base font-medium">Prazo: {years} anos</Label>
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
              <Label className="text-base font-medium">Rentabilidade: {annualRate}% a.a.</Label>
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
              Patrimônio Estimado em {years} anos
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-5xl font-bold">
              {formatCurrency(futureValue)}
            </div>

            <div className="space-y-4 pt-4 border-t border-white/20">
              <div className="flex justify-between items-center">
                <span className="text-white/80">Total Investido</span>
                <span className="font-semibold">{formatCurrency(totalInvested)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-white/80">Rendimentos</span>
                <span className="font-semibold text-green-300">{formatCurrency(totalEarnings)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-white/80">Multiplicador</span>
                <span className="font-semibold">{totalInvested > 0 ? (futureValue / totalInvested).toFixed(1) : "0"}x</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-3">
        <Info className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
        <p className="text-sm text-amber-800">
          Esta simulação é apenas ilustrativa e não representa garantia de rentabilidade. 
          Os resultados reais dependem de diversos fatores de mercado. 
          Consulte um profissional para uma análise personalizada.
        </p>
      </div>
    </div>
  );
}

function RetirementCalculator() {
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

export default function CalculatorPage() {
  const [isSchedulingModalOpen, setIsSchedulingModalOpen] = useState(false);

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
              Calculadora Financeira
            </h1>
            <p className="text-gray-300 text-lg">
              Simule o crescimento do seu patrimônio e planeje sua independência financeira
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <motion.div {...fadeInUp}>
            <Tabs defaultValue="investment" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-8 h-14">
                <TabsTrigger 
                  data-testid="tab-investment"
                  value="investment" 
                  className="text-base data-[state=active]:bg-primary data-[state=active]:text-white"
                >
                  <TrendingUp className="w-4 h-4 mr-2" />
                  Simulador de Investimentos
                </TabsTrigger>
                <TabsTrigger 
                  data-testid="tab-retirement"
                  value="retirement"
                  className="text-base data-[state=active]:bg-primary data-[state=active]:text-white"
                >
                  <PiggyBank className="w-4 h-4 mr-2" />
                  Planejador de Aposentadoria
                </TabsTrigger>
              </TabsList>

              <TabsContent value="investment">
                <InvestmentCalculator />
              </TabsContent>

              <TabsContent value="retirement">
                <RetirementCalculator />
              </TabsContent>
            </Tabs>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-primary">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div {...fadeInUp}>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Quer um Plano Personalizado?
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
              Estas calculadoras são apenas o primeiro passo. Agende uma consulta gratuita 
              para uma análise completa da sua situação financeira.
            </p>
            <Button 
              data-testid="button-calculator-agendar"
              onClick={() => setIsSchedulingModalOpen(true)}
              size="lg"
              className="bg-white text-primary hover:bg-gray-100 text-lg px-8 py-6"
            >
              <Target className="w-5 h-5 mr-2" />
              Agendar Consulta Gratuita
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
