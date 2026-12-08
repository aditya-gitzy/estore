import type { StockItem, StoreConfig } from '../types/store';

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function buildTelegramMessageLink(ownerHandle: string, text: string): string {
  const cleanHandle = ownerHandle.replace(/^@/, '').trim() || 'SP_OWNER_OP';
  return `https://t.me/${cleanHandle}?text=${encodeURIComponent(text)}`;
}

export function buildWhatsAppLink(phone: string, text: string): string | null {
  const digits = phone.replace(/\D/g, '');
  if (!digits) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

export function buildStockBuyMessage(item: StockItem): string {
  return [
    `Hi SP ACC STORE, I want to buy:`,
    `Account ID: ${item.code}`,
    `Title: ${item.title}`,
    `Listed Price: ${formatINR(item.price_inr)}`,
    `Login Type: ${item.login_type}`,
    `Please share availability and payment details.`,
  ].join('\n');
}

export function getPrimaryContactLink(config: StoreConfig, text: string): {
  url: string;
  label: string;
  channel: 'telegram' | 'whatsapp';
} {
  const wa = buildWhatsAppLink(config.whatsappNumber, text);
  if (wa && !config.telegramOwner) {
    return { url: wa, label: 'Buy on WhatsApp', channel: 'whatsapp' };
  }
  return {
    url: buildTelegramMessageLink(config.telegramOwner, text),
    label: 'Buy on Telegram',
    channel: 'telegram',
  };
}

export function maskSensitiveReviewText(input: string): string {
  // Strip accidental 10-digit phone numbers or UPI IDs from public feedback
  return input
    .replace(/\b[6-9]\d{9}\b/g, '[number hidden]')
    .replace(/\b[\w.-]+@(ok\w+|ybl|upi|ibl|axl|paytm)\b/gi, '[upi hidden]');
}
