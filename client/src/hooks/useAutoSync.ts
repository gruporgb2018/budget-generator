/**
 * Hook customizado para sincronização automática em tempo real
 * Sincroniza dados periodicamente e quando há mudanças
 */

import { useEffect, useRef, useCallback } from 'react';
import { useGoogleDrive } from '@/contexts/GoogleDriveContext';
import { useBudgetContext } from '@/contexts/BudgetContext';

interface AutoSyncOptions {
  enabled?: boolean;
  intervalMs?: number; // Intervalo de sincronização em ms (padrão: 5 minutos)
  onSyncStart?: () => void;
  onSyncSuccess?: () => void;
  onSyncError?: (error: string) => void;
}

export const useAutoSync = (options: AutoSyncOptions = {}) => {
  const {
    enabled = true,
    intervalMs = 5 * 60 * 1000, // 5 minutos
    onSyncStart,
    onSyncSuccess,
    onSyncError,
  } = options;

  const { isAuthenticated, backup, checkForUpdates } = useGoogleDrive();
  const { state } = useBudgetContext();
  const syncIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const lastSyncRef = useRef<number>(0);
  const hasChangesRef = useRef<boolean>(false);

  // Detecta mudanças nos dados
  useEffect(() => {
    hasChangesRef.current = true;
  }, [state]);

  // Função de sincronização
  const performSync = useCallback(async () => {
    if (!isAuthenticated || !enabled) {
      return;
    }

    try {
      onSyncStart?.();

      // Verifica se há atualizações no servidor
      const hasUpdates = await checkForUpdates();
      if (hasUpdates) {
        console.log('Atualizações detectadas no Google Drive');
      }

      // Faz backup se há mudanças
      if (hasChangesRef.current) {
        const success = await backup(state);
        if (success) {
          hasChangesRef.current = false;
          lastSyncRef.current = Date.now();
          onSyncSuccess?.();
          console.log('Sincronização automática concluída');
        } else {
          onSyncError?.('Falha ao sincronizar dados');
        }
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Erro desconhecido';
      onSyncError?.(errorMessage);
      console.error('Erro durante sincronização automática:', error);
    }
  }, [isAuthenticated, enabled, checkForUpdates, backup, state, onSyncStart, onSyncSuccess, onSyncError]);

  // Configura sincronização periódica
  useEffect(() => {
    if (!enabled || !isAuthenticated) {
      if (syncIntervalRef.current) {
        clearInterval(syncIntervalRef.current);
        syncIntervalRef.current = null;
      }
      return;
    }

    // Sincroniza imediatamente na primeira vez
    performSync();

    // Configura sincronização periódica
    syncIntervalRef.current = setInterval(performSync, intervalMs);

    return () => {
      if (syncIntervalRef.current) {
        clearInterval(syncIntervalRef.current);
        syncIntervalRef.current = null;
      }
    };
  }, [enabled, isAuthenticated, intervalMs, performSync]);

  // Função para forçar sincronização
  const forceSync = useCallback(async () => {
    hasChangesRef.current = true;
    await performSync();
  }, [performSync]);

  return {
    forceSync,
    isAutoSyncEnabled: enabled && isAuthenticated,
  };
};
