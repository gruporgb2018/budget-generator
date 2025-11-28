/**
 * Utilitários para exportação de orçamentos em Excel
 */

import * as XLSX from 'xlsx';
import { Budget } from '@/types';

export function exportBudgetToExcel(budget: Budget, companyName: string) {
  // Criar workbook
  const workbook = XLSX.utils.book_new();

  // Preparar dados para a planilha
  const worksheetData: any[] = [];

  // Cabeçalho da empresa
  worksheetData.push([companyName]);
  worksheetData.push(['Orçamento para Evento']);
  worksheetData.push([]);

  // Dados do cliente
  worksheetData.push(['DADOS DO CLIENTE']);
  worksheetData.push(['Nome:', budget.clientData.name]);
  worksheetData.push(['Tipo de Evento:', budget.clientData.eventType]);
  worksheetData.push(['Data do Evento:', new Date(budget.clientData.eventDate).toLocaleDateString('pt-BR')]);
  worksheetData.push(['Número de Convidados:', budget.clientData.guestCount]);
  worksheetData.push(['Local:', budget.clientData.location]);
  worksheetData.push([]);

  // Itens por categoria
  const groupedItems = budget.selectedItems.reduce(
    (acc: Record<string, any[]>, item: any) => {
      if (!acc[item.category]) {
        acc[item.category] = [];
      }
      acc[item.category].push(item);
      return acc;
    },
    {}
  );

  const categoryLabels: Record<string, string> = {
    entrada: 'ENTRADAS',
    prato_principal: 'PRATO PRINCIPAL',
    sobremesa: 'SOBREMESA',
    bebida: 'BEBIDAS',
    special_line: 'SPECIAL LINE',
    extra: 'EXTRAS',
    fixo: 'ITENS FIXOS',
    equipe: 'EQUIPE',
  };

  // Adicionar itens por categoria
  Object.entries(groupedItems).forEach(([category, items]: [string, any[]]) => {
    worksheetData.push([categoryLabels[category] || category]);
    worksheetData.push(['Item', 'Unitário', 'Quantidade', 'Subtotal']);

    items.forEach((item) => {
      worksheetData.push([
        item.name,
        `R$ ${item.costPerUnit.toFixed(2)}`,
        item.quantity,
        `R$ ${item.subtotal.toFixed(2)}`,
      ]);
    });

    worksheetData.push([]);
  });

  // Totais
  worksheetData.push(['RESUMO FINANCEIRO']);
  worksheetData.push(['Subtotal:', `R$ ${budget.subtotal.toFixed(2)}`]);

  if (budget.discountAmount && budget.discountAmount > 0) {
    const discountLabel =
      budget.discountType === 'percentage'
        ? `Desconto (${budget.discountValue}%):`
        : 'Desconto (Fixo):';
    worksheetData.push([discountLabel, `R$ ${budget.discountAmount.toFixed(2)}`]);
  }

  worksheetData.push(['Lucro:', `R$ ${budget.profitAmount.toFixed(2)}`]);
  worksheetData.push(['TOTAL:', `R$ ${budget.total.toFixed(2)}`]);
  worksheetData.push([]);

  // Datas
  worksheetData.push(['Data de Criação:', new Date(budget.createdAt).toLocaleDateString('pt-BR')]);
  worksheetData.push(['Última Alteração:', new Date(budget.updatedAt).toLocaleDateString('pt-BR')]);

  // Criar worksheet
  const worksheet = XLSX.utils.aoa_to_sheet(worksheetData);

  // Definir largura das colunas
  worksheet['!cols'] = [
    { wch: 25 },
    { wch: 15 },
    { wch: 12 },
    { wch: 15 },
  ];

  // Adicionar worksheet ao workbook
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Orçamento');

  // Gerar nome do arquivo
  const fileName = `Orcamento_${budget.clientData.name.replace(/\s+/g, '_')}_${new Date(budget.createdAt).toISOString().split('T')[0]}.xlsx`;

  // Salvar arquivo
  XLSX.writeFile(workbook, fileName);
}

export function exportAllBudgetsToExcel(budgets: Budget[], companyName: string) {
  const workbook = XLSX.utils.book_new();

  // Preparar dados para a planilha de resumo
  const summaryData: any[] = [];
  summaryData.push(['RESUMO DE ORÇAMENTOS', companyName]);
  summaryData.push([]);
  summaryData.push(['Cliente', 'Tipo de Evento', 'Data do Evento', 'Convidados', 'Subtotal', 'Desconto', 'Lucro', 'Total', 'Data de Criação']);

  budgets.forEach((budget) => {
    summaryData.push([
      budget.clientData.name,
      budget.clientData.eventType,
      new Date(budget.clientData.eventDate).toLocaleDateString('pt-BR'),
      budget.clientData.guestCount,
      `R$ ${budget.subtotal.toFixed(2)}`,
      budget.discountAmount ? `R$ ${budget.discountAmount.toFixed(2)}` : '-',
      `R$ ${budget.profitAmount.toFixed(2)}`,
      `R$ ${budget.total.toFixed(2)}`,
      new Date(budget.createdAt).toLocaleDateString('pt-BR'),
    ]);
  });

  const worksheet = XLSX.utils.aoa_to_sheet(summaryData);

  // Definir largura das colunas
  worksheet['!cols'] = [
    { wch: 20 },
    { wch: 18 },
    { wch: 15 },
    { wch: 12 },
    { wch: 15 },
    { wch: 15 },
    { wch: 15 },
    { wch: 15 },
    { wch: 15 },
  ];

  XLSX.utils.book_append_sheet(workbook, worksheet, 'Resumo');

  const fileName = `Resumo_Orcamentos_${new Date().toISOString().split('T')[0]}.xlsx`;
  XLSX.writeFile(workbook, fileName);
}
