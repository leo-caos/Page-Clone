import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WhatsAppButton } from "@/components/whatsapp-button";

export default function Terms() {
  return (
    <div className="min-h-screen bg-white">
      <nav className="bg-[#0A2A28] text-white py-4">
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

      <div className="container mx-auto px-4 md:px-6 py-12 md:py-16 max-w-4xl">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">Termos de Uso</h1>
        
        <div className="prose prose-gray max-w-none space-y-6 text-gray-600">
          <p className="text-sm text-gray-500">Última atualização: Janeiro de 2025</p>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-900">1. Aceitação dos Termos</h2>
            <p>
              Ao acessar e utilizar este site, você concorda com estes Termos de Uso e com nossa Política de Privacidade. 
              Se você não concordar com qualquer parte destes termos, por favor, não utilize nosso site.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-900">2. Sobre os Serviços</h2>
            <p>
              Leonardo Sousa oferece serviços de consultoria financeira personalizada, incluindo planejamento patrimonial, 
              consultoria de investimentos, planejamento sucessório e gestão de riscos. Os serviços são prestados de forma 
              independente e personalizada para cada cliente.
            </p>
            <p>
              <strong>Importante:</strong> O conteúdo deste site tem caráter informativo e não constitui oferta, 
              recomendação ou aconselhamento financeiro. Decisões de investimento devem ser tomadas após análise 
              individual do seu perfil e objetivos.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-900">3. Uso do Site</h2>
            <p>Ao utilizar este site, você concorda em:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Fornecer informações verdadeiras e precisas nos formulários</li>
              <li>Não utilizar o site para fins ilegais ou não autorizados</li>
              <li>Não tentar acessar áreas restritas ou sistemas do site</li>
              <li>Não reproduzir, duplicar ou copiar conteúdo sem autorização</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-900">4. Propriedade Intelectual</h2>
            <p>
              Todo o conteúdo deste site, incluindo textos, imagens, logotipos, design e código, é de propriedade 
              de Leonardo Sousa ou licenciado para uso, sendo protegido pelas leis de propriedade intelectual. 
              É proibida a reprodução, distribuição ou modificação sem autorização prévia por escrito.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-900">5. Materiais Gratuitos</h2>
            <p>
              Os materiais disponibilizados gratuitamente (guias, e-books, checklists) são para uso pessoal e 
              educacional. É proibida a revenda, redistribuição comercial ou uso para fins que não os expressamente 
              autorizados.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-900">6. Limitação de Responsabilidade</h2>
            <p>
              As informações contidas neste site são fornecidas "como estão", sem garantias de qualquer tipo. 
              Leonardo Sousa não se responsabiliza por:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Decisões tomadas com base nas informações do site</li>
              <li>Perdas ou danos decorrentes do uso ou incapacidade de uso do site</li>
              <li>Interrupções temporárias no acesso ao site</li>
              <li>Conteúdo de sites de terceiros linkados</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-900">7. Isenção de Responsabilidade Financeira</h2>
            <p>
              <strong>Aviso importante:</strong> Investimentos envolvem riscos e podem resultar em perdas. 
              Rentabilidade passada não é garantia de resultados futuros. Antes de investir, avalie cuidadosamente 
              os objetivos, riscos, taxas e despesas. Este site não constitui oferta de valores mobiliários ou 
              recomendação de investimento.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-900">8. Confidencialidade</h2>
            <p>
              As informações compartilhadas durante consultas e atendimentos são tratadas com total sigilo 
              e confidencialidade, conforme as melhores práticas do mercado financeiro e em conformidade 
              com a legislação vigente.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-900">9. Links para Terceiros</h2>
            <p>
              Este site pode conter links para sites de terceiros. Não temos controle sobre o conteúdo, 
              políticas de privacidade ou práticas desses sites e não assumimos responsabilidade por eles. 
              Recomendamos que você leia os termos de uso de cada site que visitar.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-900">10. Modificações</h2>
            <p>
              Reservamo-nos o direito de modificar estes Termos de Uso a qualquer momento. As alterações 
              entrarão em vigor imediatamente após a publicação no site. O uso continuado do site após 
              modificações constitui aceitação dos novos termos.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-900">11. Lei Aplicável e Foro</h2>
            <p>
              Estes Termos de Uso são regidos pelas leis da República Federativa do Brasil. 
              Fica eleito o foro da Comarca de São Paulo/SP para dirimir quaisquer controvérsias 
              decorrentes destes termos.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-900">12. Contato</h2>
            <p>
              Para dúvidas sobre estes Termos de Uso, entre em contato:
            </p>
            <ul className="list-none space-y-2">
              <li><strong>Responsável:</strong> Leonardo Sousa</li>
              <li><strong>E-mail:</strong> leonardo@leonardodesousa.com.br</li>
              <li><strong>WhatsApp:</strong> +55 11 98950-5174</li>
            </ul>
          </section>
        </div>
      </div>

      <WhatsAppButton />
    </div>
  );
}
