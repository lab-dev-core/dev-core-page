# Configuração do Email

Para que o formulário de orçamento envie emails para **gvitordasilva@gmail.com**, siga estes passos:

## 1. Criar conta no Resend (Gratuito)

1. Acesse: https://resend.com/signup
2. Crie uma conta gratuita (100 emails/dia grátis)
3. Verifique seu email

## 2. Obter a API Key

1. Acesse: https://resend.com/api-keys
2. Clique em "Create API Key"
3. Dê um nome (ex: "Formulário Orçamento")
4. Copie a chave gerada (começa com `re_`)

## 3. Configurar no projeto

Adicione a chave no arquivo `.env.local`:

\`\`\`env
RESEND_API_KEY=re_sua_chave_aqui
\`\`\`

## 4. (Opcional) Domínio Personalizado

Para usar um email personalizado (ex: contato@seudominio.com):

1. Acesse: https://resend.com/domains
2. Adicione seu domínio
3. Configure os registros DNS conforme instruído
4. Altere o `from` em `app/api/send-email/route.ts`:
   \`\`\`typescript
   from: 'Orçamentos <contato@seudominio.com>',
   \`\`\`

## 5. Testar

1. Reinicie o servidor de desenvolvimento
2. Preencha e envie o formulário
3. Verifique o email em gvitordasilva@gmail.com

## Troubleshooting

- **Email não chega**: Verifique a pasta de spam
- **Erro 401**: API Key inválida ou não configurada
- **Erro 403**: Verifique se o domínio está verificado (se usar domínio personalizado)
- **Limite atingido**: Plano gratuito tem 100 emails/dia

## Alternativa: EmailJS (sem backend)

Se preferir não usar servidor, pode usar EmailJS no frontend:

1. Crie conta em https://emailjs.com
2. Configure um serviço de email
3. Obtenha suas chaves (Service ID, Template ID, Public Key)
4. Use no formulário substituindo a chamada da API
