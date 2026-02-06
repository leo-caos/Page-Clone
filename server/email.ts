// Resend email integration - Never cache client (tokens expire)
import { Resend } from 'resend';

async function getResendClient() {
  const hostname = process.env.REPLIT_CONNECTORS_HOSTNAME;
  const xReplitToken = process.env.REPL_IDENTITY 
    ? 'repl ' + process.env.REPL_IDENTITY 
    : process.env.WEB_REPL_RENEWAL 
    ? 'depl ' + process.env.WEB_REPL_RENEWAL 
    : null;

  if (!xReplitToken) {
    throw new Error('X_REPLIT_TOKEN not found');
  }

  const rawResponse = await fetch(
    'https://' + hostname + '/api/v2/connection?include_secrets=true&connector_names=resend',
    {
      headers: {
        'Accept': 'application/json',
        'X_REPLIT_TOKEN': xReplitToken
      }
    }
  );
  const responseData = await rawResponse.json();
  console.log('[Email Debug] Connector full response:', JSON.stringify(responseData, null, 2));
  
  const connectionSettings = responseData.items?.[0];
  
  if (!connectionSettings || (!connectionSettings.settings?.api_key)) {
    console.error('[Email Debug] Connection settings:', JSON.stringify(connectionSettings ? Object.keys(connectionSettings) : null));
    console.error('[Email Debug] Settings keys:', connectionSettings?.settings ? JSON.stringify(Object.keys(connectionSettings.settings)) : 'none');
    throw new Error('Resend not connected');
  }
  
  const apiKey = connectionSettings.settings.api_key;
  const fromEmail = connectionSettings.settings.from_email;
  console.log('[Email Debug] API key prefix:', apiKey?.substring(0, 8) + '...');
  console.log('[Email Debug] From email:', fromEmail);
  
  return {
    client: new Resend(apiKey),
    fromEmail
  };
}

