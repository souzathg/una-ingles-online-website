// Substitua pelo WhatsApp real da Bruna (DDI + DDD + número, apenas dígitos)
export const WHATSAPP_NUMBER = "5511999999999";

export const WHATSAPP_MESSAGES = {
  trial:
    "Oi, Bruna! Vim pelo site da UNA e gostaria de agendar minha aula experimental.",
  evaluation:
    "Oi, Bruna! Vim pelo site da UNA, ainda não sei meu nível de inglês e gostaria de fazer uma avaliação.",
  conversacao:
    "Oi, Bruna! Vim pelo site da UNA e tenho interesse no programa Conversação na Prática. Podemos conversar sobre a aula experimental?",
  carreira:
    "Oi, Bruna! Vim pelo site da UNA e tenho interesse no programa Inglês para Carreira. Podemos conversar sobre a aula experimental?",
  viagensExames:
    "Oi, Bruna! Vim pelo site da UNA e tenho interesse no programa Viagens & Exames. Podemos conversar sobre a aula experimental?",
  methodology:
    "Oi, Bruna! Vim pelo site da UNA e gostaria de conhecer melhor a metodologia e agendar uma aula experimental.",
  contact:
    "Oi, Bruna! Vim pelo site da UNA e gostaria de conversar sobre as aulas de inglês.",
} as const;

export type WhatsAppMessageKey = keyof typeof WHATSAPP_MESSAGES;

export function getWhatsAppUrl(key: WhatsAppMessageKey): string {
  const text = encodeURIComponent(WHATSAPP_MESSAGES[key]);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}
