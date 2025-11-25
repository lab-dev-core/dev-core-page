interface FormData {
  name: string;
  email: string;
  whatsapp: string;
  projectType: string;
  budget: string;
  deadline: string;
  description: string;
}

interface ValidationResult {
  isValid: boolean;
  errors: Record<string, string>;
}

export function validateForm(data: FormData, consent: boolean): ValidationResult {
  const errors: Record<string, string> = {};

  if (!data.name || data.name.trim().length < 3) {
    errors.name = 'Nome deve ter no mínimo 3 caracteres';
  }

  if (!data.email || !isValidEmail(data.email)) {
    errors.email = 'E-mail inválido';
  }

  if (!data.whatsapp || !isValidPhone(data.whatsapp)) {
    errors.whatsapp = 'Número de WhatsApp inválido';
  }

  if (!data.projectType) {
    errors.projectType = 'Selecione o tipo de projeto';
  }

  if (!data.budget) {
    errors.budget = 'Selecione o orçamento estimado';
  }

  if (!data.deadline) {
    errors.deadline = 'Selecione o prazo desejado';
  }

  if (!data.description || data.description.trim().length < 30) {
    errors.description = 'Descrição deve ter no mínimo 30 caracteres';
  }

  if (!consent) {
    errors.consent = 'Você precisa aceitar o tratamento de dados';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
}

export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export function isValidPhone(phone: string): boolean {
  const digitsOnly = phone.replace(/\D/g, '');
  return digitsOnly.length >= 12 && digitsOnly.length <= 13;
}

export function formatPhoneNumber(phone: string): string {
  const digitsOnly = phone.replace(/\D/g, '');
  return digitsOnly;
}

export function applyPhoneMask(value: string): string {
  const digitsOnly = value.replace(/\D/g, '');

  let formatted = '+55 ';

  if (digitsOnly.length > 2) {
    formatted += '(' + digitsOnly.substring(2, 4);
  }
  if (digitsOnly.length > 4) {
    formatted += ') ' + digitsOnly.substring(4, 9);
  }
  if (digitsOnly.length > 9) {
    formatted += '-' + digitsOnly.substring(9, 13);
  }

  return formatted;
}
