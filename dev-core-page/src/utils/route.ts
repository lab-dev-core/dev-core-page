export async function POST(request: Request): Promise<Response> {
  try {
    const data = await request.json()

    // Construir o corpo do email em HTML
    const emailBody = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: #2563eb; color: white; padding: 20px; border-radius: 8px 8px 0 0; }
            .content { background: #f8fafc; padding: 20px; border: 1px solid #e2e8f0; }
            .field { margin-bottom: 15px; }
            .label { font-weight: bold; color: #475569; }
            .value { margin-top: 5px; padding: 10px; background: white; border-radius: 4px; }
            .footer { margin-top: 20px; padding: 15px; background: #f1f5f9; border-radius: 0 0 8px 8px; font-size: 12px; color: #64748b; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h2>Nova Solicitação de Orçamento</h2>
              <p style="margin: 0;">Recebida em ${data.timestamp}</p>
            </div>
            
            <div class="content">
              <div class="field">
                <div class="label">Nome Completo:</div>
                <div class="value">${data.name}</div>
              </div>
              
              <div class="field">
                <div class="label">E-mail:</div>
                <div class="value"><a href="mailto:${data.email}">${data.email}</a></div>
              </div>
              
              <div class="field">
                <div class="label">WhatsApp:</div>
                <div class="value"><a href="https://wa.me/${data.whatsapp.replace(/\D/g, "")}">${data.whatsapp}</a></div>
              </div>
              
              <div class="field">
                <div class="label">Tipo de Projeto:</div>
                <div class="value">${data.projectType}</div>
              </div>
              
              <div class="field">
                <div class="label">Orçamento Estimado:</div>
                <div class="value">${data.budget}</div>
              </div>
              
              <div class="field">
                <div class="label">Prazo Desejado:</div>
                <div class="value">${data.deadline}</div>
              </div>
              
              <div class="field">
                <div class="label">Descrição do Projeto:</div>
                <div class="value">${data.description}</div>
              </div>
              
              ${
                data.fileName
                  ? `
              <div class="field">
                <div class="label">Arquivo Anexado:</div>
                <div class="value">${data.fileName}</div>
              </div>
              `
                  : ""
              }
            </div>
            
            <div class="footer">
              <p>Esta é uma solicitação automática do formulário de orçamento.</p>
              <p>Responda para ${data.email} ou entre em contato via WhatsApp.</p>
            </div>
          </div>
        </body>
      </html>
    `

    // Enviar email usando Resend (serviço da Vercel)
    const resendApiKey = process.env.RESEND_API_KEY

    if (!resendApiKey) {
      console.error("RESEND_API_KEY não configurada")
      return new Response(JSON.stringify({ success: false, error: "Configuração de email não encontrada" }), { status: 500, headers: { "Content-Type": "application/json" } })
    }

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${resendApiKey}`,
      },
      body: JSON.stringify({
        from: "Formulário de Orçamento <onboarding@resend.dev>",
        to: [data.to],
        subject: data.subject,
        html: emailBody,
        reply_to: data.email,
      }),
    })

    const result = await response.json()

    if (!response.ok) {
      console.error("Erro ao enviar email:", result)
      return new Response(JSON.stringify({ success: false, error: result.message || "Erro ao enviar email" }), 
      { status: response.status, headers: { "Content-Type": "application/json" } })

    }

    return new Response(JSON.stringify({ success: true, data: result }), { status: 200, headers: { "Content-Type": "application/json" } })
  } catch (error) {
    console.error("Erro na API de email:", error)
    return new Response(JSON.stringify({ success: false, error: "Erro interno do servidor" }), { status: 500, headers: { "Content-Type": "application/json" } })
  }
}
