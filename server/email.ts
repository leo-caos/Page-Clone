import { Resend } from 'resend';

const FROM_EMAIL = 'leonardo@send.leonardodesousa.com.br';

function getResendClient() {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    throw new Error('RESEND_API_KEY not configured');
  }
  return {
    client: new Resend(apiKey),
    fromEmail: FROM_EMAIL
  };
}

function leadEmailWrapper(content: string) {
  return `
<div style="font-family: 'Helvetica Neue', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 12px; overflow: hidden;">
  <div style="background: #0A2A28; padding: 40px 32px 32px; text-align: center;">
    <div style="font-size: 28px; font-weight: 700; color: #28bd76; font-style: italic; letter-spacing: -0.5px; margin-bottom: 8px;">
      Leonardo Sousa
    </div>
    <div style="color: rgba(255,255,255,0.6); font-size: 13px; letter-spacing: 0.5px;">
      CONSULTORIA FINANCEIRA INDEPENDENTE
    </div>
  </div>
  <div style="padding: 40px 32px;">
    ${content}
  </div>
  <div style="background: #f8f8f8; padding: 24px 32px; border-top: 1px solid #eee;">
    <div style="text-align: center;">
      <p style="color: #999; font-size: 12px; margin: 0 0 4px;">
        Leonardo Sousa · Consultor Financeiro Independente
      </p>
      <p style="color: #bbb; font-size: 11px; margin: 0 0 12px;">
        Especialista em Investimentos | Top 25 Prudential Global — Dubai 2025
      </p>
      <div style="margin-bottom: 8px;">
        <a href="https://leonardodesousa.com.br" style="color: #28bd76; text-decoration: none; font-size: 12px; margin: 0 8px;">Site</a>
        <span style="color: #ddd;">·</span>
        <a href="https://wa.me/5511989505174" style="color: #28bd76; text-decoration: none; font-size: 12px; margin: 0 8px;">WhatsApp</a>
        <span style="color: #ddd;">·</span>
        <a href="https://www.instagram.com/leonardodesousa/" style="color: #28bd76; text-decoration: none; font-size: 12px; margin: 0 8px;">Instagram</a>
      </div>
      <p style="color: #ccc; font-size: 10px; margin: 0;">
        Leonardo Sousa - Consultoria Financeira Independente
      </p>
    </div>
  </div>
</div>`;
}

function ctaBlock(title: string, description: string, buttonText: string, buttonUrl: string) {
  return `
    <div style="background: linear-gradient(135deg, #0A2A28, #133331); border-radius: 12px; padding: 28px; text-align: center; margin-top: 28px;">
      <h3 style="color: #ffffff; font-size: 17px; font-weight: 700; margin: 0 0 8px;">
        ${title}
      </h3>
      <p style="color: rgba(255,255,255,0.7); font-size: 14px; line-height: 1.5; margin: 0 0 20px;">
        ${description}
      </p>
      <a href="${buttonUrl}" 
         style="display: inline-block; background: rgba(40,189,118,0.15); color: #28bd76; text-decoration: none; font-weight: 700; font-size: 14px; padding: 12px 28px; border-radius: 8px; border: 1px solid rgba(40,189,118,0.3);">
        ${buttonText}
      </a>
    </div>`;
}

function notificationEmailWrapper(title: string, content: string) {
  return `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <div style="background: #0A2A28; padding: 20px; text-align: center;">
        <h1 style="color: #28bd76; margin: 0;">${title}</h1>
      </div>
      <div style="padding: 30px; background: #f9f9f9;">
        ${content}
      </div>
      <div style="padding: 15px; background: #0A2A28; text-align: center;">
        <p style="color: #888; margin: 0; font-size: 12px;">Leonardo Sousa - Consultoria Financeira</p>
      </div>
    </div>`;
}

