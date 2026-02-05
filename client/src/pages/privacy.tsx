import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WhatsAppButton } from "@/components/whatsapp-button";

export default function Privacy() {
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
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">Política de Privacidade</h1>
        
        <div className="prose prose-gray max-w-none space-y-6 text-gray-600">
          <p className="text-sm text-gray-500">Última atualização: Janeiro de 2025</p>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-900">1. Introdução</h2>
            <p>
              Leonardo Sousa ("nós", "nosso" ou "Consultor") está comprometido em proteger a privacidade dos visitantes 
              do nosso site e clientes. Esta Política de Privacidade descreve como coletamos, usamos, armazenamos e 
              protegemos suas informações pessoais em conformidade com a Lei Geral de Proteção de Dados (LGPD - Lei nº 13.709/2018).
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-900">2. Dados que Coletamos</h2>
            <p>Coletamos os seguintes tipos de informações:</p>
            <h3 className="text-lg font-medium text-gray-800">2.1. Dados fornecidos por você:</h3>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Dados de contato:</strong> nome, e-mail, telefone/WhatsApp</li>
              <li><strong>Dados financeiros gerais:</strong> faixa de patrimônio estimado (quando informado voluntariamente)</li>
              <li><strong>Objetivos financeiros:</strong> informações sobre seus objetivos fornecidas nos formulários</li>
            </ul>
            <h3 className="text-lg font-medium text-gray-800">2.2. Dados coletados automaticamente:</h3>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Dados de navegação:</strong> páginas visitadas, tempo de permanência, cliques</li>
              <li><strong>Dados técnicos:</strong> endereço IP, tipo de navegador, dispositivo utilizado</li>
              <li><strong>Cookies:</strong> identificadores para análise de tráfego e personalização</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-900">3. Finalidade do Tratamento</h2>
            <p>Utilizamos seus dados para:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Responder às suas solicitações de agendamento e contato</li>
              <li>Enviar materiais gratuitos solicitados</li>
              <li>Melhorar nossos serviços e experiência do usuário</li>
              <li>Analisar o desempenho do site através de ferramentas de analytics</li>
              <li>Cumprir obrigações legais e regulatórias</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-900">4. Base Legal</h2>
            <p>O tratamento de dados pessoais é realizado com base em:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Consentimento:</strong> para cookies analíticos e de marketing (Art. 7º, I da LGPD)</li>
              <li><strong>Execução de contrato:</strong> para prestação de serviços de consultoria (Art. 7º, V)</li>
              <li><strong>Legítimo interesse:</strong> para melhorias no site e comunicação (Art. 7º, IX)</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-900">5. Compartilhamento de Dados</h2>
            <p>Seus dados podem ser compartilhados com:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Google Analytics:</strong> para análise de tráfego do site (dados anonimizados)</li>
              <li><strong>Meta (Facebook/Instagram):</strong> para mensuração de campanhas publicitárias</li>
              <li><strong>Provedores de hospedagem:</strong> Replit Inc. (servidores nos EUA)</li>
              <li><strong>Banco de dados:</strong> Neon (PostgreSQL gerenciado)</li>
            </ul>
            <p>
              Não vendemos, alugamos ou comercializamos seus dados pessoais com terceiros para fins de marketing direto.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-900">6. Cookies</h2>
            <p>Utilizamos os seguintes tipos de cookies:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Cookies necessários:</strong> essenciais para o funcionamento do site</li>
              <li><strong>Cookies analíticos (Google Analytics):</strong> para entender como os visitantes usam o site</li>
              <li><strong>Cookies de marketing (Meta Pixel):</strong> para mensurar eficácia de anúncios</li>
            </ul>
            <p>
              Você pode gerenciar suas preferências de cookies através do banner exibido ao acessar o site 
              ou nas configurações do seu navegador.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-900">7. Seus Direitos (LGPD)</h2>
            <p>Você tem direito a:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Confirmar a existência de tratamento de dados</li>
              <li>Acessar seus dados pessoais</li>
              <li>Corrigir dados incompletos, inexatos ou desatualizados</li>
              <li>Solicitar anonimização, bloqueio ou eliminação de dados</li>
              <li>Revogar o consentimento a qualquer momento</li>
              <li>Solicitar portabilidade dos dados</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-900">8. Retenção de Dados</h2>
            <p>
              Mantemos seus dados pessoais pelo tempo necessário para cumprir as finalidades descritas nesta política, 
              ou conforme exigido por lei. Dados de leads são mantidos por até 5 anos após o último contato, 
              salvo solicitação de exclusão.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-900">9. Segurança</h2>
            <p>
              Implementamos medidas técnicas e organizacionais para proteger seus dados contra acesso não autorizado, 
              perda ou destruição, incluindo criptografia SSL/TLS, controle de acesso e backups regulares.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-900">10. Contato</h2>
            <p>
              Para exercer seus direitos ou esclarecer dúvidas sobre esta política, entre em contato:
            </p>
            <ul className="list-none space-y-2">
              <li><strong>Responsável:</strong> Leonardo Sousa</li>
              <li><strong>E-mail:</strong> leonardo@leonardodesousa.com.br</li>
              <li><strong>WhatsApp:</strong> +55 11 98950-5174</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-900">11. Alterações</h2>
            <p>
              Esta política pode ser atualizada periodicamente. Recomendamos que você a revise regularmente. 
              Alterações significativas serão comunicadas através do site.
            </p>
          </section>
        </div>
      </div>

      <WhatsAppButton />
    </div>
  );
}
