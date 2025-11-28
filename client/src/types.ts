/**
 * Tipos de dados para o Sistema de Geração de Orçamentos
 */

/**
 * Categorias de itens de orçamento
 */
export type ItemCategory = 
  | 'entrada'
  | 'prato_principal'
  | 'sobremesa'
  | 'bebida'
  | 'special_line'
  | 'materiais_locados'
  | 'fixo'
  | 'equipe';

/**
 * Item de orçamento (catálogo)
 */
export interface BudgetItem {
  id: string;
  category: ItemCategory;
  name: string;
  costPerUnit: number; // Custo unitário (será multiplicado pelo número de convidados)
  multiplier?: number; // Multiplicador de quantidade por pessoa (ex: 8 para salgadinhos, 1 para bolo)
  description?: string;
  createdAt: string;
}

/**
 * Item selecionado em um orçamento
 */
export interface SelectedBudgetItem {
  itemId: string;
  category: ItemCategory;
  name: string;
  costPerUnit: number;
  multiplier?: number; // Multiplicador de quantidade por pessoa
  quantity: number; // Quantidade real = Número de convidados × multiplicador
  subtotal: number; // costPerUnit * quantity
}

/**
 * Dados da empresa (cabeçalho e rodapé)
 */
export interface CompanyData {
  name: string;
  logo: string; // URL ou base64 da logo
  companyInfo: string; // Informações da empresa (até 2 linhas)
  phone: string;
  email: string;
  footerNotes: string; // Observações para o rodapé
  profitMargin: number; // Porcentagem de lucro (ex: 30 para 30%)
  updatedAt: string;
}

/**
 * Dados do cliente para um orçamento
 */
export interface ClientData {
  name: string;
  phone?: string;
  eventType: string;
  eventDate: string;
  guestCount: number;
  location: string;
}

/**
 * Venda realizada (orçamento convertido)
 */
export interface Sale {
  id: string;
  budgetId: string; // ID do orçamento original
  clientData: ClientData;
  selectedItems: SelectedBudgetItem[];
  subtotal: number; // Custo total do evento
  discountType?: 'percentage' | 'fixed';
  discountValue?: number;
  discountAmount?: number;
  profitAmount: number; // Lucro real
  total: number; // Valor total da venda
  convertedAt: string; // Data da conversão em venda
  createdAt: string;
}

/**
 * Orçamento completo
 */
export interface Budget {
  id: string;
  clientData: ClientData;
  selectedItems: SelectedBudgetItem[];
  subtotal: number;
  discountType?: 'percentage' | 'fixed'; // Tipo de desconto
  discountValue?: number; // Valor do desconto
  discountAmount?: number; // Valor calculado do desconto
  profitAmount: number;
  total: number;
  isSold?: boolean; // Se foi convertido em venda
  createdAt: string;
  updatedAt: string;
}

/**
 * Estado da aplicação (persistido em LocalStorage)
 */
export interface AppState {
  company: CompanyData;
  items: BudgetItem[];
  budgets: Budget[];
  sales: Sale[];
  operators: Operator[];
  contracts: Contract[];
  contractBase?: ContractBase;
}


/**
 * Operador para substituição em contratos
 */
export interface Operator {
  code: string; // Ex: "*@1", "*@2"
  name: string; // Nome do operador (ex: "Data do Evento")
  value: string; // Valor a ser substituído
}

/**
 * Contrato
 */
export interface Contract {
  id: string;
  name: string;
  content: string; // Conteúdo do contrato gerado
  operators: Operator[]; // Operadores utilizados
  createdAt: string;
  updatedAt: string;
}

/**
 * Base contratual (arquivo .docx)
 */
export interface ContractBase {
  id: string;
  fileName: string;
  content: string; // Conteúdo do arquivo
  uploadedAt: string;
}