export async function sendSchedulingLeadEmail(lead: {
  name: string;
  email: string;
  phone: string;
  patrimony: string;
  objective: string;
}) {
  try {
    const { client, fromEmail } = getResendClient();
    
    await client.emails.send({
      from: fromEmail,
      to: 'leonardo@leonardodesousa.com.br',
      subject: `🗓️ Novo Agendamento: ${lead.name}`,
      html: notificationEmailWrapper('Novo Lead de Agendamento', `
        <h2 style="color: #0A2A28; margin-top: 0;">Dados do Lead</h2>
        <table style="width: 100%; border-collapse: collapse;">
          <tr><td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">Nome:</td><td style="padding: 10px; border-bottom: 1px solid #ddd;">${lead.name}</td></tr>
          <tr><td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">Email:</td><td style="padding: 10px; border-bottom: 1px solid #ddd;">${lead.email}</td></tr>
          <tr><td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">Telefone:</td><td style="padding: 10px; border-bottom: 1px solid #ddd;">${lead.phone}</td></tr>
          <tr><td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">Patrimônio:</td><td style="padding: 10px; border-bottom: 1px solid #ddd;">${lead.patrimony}</td></tr>
          <tr><td style="padding: 10px; font-weight: bold;">Objetivo:</td><td style="padding: 10px;">${lead.objective || 'Não informado'}</td></tr>
        </table>
        <div style="margin-top: 20px; padding: 15px; background: #28bd76; border-radius: 8px; text-align: center;">
          <a href="https://wa.me/55${lead.phone.replace(/\D/g, '')}" style="color: white; text-decoration: none; font-weight: bold;">📱 Contatar via WhatsApp</a>
        </div>
      `)
    });

    await client.emails.send({
      from: fromEmail,
      to: lead.email,
      subject: `Sua reunião com Leonardo Sousa — próximos passos`,
      html: leadEmailWrapper(`
        <h1 style="color: #0A2A28; font-size: 22px; font-weight: 700; margin: 0 0 8px;">
          Olá, ${lead.name.split(' ')[0]}! 👋
        </h1>
        <p style="color: #666; font-size: 15px; line-height: 1.6; margin: 0 0 24px;">
          Recebi sua solicitação de agendamento. Vou analisar seus dados e entrar em contato em breve para marcarmos nossa conversa.
        </p>
        <div style="background: #f8faf9; border: 1px solid #e5ebe8; border-radius: 12px; padding: 24px; margin-bottom: 24px;">
          <h3 style="color: #0A2A28; font-size: 15px; font-weight: 700; margin: 0 0 16px;">O que esperar:</h3>
          <table cellpadding="0" cellspacing="0" border="0" width="100%">
            <tr><td style="padding: 8px 0; color: #555; font-size: 14px;">✅ Retorno em até 24 horas úteis</td></tr>
            <tr><td style="padding: 8px 0; color: #555; font-size: 14px;">✅ Reunião online ou presencial, conforme sua preferência</td></tr>
            <tr><td style="padding: 8px 0; color: #555; font-size: 14px;">✅ Conversa confidencial e sem compromisso</td></tr>
            <tr><td style="padding: 8px 0; color: #555; font-size: 14px;">✅ Análise inicial personalizada da sua situação</td></tr>
          </table>
        </div>
        <p style="color: #888; font-size: 13px; line-height: 1.5;">
          Se preferir, pode me chamar diretamente no WhatsApp: <a href="https://wa.me/5511989505174" style="color: #28bd76; text-decoration: none; font-weight: 600;">(11) 98950-5174</a>
        </p>
      `)
    });
    
    console.log('Emails de agendamento enviados com sucesso');
    return true;
  } catch (error) {
    console.error('Erro ao enviar email de agendamento:', error);
    return false;
  }
}

