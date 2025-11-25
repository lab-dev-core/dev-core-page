interface FormData {
  name: string;
  email: string;
  whatsapp: string;
  projectType: string;
  budget: string;
  deadline: string;
  description: string;
}

const WHATSAPP_NUMBER = '5547988632053';
const EMAIL = 'gvitordasilva@gmail.com';
const BRAND_NAME = 'DevCore';

export function generateWhatsAppLink(formData: FormData): string {
  let message = `Olá, ${BRAND_NAME}!`;

  if (formData.name) {
    message += ` Me chamo ${formData.name}.`;
  }

  if (formData.projectType) {
    message += `\nTipo de projeto: ${formData.projectType}.`;
  }

  if (formData.budget) {
    message += `\nOrçamento estimado: ${formData.budget}.`;
  }

  if (formData.deadline) {
    message += `\nPrazo: ${formData.deadline}.`;
  }

  if (formData.description) {
    const shortDesc = formData.description.substring(0, 100);
    message += `\nResumo: ${shortDesc}${formData.description.length > 100 ? '...' : ''}`;
  }

  if (!formData.name && !formData.projectType) {
    message += ' Gostaria de solicitar um orçamento.';
  } else {
    message += '\nPodemos conversar?';
  }

  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
}

export function generateEmailLink(formData: FormData): string {
  const subject = 'Solicitação de Orçamento';

  let body = `Olá,\n\n`;

  if (formData.name) {
    body += `Nome: ${formData.name}\n`;
  }

  if (formData.email) {
    body += `E-mail: ${formData.email}\n`;
  }

  if (formData.whatsapp) {
    body += `WhatsApp: ${formData.whatsapp}\n`;
  }

  if (formData.projectType) {
    body += `Tipo de projeto: ${formData.projectType}\n`;
  }

  if (formData.budget) {
    body += `Orçamento estimado: ${formData.budget}\n`;
  }

  if (formData.deadline) {
    body += `Prazo desejado: ${formData.deadline}\n`;
  }

  if (formData.description) {
    body += `\nDescrição:\n${formData.description}\n`;
  }

  if (!formData.name && !formData.projectType) {
    body = 'Olá, gostaria de solicitar um orçamento para desenvolvimento de software.';
  }

  const encodedSubject = encodeURIComponent(subject);
  const encodedBody = encodeURIComponent(body);

  return `mailto:${EMAIL}?subject=${encodedSubject}&body=${encodedBody}`;
}
