// Resend email integration
import { Resend } from 'resend';

let connectionSettings: any;

async function getCredentials() {
  const hostname = process.env.REPLIT_CONNECTORS_HOSTNAME;
  const xReplitToken = process.env.REPL_IDENTITY 
    ? 'repl ' + process.env.REPL_IDENTITY 
    : process.env.WEB_REPL_RENEWAL 
    ? 'depl ' + process.env.WEB_REPL_RENEWAL 
    : null;

  if (!xReplitToken) {
    throw new Error('X_REPLIT_TOKEN not found');
  }

  connectionSettings = await fetch(
    'https://' + hostname + '/api/v2/connection?include_secrets=true&connector_names=resend',
    {
      headers: {
        'Accept': 'application/json',
        'X_REPLIT_TOKEN': xReplitToken
      }
    }
  ).then(res => res.json()).then(data => data.items?.[0]);

  if (!connectionSettings || (!connectionSettings.settings.api_key)) {
    throw new Error('Resend not connected');
  }
  return {
    apiKey: connectionSettings.settings.api_key, 
    fromEmail: connectionSettings.settings.from_email
  };
}

async function getResendClient() {
  const { apiKey, fromEmail } = await getCredentials();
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
                <td style="padding: 10px; font-weight: bold;">Email:</td>
                <td style="padding: 10px;">${lead.email}</td>
              </tr>
            </table>
            <p style="margin-top: 20px; color: #666;">
              Este lead baixou o material "7 Erros que Destroem o Patrimônio de Alta Renda".
            </p>
          </div>
          <div style="padding: 15px; background: #0A2A28; text-align: center;">
            <p style="color: #888; margin: 0; font-size: 12px;">Leonardo Sousa - Consultoria Financeira</p>
          </div>
        </div>
      `
    });
    
    console.log('Email de material enviado com sucesso');
    return true;
  } catch (error) {
    console.error('Erro ao enviar email de material:', error);
    return false;
  }
}