export async function sendMaterialLeadEmail(lead: {
  name: string;
  email: string;
  materialId?: string | null;
  materialTitle?: string | null;
}) {
  try {
    const { client, fromEmail } = getResendClient();
    
    await client.emails.send({
      from: fromEmail,
      to: 'leonardo@leonardodesousa.com.br',
      subject: `📚 Novo Download de Material: ${lead.name}`,
      html: notificationEmailWrapper('Novo Lead de Material', `
        <h2 style="color: #0A2A28; margin-top: 0;">Dados do Lead</h2>
        <table style="width: 100%; border-collapse: collapse;">
          <tr><td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">Nome:</td><td style="padding: 10px; border-bottom: 1px solid #ddd;">${lead.name}</td></tr>
          <tr><td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">Email:</td><td style="padding: 10px; border-bottom: 1px solid #ddd;">${lead.email}</td></tr>
          <tr><td style="padding: 10px; font-weight: bold;">Material:</td><td style="padding: 10px;">${lead.materialTitle || 'Não informado'}</td></tr>
        </table>
      `)
    });
    
    console.log('Email de notificação de material enviado com sucesso');
    return true;
  } catch (error) {
    console.error('Erro ao enviar email de notificação de material:', error);
    return false;
  }
}

export async function sendNewsletterLeadEmail(lead: {
  name: string;
  email: string;
}) {
  try {
    const { client, fromEmail } = getResendClient();

    await client.emails.send({
      from: fromEmail,
      to: 'leonardo@leonardodesousa.com.br',
      subject: `📰 Nova Inscrição Newsletter: ${lead.name}`,
      html: notificationEmailWrapper('Nova Inscrição — Visão de Mercado', `
        <h2 style="color: #0A2A28; margin-top: 0;">Dados do Lead</h2>
        <table style="width: 100%; border-collapse: collapse;">
          <tr><td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">Nome:</td><td style="padding: 10px; border-bottom: 1px solid #ddd;">${lead.name}</td></tr>
          <tr><td style="padding: 10px; font-weight: bold;">Email:</td><td style="padding: 10px;">${lead.email}</td></tr>
        </table>
      `)
    });

    await client.emails.send({
      from: fromEmail,
      to: lead.email,
      subject: `Bem-vindo à newsletter Visão de Mercado!`,
      html: leadEmailWrapper(`
        <h1 style="color: #0A2A28; font-size: 22px; font-weight: 700; margin: 0 0 8px;">
          Olá, ${lead.name.split(' ')[0]}! 👋
        </h1>
        <p style="color: #666; font-size: 15px; line-height: 1.6; margin: 0 0 24px;">
          Sua inscrição na newsletter <strong>Visão de Mercado</strong> foi confirmada. Semanalmente você receberá:
        </p>
        <div style="background: #f8faf9; border: 1px solid #e5ebe8; border-radius: 12px; padding: 24px; margin-bottom: 24px;">
          <table cellpadding="0" cellspacing="0" border="0" width="100%">
            <tr><td style="padding: 8px 0; color: #555; font-size: 14px;">📊 Análise macro semanal do mercado</td></tr>
            <tr><td style="padding: 8px 0; color: #555; font-size: 14px;">💡 Insights estratégicos de alocação</td></tr>
            <tr><td style="padding: 8px 0; color: #555; font-size: 14px;">🔒 Conteúdo exclusivo para assinantes</td></tr>
            <tr><td style="padding: 8px 0; color: #555; font-size: 14px;">📈 Oportunidades de investimento</td></tr>
          </table>
        </div>
        ${ctaBlock(
          'Quer acelerar sua estratégia financeira?',
          'Faça o Diagnóstico V.I.D.A. gratuito e descubra como estão as 5 áreas da sua vida financeira.',
          'Fazer Diagnóstico Gratuito →',
          'https://leonardodesousa.com.br/diagnostico'
        )}
      `)
    });

    console.log('Emails de newsletter enviados com sucesso');
    return true;
  } catch (error) {
    console.error('Erro ao enviar email de newsletter:', error);
    return false;
  }
}

