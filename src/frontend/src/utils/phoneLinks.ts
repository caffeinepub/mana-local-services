export function isValidPhone(phone: string): boolean {
  if (!phone || phone.trim().length === 0) return false;
  const cleaned = phone.replace(/\D/g, '');
  return cleaned.length >= 10;
}

export function formatPhoneForTel(phone: string): string {
  const cleaned = phone.replace(/\D/g, '');
  return `tel:+${cleaned}`;
}

export function formatPhoneForWhatsApp(phone: string): string {
  const cleaned = phone.replace(/\D/g, '');
  return `https://wa.me/${cleaned}`;
}
