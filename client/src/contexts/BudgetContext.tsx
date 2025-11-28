/**
 * Contexto React para gerenciar o estado global da aplicação de orçamentos
 */

import React, { createContext, useContext, useState, useEffect } from 'react';
import { AppState, Budget, BudgetItem, CompanyData, Sale } from '@/types';
import {
  loadAppState,
  saveAppState,
  updateCompanyData,
  addNewItem,
  updateItem,
  deleteItem,
  addNewBudget,
  updateBudget,
  deleteBudget,
  addSale,
  updateSale,
  deleteSale,
} from '@/lib/storage';

interface BudgetContextType {
  state: AppState;
  
  // Operações de empresa
  updateCompany: (company: CompanyData) => void;
  
  // Operações de itens
  addItem: (item: Omit<BudgetItem, 'id' | 'createdAt'>) => void;
  updateItem: (itemId: string, updates: Partial<BudgetItem>) => void;
  deleteItem: (itemId: string) => void;
  getItemsByCategory: (category: string) => BudgetItem[];
  
  // Operações de orçamentos
  addNewBudget: (budget: Omit<Budget, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateExistingBudget: (budgetId: string, updates: Partial<Budget>) => void;
  deleteExistingBudget: (budgetId: string) => void;
  getBudget: (budgetId: string) => Budget | undefined;
  searchBudgets: (query: string) => Budget[];
  
  // Operações de vendas
  convertToSale: (budgetId: string) => void;
  getSales: () => Sale[];
  getSaleByBudgetId: (budgetId: string) => Sale | undefined;
}

const BudgetContext = createContext<BudgetContextType | undefined>(undefined);

export function BudgetProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(loadAppState());

  // Sincroniza mudanças de estado com LocalStorage
  useEffect(() => {
    saveAppState(state);
  }, [state]);

  const updateCompany = (company: CompanyData) => {
    setState(prevState => ({
      ...prevState,
      company: {
        ...company,
        updatedAt: new Date().toISOString(),
      },
    }));
  };

  const addItem = (item: Omit<BudgetItem, 'id' | 'createdAt'>) => {
    setState(prevState => ({
      ...prevState,
      items: [
        ...prevState.items,
        {
          ...item,
          id: `item_${Date.now()}`,
          createdAt: new Date().toISOString(),
        },
      ],
    }));
  };

  const updateItem = (itemId: string, updates: Partial<BudgetItem>) => {
    setState(prevState => ({
      ...prevState,
      items: prevState.items.map(item =>
        item.id === itemId ? { ...item, ...updates } : item
      ),
    }));
  };

  const deleteItem = (itemId: string) => {
    setState(prevState => ({
      ...prevState,
      items: prevState.items.filter(item => item.id !== itemId),
    }));
  };

  const getItemsByCategory = (category: string) => {
    return state.items.filter(item => item.category === category);
  };

  const addNewBudget = (budget: Omit<Budget, 'id' | 'createdAt' | 'updatedAt'>) => {
    setState(prevState => ({
      ...prevState,
      budgets: [
        ...prevState.budgets,
        {
          ...budget,
          id: `budget_${Date.now()}`,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
      ],
    }));
  };

  const updateExistingBudget = (budgetId: string, updates: Partial<Budget>) => {
    setState(prevState => ({
      ...prevState,
      budgets: prevState.budgets.map(b =>
        b.id === budgetId
          ? {
              ...b,
              ...updates,
              updatedAt: new Date().toISOString(),
            }
          : b
      ),
    }));
  };

  const deleteExistingBudget = (budgetId: string) => {
    setState(prevState => ({
      ...prevState,
      budgets: prevState.budgets.filter(b => b.id !== budgetId),
    }));
  };

  const getBudget = (budgetId: string) => {
    return state.budgets.find(b => b.id === budgetId);
  };

  const searchBudgets = (query: string) => {
    const lowerQuery = query.toLowerCase();
    return state.budgets.filter(b =>
      b.clientData.name.toLowerCase().includes(lowerQuery)
    );
  };

  const convertToSale = (budgetId: string) => {
    try {
      const budget = state.budgets.find(b => b.id === budgetId);
      if (!budget) return;
      const sale: Sale = {
        id: `sale_${Date.now()}`,
        budgetId: budget.id,
        clientData: budget.clientData,
        selectedItems: budget.selectedItems,
        subtotal: budget.subtotal,
        discountType: budget.discountType,
        discountValue: budget.discountValue,
        discountAmount: budget.discountAmount,
        profitAmount: budget.profitAmount,
        total: budget.total,
        convertedAt: new Date().toISOString(),
        createdAt: new Date().toISOString(),
      };
      const newState = addSale(state, sale);
      const updatedBudget = { ...budget, isSold: true };
      const finalState = updateBudget(newState, budgetId, updatedBudget);
      setState(finalState);
      saveAppState(finalState);
    } catch (error) {
      console.error('Erro ao converter:', error);
    }
  };

  const getSales = (): Sale[] => {
    return state.sales || [];
  };

  const getSaleByBudgetIdFunc = (budgetId: string): Sale | undefined => {
    return state.sales?.find(s => s.budgetId === budgetId);
  };

  return (
    <BudgetContext.Provider
      value={{
        state,
        updateCompany,
        addItem,
        updateItem,
        deleteItem,
        getItemsByCategory,
        addNewBudget,
        updateExistingBudget,
        deleteExistingBudget,
        getBudget,
        searchBudgets,
        convertToSale,
        getSales,
        getSaleByBudgetId: getSaleByBudgetIdFunc,
      }}
    >
      {children}
    </BudgetContext.Provider>
  );
}

export function useBudgetContext() {
  const context = useContext(BudgetContext);
  if (!context) {
    throw new Error('useBudgetContext deve ser usado dentro de BudgetProvider');
  }
  return context;
}
