export const WHATSAPP_NUMBER = '923188188034';
export const WHATSAPP_DISPLAY_NUMBER = '+92 318 8188034';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function openWhatsApp(message: string): void {
  window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
}

export function productInquiryMessage(productName: string): string {
  return `Assalam-o-Alaikum Awan Interior, I am interested in the "${productName}". Please share its price, available colors and customization options.`;
}

export function customizationMessage(productName: string): string {
  return `Assalam-o-Alaikum Awan Interior, I would like to ask about customization options for the "${productName}". Can you share details on fabrics, colors, sizes and pricing?`;
}

export function generalInquiryMessage(): string {
  return "Assalam-o-Alaikum, I would like to know more about Awan Interior's products.";
}

export function customDesignMessage(): string {
  return 'Assalam-o-Alaikum Awan Interior, I would like to discuss a custom furniture design. Can you guide me on the process?';
}

export function homeCustomizationMessage(): string {
  return 'Assalam-o-Alaikum Awan Interior, I am interested in customizing furniture for my home. Can you visit or guide me on how the home customization process works?';
}

export function contactFormMessage(name: string, phone: string, requirement: string, message: string): string {
  return `Assalam-o-Alaikum Awan Interior, I have an inquiry.%0A%0AName: ${name}%0APhone: ${phone}%0ARequirement: ${requirement}%0AMessage: ${message}`;
}
