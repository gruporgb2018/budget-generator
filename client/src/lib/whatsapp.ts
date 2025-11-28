/**
 * Utilitários para integração com WhatsApp
 */

import { Budget } from '@/types';

/**
 * Formata um número de telefone para o padrão do WhatsApp
 * Aceita: (11) 99999-9999, 11 99999-9999, 11999999999, +5511999999999
 * Retorna: 5511999999999 (formato internacional)
 */
export function formatPhoneForWhatsApp(phone: string): string {
  if (!phone) return '';
  
  // Remove todos os caracteres não numéricos
  const cleaned = phone.replace(/\D/g, '');
  
  // Se não tem código de país, adiciona 55 (Brasil)
  if (cleaned.length === 11) {
    return `55${cleaned}`;
  }
  
  // Se já tem código de país
  if (cleaned.startsWith('55')) {
    return cleaned;
  }
  
  // Fallback: adiciona 55
  return `55${cleaned}`;
}

/**
 * Gera mensagem formatada do orçamento para WhatsApp
 */
export function generateWhatsAppMessage(budget: Budget, companyName: string): string {
  const date = new Date(budget.createdAt);
  const eventDate = new Date(budget.clientData.eventDate);
  
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  };

  // Agrupar itens por categoria
  const itemsByCategory: Record<string, typeof budget.selectedItems> = {};
  budget.selectedItems.forEach((item) => {
    if (!itemsByCategory[item.category]) {
      itemsByCategory[item.category] = [];
    }
    itemsByCategory[item.category].push(item);
  });

  const categoryLabels: Record<string, string> = {
    entrada: '🥗 Entradas',
    prato_principal: '🍽️ Prato Principal',
    sobremesa: '🍰 Sobremesa',
    bebida: '🥤 Bebidas',
    special_line: '⭐ Special Line',
    extra: '➕ Extras',
    fixo: '📌 Itens Fixos',
    equipe: '👥 Equipe',
  };

  let message = `*ORÇAMENTO - ${companyName}*\n\n`;
  message += `📋 *Dados do Cliente*\n`;
  message += `Nome: ${budget.clientData.name}\n`;
  message += `Tipo de Evento: ${budget.clientData.eventType}\n`;
  message += `Data do Evento: ${formatDate(eventDate)}\n`;
  message += `Convidados: ${budget.clientData.guestCount}\n`;
  message += `Local: ${budget.clientData.location}\n\n`;

  message += `📝 *Itens Selecionados*\n`;
  Object.entries(itemsByCategory).forEach(([category, items]) => {
    message += `\n${categoryLabels[category] || category}:\n`;
    items.forEach((item) => {
      message += `  • ${item.name} (${item.quantity} convidados)\n`;
    });
  });

  message += `\n💰 *Resumo Financeiro*\n`;
  message += `Subtotal: ${formatCurrency(budget.subtotal)}\n`;
  
  if (budget.discountAmount && budget.discountAmount > 0) {
    message += `Desconto: -${formatCurrency(budget.discountAmount)}\n`;
  }
  
  message += `Lucro: ${formatCurrency(budget.profitAmount)}\n`;
  message += `*Total: ${formatCurrency(budget.total)}*\n\n`;

  message += `📅 Orçamento gerado em: ${formatDate(date)}\n`;
  message += `\nPara mais detalhes, acesse o PDF do orçamento.`;

  return message;
}

/**
 * Gera link do WhatsApp Web para enviar mensagem
 */
export function generateWhatsAppLink(phoneNumber: string, message: string): string {
  const formattedPhone = formatPhoneForWhatsApp(phoneNumber);
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${formattedPhone}?text=${encodedMessage}`;
}

/**
 * Copia texto para clipboard
 */
export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (err) {
    console.error('Erro ao copiar para clipboard:', err);
    return false;
  }
}

/**
 * Abre WhatsApp Web em nova aba
 */
export function openWhatsAppWeb(phoneNumber: string, message: string): void {
  const link = generateWhatsAppLink(phoneNumber, message);
  window.open(link, '_blank');
}

/**
 * Valida número de telefone brasileiro
 */
export function isValidBrazilianPhone(phone: string): boolean {
  if (!phone) return false;
  
  const cleaned = phone.replace(/\D/g, '');
  
  // Telefone com código de país
  if (cleaned.startsWith('55')) {
    return cleaned.length === 13; // 55 + 11 dígitos
  }
  
  // Telefone sem código de país
  return cleaned.length === 11; // 11 dígitos (DDD + número)
}
