/**
 * Utilitários para persistência de dados em LocalStorage
 */

import { AppState, Budget, BudgetItem, CompanyData, Sale, Operator } from '@/types';

const STORAGE_KEY = 'budget_generator_app_state';

// Operadores padrão (1-29)
const DEFAULT_OPERATORS: Operator[] = [
  { code: '*@1', name: 'Data do evento', value: '' },
  { code: '*@2', name: 'Horário', value: '' },
  { code: '*@3', name: 'Contratante', value: '' },
  { code: '*@4', name: 'Endereço', value: '' },
  { code: '*@5', name: 'Telefone', value: '' },
  { code: '*@6', name: 'CPF/ CNPJ', value: '' },
  { code: '*@7', name: 'Número de convidados', value: '' },
  { code: '*@8', name: 'Duração do Evento', value: '' },
  { code: '*@9', name: 'Valor total', value: '' },
  { code: '*@10', name: 'Valor Entrada', value: '' },
  { code: '*@11', name: 'Tempo total de locação', value: '' },
  { code: '*@12', name: 'Hora Início da locação', value: '' },
  { code: '*@13', name: 'Data Início da locação', value: '' },
  { code: '*@14', name: 'Hora Término da locação', value: '' },
  { code: '*@15', name: 'Data Término da locação', value: '' },
  { code: '*@16', name: 'Cidade sede', value: '' },
  { code: '*@17', name: 'Data do contrato por extenso', value: '' },
  { code: '*@18', name: 'Local do evento', value: '' },
  { code: '*@19', name: 'Prato Principal', value: '' },
  { code: '*@20', name: 'Prato jantar', value: '' },
  { code: '*@21', name: 'Prato sobremesa', value: '' },
  { code: '*@22', name: 'Sousplat', value: '' },
  { code: '*@23', name: 'Talheres (soma)', value: '' },
  { code: '*@24', name: 'Copo comum', value: '' },
  { code: '*@25', name: 'Copos especiais', value: '' },
  { code: '*@26', name: 'Prato de petiscos', value: '' },
  { code: '*@27', name: 'Ramequim/ finger food recipients', value: '' },
  { code: '*@28', name: 'Gamelas', value: '' },
  { code: '*@29', name: 'Rechaud', value: '' },
];

/**
 * Estado padrão da aplicação
 */
const DEFAULT_STATE: AppState = {
  company: {
    name: 'Sua Empresa',
    logo: '',
    companyInfo: 'Informações da Empresa',
    phone: '(00) 0000-0000',
    email: 'email@empresa.com',
    footerNotes: 'Observações adicionais',
    profitMargin: 30,
    updatedAt: new Date().toISOString(),
  },
  items: [],
  budgets: [],
  sales: [],
  operators: DEFAULT_OPERATORS,
  contracts: [],
};

/**
 * Carrega o estado da aplicação do LocalStorage
 */
export function loadAppState(): AppState {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const state = JSON.parse(stored);
      // Garante que operadores padrão existem
      if (!state.operators || state.operators.length === 0) {
        state.operators = DEFAULT_OPERATORS;
      }
      if (!state.contracts) {
        state.contracts = [];
      }
      return state;
    }
  } catch (error) {
    console.error('Erro ao carregar estado do LocalStorage:', error);
  }
  return DEFAULT_STATE;
}

/**
 * Salva o estado da aplicação no LocalStorage
 */
export function saveAppState(state: AppState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.error('Erro ao salvar estado no LocalStorage:', error);
  }
}

/**
 * Adiciona um novo orçamento
 */
export function addNewBudget(state: AppState, budget: Budget): AppState {
  return {
    ...state,
    budgets: [...state.budgets, budget],
  };
}

/**
 * Atualiza um orçamento existente
 */
export function updateBudget(state: AppState, budgetId: string, updatedBudget: Budget): AppState {
  return {
    ...state,
    budgets: state.budgets.map((b) => (b.id === budgetId ? updatedBudget : b)),
  };
}

/**
 * Deleta um orçamento
 */
export function deleteBudget(state: AppState, budgetId: string): AppState {
  return {
    ...state,
    budgets: state.budgets.filter((b) => b.id !== budgetId),
  };
}

/**
 * Adiciona um novo item ao catálogo
 */
export function addNewItem(state: AppState, item: BudgetItem): AppState {
  return {
    ...state,
    items: [...state.items, item],
  };
}

/**
 * Atualiza um item do catálogo
 */
export function updateItem(state: AppState, itemId: string, updatedItem: BudgetItem): AppState {
  return {
    ...state,
    items: state.items.map((i) => (i.id === itemId ? updatedItem : i)),
  };
}

/**
 * Deleta um item do catálogo
 */
export function deleteItem(state: AppState, itemId: string): AppState {
  return {
    ...state,
    items: state.items.filter((i) => i.id !== itemId),
  };
}

/**
 * Atualiza dados da empresa
 */
export function updateCompanyData(state: AppState, companyData: CompanyData): AppState {
  return {
    ...state,
    company: {
      ...companyData,
      updatedAt: new Date().toISOString(),
    },
  };
}

/**
 * Adiciona uma venda
 */
export function addSale(state: AppState, sale: Sale): AppState {
  return {
    ...state,
    sales: [...state.sales, sale],
  };
}

/**
 * Atualiza uma venda
 */
export function updateSale(state: AppState, saleId: string, updatedSale: Sale): AppState {
  return {
    ...state,
    sales: state.sales.map((s) => (s.id === saleId ? updatedSale : s)),
  };
}

/**
 * Deleta uma venda
 */
export function deleteSale(state: AppState, saleId: string): AppState {
  return {
    ...state,
    sales: state.sales.filter((s) => s.id !== saleId),
  };
}

/**
 * Atualiza um operador
 */
export function updateOperator(state: AppState, code: string, value: string): AppState {
  return {
    ...state,
    operators: state.operators.map((op) => (op.code === code ? { ...op, value } : op)),
  };
}

/**
 * Adiciona um novo operador customizado
 */
export function addOperator(state: AppState, operator: Operator): AppState {
  return {
    ...state,
    operators: [...state.operators, operator],
  };
}

/**
 * Deleta um operador customizado
 */
export function deleteOperator(state: AppState, code: string): AppState {
  return {
    ...state,
    operators: state.operators.filter((op) => op.code !== code),
  };
}