export async function sendCalculatorLeadEmail(lead: {
  name: string;
  email: string;
  calculatorType: string;
  simulationData?: any;
}) {
  try {
    const { client, fromEmail } = getResendClient();
    const typeLabels: Record<string, string> = {
      'investment': 'Simulador de Investimentos',
      'retirement': 'Planejador de Aposentadoria',
      'cdi-vs-strategic': 'CDI vs Alocação Estratégica',
      'Simulador de Investimentos': 'Simulador de Investimentos',
      'Planejador de Aposentadoria': 'Planejador de Aposentadoria',
      'CDI vs Alocação Estratégica': 'CDI vs Alocação Estratégica',
    };
    const typeLabel = typeLabels[lead.calculatorType] || lead.calculatorType;

    const formatSimData = (d: any) => {
      if (!d) return '';
      const fmt = (v: number) => v != null ? 'R$ ' + v.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '-';
      const pct = (v: number) => v != null ? v.toFixed(1) + '%' : '-';
      const pctAa = (v: number) => v != null ? v.toFixed(1) + '% a.a.' : '-';
      const fieldLabels: Record<string, string> = {
        initialAmount: 'Aporte Inicial', monthlyContribution: 'Aporte Mensal', years: 'Prazo',
        annualRate: 'Taxa Anual', futureValue: 'Valor Futuro', totalInvested: 'Total Investido',
        totalEarnings: 'Rendimento Total', monthlyIncome: 'Renda Mensal Desejada',
        desiredAge: 'Idade Desejada', currentAge: 'Idade Atual', currentSavings: 'Patrimônio Atual',
        cdiRate: 'Taxa CDI', strategicRate: 'Taxa Estratégica', cdiResult: 'Resultado CDI',
        strategicResult: 'Resultado Estratégico', difference: 'Diferença',
        retirementAge: 'Idade de Aposentadoria', currentPatrimony: 'Patrimônio Atual',
        requiredPatrimony: 'Patrimônio Necessário', futurePatrimonyWithoutContribution: 'Patrimônio Futuro (sem aportes)',
        monthlyContributionNeeded: 'Aporte Mensal Necessário',
        cdiFutureValue: 'Valor Futuro (CDI)', strategicFutureValue: 'Valor Futuro (Estratégico)',
        percentageGain: 'Ganho Adicional',
      };
      const moneyFields = ['initialAmount', 'monthlyContribution', 'futureValue', 'totalInvested', 'totalEarnings', 'monthlyIncome', 'currentSavings', 'cdiResult', 'strategicResult', 'difference', 'currentPatrimony', 'requiredPatrimony', 'futurePatrimonyWithoutContribution', 'monthlyContributionNeeded', 'cdiFutureValue', 'strategicFutureValue'];
      const rateFields = ['annualRate', 'cdiRate', 'strategicRate'];
      const percentFields = ['percentageGain'];
      const yearFields = ['years'];
      const ageFields = ['desiredAge', 'currentAge', 'retirementAge'];
      const rows = Object.entries(d).filter(([_, v]) => v != null).map(([key, val]) => {
        const label = fieldLabels[key] || key;
        let display: string;
        if (moneyFields.includes(key)) display = fmt(val as number);
        else if (rateFields.includes(key)) display = pctAa(val as number);
        else if (percentFields.includes(key)) display = pct(val as number);
        else if (yearFields.includes(key)) display = val + ' anos';
        else if (ageFields.includes(key)) display = val + ' anos';
        else display = String(val);
        return `<tr>
          <td style="padding: 8px 12px; border-bottom: 1px solid #eee; font-weight: bold; color: #555;">${label}</td>
          <td style="padding: 8px 12px; border-bottom: 1px solid #eee; color: #0A2A28; font-weight: 600;">${display}</td>
        </tr>`;
      }).join('');
      return `<table style="width: 100%; border-collapse: collapse;">${rows}</table>`;
    };

    await client.emails.send({
      from: fromEmail,
      to: 'leonardo@leonardodesousa.com.br',
      subject: `🧮 Nova Simulação: ${lead.name} — ${typeLabel}`,
      html: notificationEmailWrapper('Novo Lead de Calculadora', `
        <h2 style="color: #0A2A28; margin-top: 0;">Dados do Lead</h2>
        <table style="width: 100%; border-collapse: collapse;">
          <tr><td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">Nome:</td><td style="padding: 10px; border-bottom: 1px solid #ddd;">${lead.name}</td></tr>
          <tr><td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">Email:</td><td style="padding: 10px; border-bottom: 1px solid #ddd;">${lead.email}</td></tr>
          <tr><td style="padding: 10px; font-weight: bold;">Calculadora:</td><td style="padding: 10px;">${typeLabel}</td></tr>
        </table>
        ${lead.simulationData ? `<div style="margin-top: 20px; padding: 20px; background: #fff; border: 1px solid #ddd; border-radius: 8px;">
          <h3 style="color: #0A2A28; margin: 0 0 12px; font-size: 15px;">Dados da Simulação</h3>
          ${formatSimData(lead.simulationData)}
        </div>` : ''}
      `)
    });

    await client.emails.send({
      from: fromEmail,
      to: lead.email,
      subject: `Sua simulação: ${typeLabel}`,
      html: leadEmailWrapper(`
        <h1 style="color: #0A2A28; font-size: 22px; font-weight: 700; margin: 0 0 8px;">
          Olá, ${lead.name.split(' ')[0]}! 👋
        </h1>
        <p style="color: #666; font-size: 15px; line-height: 1.6; margin: 0 0 24px;">
          Confira os resultados da sua simulação no <strong>${typeLabel}</strong>:
        </p>
        ${lead.simulationData ? `
        <div style="background: #f8faf9; border: 1px solid #e5ebe8; border-radius: 12px; padding: 24px; margin-bottom: 24px;">
          <h3 style="color: #0A2A28; font-size: 15px; font-weight: 700; margin: 0 0 16px;">Resultado da Simulação</h3>
          ${formatSimData(lead.simulationData)}
        </div>` : ''}
        <p style="color: #888; font-size: 13px; line-height: 1.5; margin: 0 0 8px;">
          <em>Nota: Esta simulação é uma projeção baseada nos dados informados e não constitui recomendação de investimento.</em>
        </p>
        ${ctaBlock(
          'Quer uma análise personalizada?',
          'Uma simulação é um bom começo, mas cada caso é único. Agende uma conversa e descubra a estratégia ideal para o seu perfil.',
          'Agendar Reunião Gratuita →',
          'https://leonardodesousa.com.br/'
        )}
      `)
    });

    console.log('Emails de calculadora enviados com sucesso');
    return true;
  } catch (error) {
    console.error('Erro ao enviar email de calculadora:', error);
    return false;
  }
}