export async function sendSchedulingLeadEmail(lead: {
  name: string;
  email: string;
  phone: string;
  patrimony: string;
  objective: string;
}) {
  try {
    const { client, fromEmail } = await getResendClient();
    
    await client.emails.send({
      from: fromEmail,
      to: 'leonardo@leonardodesousa.com.br',
      subject: `🗓️ Novo Agendamento: ${lead.name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: #0A2A28; padding: 20px; text-align: center;">
            <h1 style="color: #28bd76; margin: 0;">Novo Lead de Agendamento</h1>
          </div>
          <div style="padding: 30px; background: #f9f9f9;">
            <h2 style="color: #0A2A28; margin-top: 0;">Dados do Lead</h2>
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">Nome:</td>
                <td style="padding: 10px; border-bottom: 1px solid #ddd;">${lead.name}</td>
              </tr>
              <tr>
                <td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">Email:</td>
                <td style="padding: 10px; border-bottom: 1px solid #ddd;">${lead.email}</td>
              </tr>
              <tr>
                <td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">Telefone:</td>
                <td style="padding: 10px; border-bottom: 1px solid #ddd;">${lead.phone}</td>
              </tr>
              <tr>
                <td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">Patrimônio:</td>
                <td style="padding: 10px; border-bottom: 1px solid #ddd;">${lead.patrimony}</td>
              </tr>
              <tr>
                <td style="padding: 10px; font-weight: bold;">Objetivo:</td>
                <td style="padding: 10px;">${lead.objective || 'Não informado'}</td>
              </tr>
            </table>
            <div style="margin-top: 20px; padding: 15px; background: #28bd76; border-radius: 8px; text-align: center;">
              <a href="https://wa.me/55${lead.phone.replace(/\D/g, '')}" style="color: white; text-decoration: none; font-weight: bold;">
                📱 Contatar via WhatsApp
              </a>
            </div>
          </div>
          <div style="padding: 15px; background: #0A2A28; text-align: center;">
            <p style="color: #888; margin: 0; font-size: 12px;">Leonardo Sousa - Consultoria Financeira</p>
          </div>
        </div>
      `
    });
    
    console.log('Email de agendamento enviado com sucesso');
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
    const { client, fromEmail } = await getResendClient();
    
    await client.emails.send({
      from: fromEmail,
      to: 'leonardo@leonardodesousa.com.br',
      subject: `📚 Novo Download de Material: ${lead.name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: #0A2A28; padding: 20px; text-align: center;">
            <h1 style="color: #28bd76; margin: 0;">Novo Lead de Material</h1>
          </div>
          <div style="padding: 30px; background: #f9f9f9;">
            <h2 style="color: #0A2A28; margin-top: 0;">Dados do Lead</h2>
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">Nome:</td>
                <td style="padding: 10px; border-bottom: 1px solid #ddd;">${lead.name}</td>
              </tr>
              <tr>
                <td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">Email:</td>
                <td style="padding: 10px; border-bottom: 1px solid #ddd;">${lead.email}</td>
              </tr>
              <tr>
                <td style="padding: 10px; font-weight: bold;">Material:</td>
                <td style="padding: 10px;">${lead.materialTitle || 'Não informado'}</td>
              </tr>
            </table>
          </div>
          <div style="padding: 15px; background: #0A2A28; text-align: center;">
            <p style="color: #888; margin: 0; font-size: 12px;">Leonardo Sousa - Consultoria Financeira</p>
          </div>
        </div>
      `
    });
    
    console.log('Email de notificação de material enviado com sucesso');
    return true;
  } catch (error) {
    console.error('Erro ao enviar email de notificação de material:', error);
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
    const { client, fromEmail } = await getResendClient();
    
    const downloadUrl = `https://leonardodesousa.com.br/attached_assets/${lead.materialFileName}`;
    
    const notificationResult = await client.emails.send({
      from: fromEmail,
      to: 'leonardo@leonardodesousa.com.br',
      subject: `📚 Novo Download de Material: ${lead.name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: #0A2A28; padding: 20px; text-align: center;">
            <h1 style="color: #28bd76; margin: 0;">Novo Lead de Material</h1>
          </div>
          <div style="padding: 30px; background: #f9f9f9;">
            <h2 style="color: #0A2A28; margin-top: 0;">Dados do Lead</h2>
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">Nome:</td>
                <td style="padding: 10px; border-bottom: 1px solid #ddd;">${lead.name}</td>
              </tr>
              <tr>
                <td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">Email:</td>
                <td style="padding: 10px; border-bottom: 1px solid #ddd;">${lead.email}</td>
              </tr>
              <tr>
                <td style="padding: 10px; font-weight: bold;">Material:</td>
                <td style="padding: 10px;">${lead.materialTitle}</td>
              </tr>
            </table>
          </div>
          <div style="padding: 15px; background: #0A2A28; text-align: center;">
            <p style="color: #888; margin: 0; font-size: 12px;">Leonardo Sousa - Consultoria Financeira</p>
          </div>
        </div>
      `
    });
    console.log('Email de notificação enviado:', JSON.stringify(notificationResult));
    
    const result = await client.emails.send({
      from: fromEmail,
      to: lead.email,
      subject: `📚 Seu material gratuito: ${lead.materialTitle}`,
      html: `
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

    <div style="background: linear-gradient(135deg, #0A2A28, #133331); border-radius: 12px; padding: 28px; text-align: center;">
      <h3 style="color: #ffffff; font-size: 17px; font-weight: 700; margin: 0 0 8px;">
        Quer ir além do material?
      </h3>
      <p style="color: rgba(255,255,255,0.7); font-size: 14px; line-height: 1.5; margin: 0 0 20px;">
        Faça o Diagnóstico V.I.D.A. gratuito e descubra como estão as 5 áreas da sua vida financeira — com um plano personalizado.
      </p>
      <a href="https://leonardodesousa.com.br/diagnostico" 
         style="display: inline-block; background: rgba(40,189,118,0.15); color: #28bd76; text-decoration: none; font-weight: 700; font-size: 14px; padding: 12px 28px; border-radius: 8px; border: 1px solid rgba(40,189,118,0.3);">
        Fazer Diagnóstico Gratuito →
      </a>
    </div>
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
        Você recebeu este e-mail porque solicitou o download de um material gratuito em leonardodesousa.com.br
      </p>
    </div>
  </div>
</div>
      `
    });
    
    console.log(`[Email Debug] Resend response:`, JSON.stringify(result));
    console.log(`Email de material "${lead.materialTitle}" enviado para ${lead.email}`);
    return true;
  } catch (error: any) {
    console.error('[Email Debug] Erro completo ao enviar email para usuário:', error?.message || error, JSON.stringify(error));
    return false;
  }
}