export async function sendDiagnosticoLeadEmail(lead: {
  name: string;
  email: string;
  phone?: string | null;
  scoreTotal: number;
  scoreLiquidez: number;
  scoreProtecao: number;
  scoreInvestimentos: number;
  scoreAposentadoria: number;
  scoreSucessao: number;
  classification: string;
}) {
  try {
    const { client, fromEmail } = getResendClient();
    const scoreBar = (label: string, score: number) => {
      const color = score >= 80 ? '#28bd76' : score >= 50 ? '#f59e0b' : '#ef4444';
      return `<tr>
        <td style="padding: 6px 10px; font-weight: bold; width: 140px;">${label}:</td>
        <td style="padding: 6px 10px;">
          <div style="display: inline-block; width: ${score}%; max-width: 200px; height: 16px; background: ${color}; border-radius: 8px; vertical-align: middle;"></div>
          <span style="margin-left: 8px; font-weight: bold; color: ${color};">${score}/100</span>
        </td>
      </tr>`;
    };
    const scoreRow = (label: string, score: number) => {
      const color = score >= 80 ? '#28bd76' : score >= 50 ? '#f59e0b' : '#ef4444';
      const emoji = score >= 80 ? '✅' : score >= 50 ? '⚠️' : '🔴';
      return `<tr>
        <td style="padding: 10px 12px; border-bottom: 1px solid #eee; font-weight: bold; color: #555;">${emoji} ${label}</td>
        <td style="padding: 10px 12px; border-bottom: 1px solid #eee; color: ${color}; font-weight: 700; text-align: right;">${score}/100</td>
      </tr>`;
    };

    await client.emails.send({
      from: fromEmail,
      to: 'leonardo@leonardodesousa.com.br',
      subject: `🏥 Novo Diagnóstico: ${lead.name} — ${lead.classification} (${lead.scoreTotal}/500)`,
      html: notificationEmailWrapper('Novo Lead de Diagnóstico V.I.D.A.', `
        <h2 style="color: #0A2A28; margin-top: 0;">Dados do Lead</h2>
        <table style="width: 100%; border-collapse: collapse;">
          <tr><td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">Nome:</td><td style="padding: 10px; border-bottom: 1px solid #ddd;">${lead.name}</td></tr>
          <tr><td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">Email:</td><td style="padding: 10px; border-bottom: 1px solid #ddd;">${lead.email}</td></tr>
          ${lead.phone ? `<tr><td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">Telefone:</td><td style="padding: 10px; border-bottom: 1px solid #ddd;">${lead.phone}</td></tr>` : ''}
          <tr><td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">Classificação:</td><td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">${lead.classification}</td></tr>
          <tr><td style="padding: 10px; font-weight: bold;">Score Total:</td><td style="padding: 10px; font-weight: bold;">${lead.scoreTotal}/500</td></tr>
        </table>
        <h3 style="color: #0A2A28; margin: 20px 0 10px;">Scores por Área</h3>
        <table style="width: 100%; border-collapse: collapse;">
          ${scoreBar('Liquidez', lead.scoreLiquidez)}
          ${scoreBar('Proteção', lead.scoreProtecao)}
          ${scoreBar('Investimentos', lead.scoreInvestimentos)}
          ${scoreBar('Aposentadoria', lead.scoreAposentadoria)}
          ${scoreBar('Sucessão', lead.scoreSucessao)}
        </table>
        ${lead.phone ? `<div style="margin-top: 20px; padding: 15px; background: #28bd76; border-radius: 8px; text-align: center;">
          <a href="https://wa.me/55${lead.phone.replace(/\D/g, '')}" style="color: white; text-decoration: none; font-weight: bold;">📱 Contatar via WhatsApp</a>
        </div>` : ''}
      `)
    });

    await client.emails.send({
      from: fromEmail,
      to: lead.email,
      subject: `Seu Diagnóstico V.I.D.A.: ${lead.classification}`,
      html: leadEmailWrapper(`
        <h1 style="color: #0A2A28; font-size: 22px; font-weight: 700; margin: 0 0 8px;">
          Olá, ${lead.name.split(' ')[0]}! 👋
        </h1>
        <p style="color: #666; font-size: 15px; line-height: 1.6; margin: 0 0 24px;">
          Seu Diagnóstico V.I.D.A. está pronto. Confira o resultado das 5 áreas da sua vida financeira:
        </p>
        <div style="background: #f8faf9; border: 1px solid #e5ebe8; border-radius: 12px; padding: 24px; margin-bottom: 24px;">
          <div style="text-align: center; margin-bottom: 20px;">
            <div style="font-size: 14px; color: #999; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 4px;">Classificação Geral</div>
            <div style="font-size: 24px; font-weight: 700; color: #0A2A28;">${lead.classification}</div>
            <div style="font-size: 16px; color: #28bd76; font-weight: 600;">${lead.scoreTotal}/500 pontos</div>
          </div>
          <table style="width: 100%; border-collapse: collapse;">
            ${scoreRow('Liquidez', lead.scoreLiquidez)}
            ${scoreRow('Proteção', lead.scoreProtecao)}
            ${scoreRow('Investimentos', lead.scoreInvestimentos)}
            ${scoreRow('Aposentadoria', lead.scoreAposentadoria)}
            ${scoreRow('Sucessão', lead.scoreSucessao)}
          </table>
        </div>
        ${ctaBlock(
          'Quer transformar este diagnóstico em um plano de ação?',
          'Agende uma reunião confidencial e vamos construir juntos a estratégia para fortalecer cada área da sua vida financeira.',
          'Agendar Reunião Gratuita →',
          'https://leonardodesousa.com.br/'
        )}
      `)
    });

    console.log('Emails de diagnóstico enviados com sucesso');
    return true;
  } catch (error) {
    console.error('Erro ao enviar email de diagnóstico:', error);
    return false;
  }
}

export async function sendQuizLeadEmail(lead: {
  name: string;
  email: string;
  scoreTotal: number;
  profile: string;
}) {
  try {
    const { client, fromEmail } = getResendClient();

    await client.emails.send({
      from: fromEmail,
      to: 'leonardo@leonardodesousa.com.br',
      subject: `🎯 Novo Quiz: ${lead.name} — Perfil ${lead.profile} (${lead.scoreTotal}pts)`,
      html: notificationEmailWrapper('Novo Lead de Quiz de Perfil', `
        <h2 style="color: #0A2A28; margin-top: 0;">Dados do Lead</h2>
        <table style="width: 100%; border-collapse: collapse;">
          <tr><td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">Nome:</td><td style="padding: 10px; border-bottom: 1px solid #ddd;">${lead.name}</td></tr>
          <tr><td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">Email:</td><td style="padding: 10px; border-bottom: 1px solid #ddd;">${lead.email}</td></tr>
          <tr><td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">Perfil:</td><td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">${lead.profile}</td></tr>
          <tr><td style="padding: 10px; font-weight: bold;">Score:</td><td style="padding: 10px;">${lead.scoreTotal} pontos</td></tr>
        </table>
      `)
    });

    await client.emails.send({
      from: fromEmail,
      to: lead.email,
      subject: `Seu perfil de investidor: ${lead.profile}`,
      html: leadEmailWrapper(`
        <h1 style="color: #0A2A28; font-size: 22px; font-weight: 700; margin: 0 0 8px;">
          Olá, ${lead.name.split(' ')[0]}! 👋
        </h1>
        <p style="color: #666; font-size: 15px; line-height: 1.6; margin: 0 0 24px;">
          O resultado do seu Quiz de Perfil de Investidor está pronto:
        </p>
        <div style="background: #f8faf9; border: 1px solid #e5ebe8; border-radius: 12px; padding: 24px; margin-bottom: 24px; text-align: center;">
          <div style="font-size: 14px; color: #999; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 8px;">Seu Perfil</div>
          <div style="font-size: 28px; font-weight: 700; color: #0A2A28; margin-bottom: 4px;">${lead.profile}</div>
          <div style="font-size: 16px; color: #28bd76; font-weight: 600;">${lead.scoreTotal} pontos</div>
        </div>
        <p style="color: #666; font-size: 14px; line-height: 1.6; margin: 0 0 8px;">
          Este resultado é um ponto de partida. A alocação ideal depende de fatores que só uma análise personalizada pode revelar — como objetivos de vida, estrutura patrimonial e planejamento tributário.
        </p>
        ${ctaBlock(
          'Quer descobrir a alocação ideal para o seu perfil?',
          'Agende uma análise personalizada e vamos construir juntos uma carteira alinhada aos seus objetivos.',
          'Agendar Análise Personalizada →',
          'https://leonardodesousa.com.br/'
        )}
      `)
    });

    console.log('Emails de quiz enviados com sucesso');
    return true;
  } catch (error) {
    console.error('Erro ao enviar email de quiz:', error);
    return false;
  }
}

export async function sendMaterialEmails(lead: {
  name: string;
  email: string;
  materialId?: string | null;
  materialTitle: string;
  materialDescription: string;
  materialFormat: string;
  materialPages: string;
  materialFileName: string;
}) {
  try {
    const { client, fromEmail } = getResendClient();
    
    const downloadUrl = `https://leonardodesousa.com.br/attached_assets/${lead.materialFileName}`;
    
    await client.emails.send({
      from: fromEmail,
      to: 'leonardo@leonardodesousa.com.br',
      subject: `📚 Novo Download de Material: ${lead.name}`,
      html: notificationEmailWrapper('Novo Lead de Material', `
        <h2 style="color: #0A2A28; margin-top: 0;">Dados do Lead</h2>
        <table style="width: 100%; border-collapse: collapse;">
          <tr><td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">Nome:</td><td style="padding: 10px; border-bottom: 1px solid #ddd;">${lead.name}</td></tr>
          <tr><td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">Email:</td><td style="padding: 10px; border-bottom: 1px solid #ddd;">${lead.email}</td></tr>
          <tr><td style="padding: 10px; font-weight: bold;">Material:</td><td style="padding: 10px;">${lead.materialTitle}</td></tr>
        </table>
      `)
    });
    
    await client.emails.send({
      from: fromEmail,
      to: lead.email,
      subject: `Seu material gratuito: ${lead.materialTitle}`,
      html: leadEmailWrapper(`
        <h1 style="color: #0A2A28; font-size: 22px; font-weight: 700; margin: 0 0 8px;">
          Olá, ${lead.name.split(' ')[0]}! 👋
        </h1>
        <p style="color: #666; font-size: 15px; line-height: 1.6; margin: 0 0 28px;">
          Seu material gratuito está pronto para download.
        </p>
        <div style="background: #f8faf9; border: 1px solid #e5ebe8; border-radius: 12px; padding: 24px; margin-bottom: 28px;">
          <table cellpadding="0" cellspacing="0" border="0" width="100%"><tr>
            <td width="64" valign="top" style="padding-right: 16px;">
              <div style="width: 48px; height: 48px; background: rgba(16,185,129,0.1); border-radius: 12px; text-align: center; line-height: 48px;">
                <span style="font-size: 24px;">📋</span>
              </div>
            </td>
            <td valign="top">
              <div style="font-size: 11px; color: #999; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 4px;">
                ${lead.materialFormat} · ${lead.materialPages}
              </div>
              <div style="color: #0A2A28; font-size: 17px; font-weight: 700; margin: 0 0 6px; line-height: 1.3;">
                ${lead.materialTitle}
              </div>
              <div style="color: #888; font-size: 13px; margin: 0; line-height: 1.5;">
                ${lead.materialDescription}
              </div>
            </td>
          </tr></table>
        </div>
        <div style="text-align: center; margin-bottom: 32px;">
          <a href="${downloadUrl}" 
             style="display: inline-block; background: #28bd76; color: #ffffff; text-decoration: none; font-weight: 700; font-size: 16px; padding: 14px 40px; border-radius: 8px; letter-spacing: 0.3px;">
            ⬇️ Baixar Material
          </a>
        </div>
        <div style="border-top: 1px solid #eee; margin: 0 0 28px;"></div>
        ${ctaBlock(
          'Quer ir além do material?',
          'Faça o Diagnóstico V.I.D.A. gratuito e descubra como estão as 5 áreas da sua vida financeira — com um plano personalizado.',
          'Fazer Diagnóstico Gratuito →',
          'https://leonardodesousa.com.br/diagnostico'
        )}
      `)
    });
    
    console.log(`Emails de material "${lead.materialTitle}" enviados para ${lead.email}`);
    return true;
  } catch (error: any) {
    console.error('Erro ao enviar emails de material:', error?.message || error);
    return false;
  }
}
