/**
 * Contexto React para gerenciar sincronização com Google Drive
 */

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { GoogleDriveSync } from '@/lib/google-drive-sync';
import { AppState } from '@/types';

interface GoogleDriveContextType {
  isAuthenticated: boolean;
  isSyncing: boolean;
  lastSyncTime: number | null;
  syncStatus: 'idle' | 'syncing' | 'success' | 'error';
  syncError: string | null;
  backupHistory: Array<{ id: string; name: string; date: string }>;
  login: () => Promise<boolean>;
  logout: () => Promise<void>;
  backup: (data: AppState) => Promise<boolean>;
  restore: () => Promise<AppState | null>;
  restoreBackup: (fileId: string) => Promise<AppState | null>;
  refreshBackupHistory: () => Promise<void>;
  checkForUpdates: () => Promise<boolean>;
}

const GoogleDriveContext = createContext<GoogleDriveContextType | undefined>(undefined);

export const GoogleDriveProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [lastSyncTime, setLastSyncTime] = useState<number | null>(null);
  const [syncStatus, setSyncStatus] = useState<'idle' | 'syncing' | 'success' | 'error'>('idle');
  const [syncError, setSyncError] = useState<string | null>(null);
  const [backupHistory, setBackupHistory] = useState<Array<{ id: string; name: string; date: string }>>([]);
  const [googleDriveSync, setGoogleDriveSync] = useState<GoogleDriveSync | null>(null);

  // Inicializa Google Drive Sync
  useEffect(() => {
    const initGoogleDrive = async () => {
      try {
        // Nota: Você precisa configurar as credenciais do Google Cloud
        // Substitua pelos seus valores reais
        const sync = new GoogleDriveSync({
          clientId: import.meta.env.VITE_GOOGLE_CLIENT_ID || '',
          apiKey: import.meta.env.VITE_GOOGLE_API_KEY || '',
        });

        const initialized = await sync.initAuth();
        if (initialized) {
          setGoogleDriveSync(sync);
          setIsAuthenticated(sync.isAuthenticated());
        }
      } catch (error) {
        console.error('Erro ao inicializar Google Drive:', error);
      }
    };

    initGoogleDrive();
  }, []);

  const login = useCallback(async (): Promise<boolean> => {
    if (!googleDriveSync) return false;

    try {
      setSyncStatus('syncing');
      setSyncError(null);
      const success = await googleDriveSync.login();
      if (success) {
        setIsAuthenticated(true);
        setSyncStatus('success');
        await refreshBackupHistory();
        return true;
      } else {
        setSyncStatus('error');
        setSyncError('Falha ao fazer login com Google');
        return false;
      }
    } catch (error) {
      setSyncStatus('error');
      setSyncError(error instanceof Error ? error.message : 'Erro desconhecido');
      return false;
    }
  }, [googleDriveSync]);

  const logout = useCallback(async (): Promise<void> => {
    if (!googleDriveSync) return;

    try {
      await googleDriveSync.logout();
      setIsAuthenticated(false);
      setLastSyncTime(null);
      setBackupHistory([]);
      setSyncStatus('idle');
    } catch (error) {
      console.error('Erro ao fazer logout:', error);
    }
  }, [googleDriveSync]);

  const backup = useCallback(
    async (data: AppState): Promise<boolean> => {
      if (!googleDriveSync || !isAuthenticated) return false;

      try {
        setIsSyncing(true);
        setSyncStatus('syncing');
        setSyncError(null);

        const success = await googleDriveSync.backupData(data);
        if (success) {
          setLastSyncTime(Date.now());
          setSyncStatus('success');
          await refreshBackupHistory();
          return true;
        } else {
          setSyncStatus('error');
          setSyncError('Falha ao fazer backup');
          return false;
        }
      } catch (error) {
        setSyncStatus('error');
        setSyncError(error instanceof Error ? error.message : 'Erro ao fazer backup');
        return false;
      } finally {
        setIsSyncing(false);
      }
    },
    [googleDriveSync, isAuthenticated]
  );

  const restore = useCallback(async (): Promise<AppState | null> => {
    if (!googleDriveSync || !isAuthenticated) return null;

    try {
      setIsSyncing(true);
      setSyncStatus('syncing');
      setSyncError(null);

      const data = await googleDriveSync.restoreData();
      if (data) {
        setLastSyncTime(Date.now());
        setSyncStatus('success');
        return data;
      } else {
        setSyncStatus('error');
        setSyncError('Falha ao restaurar dados');
        return null;
      }
    } catch (error) {
      setSyncStatus('error');
      setSyncError(error instanceof Error ? error.message : 'Erro ao restaurar dados');
      return null;
    } finally {
      setIsSyncing(false);
    }
  }, [googleDriveSync, isAuthenticated]);

  const restoreBackup = useCallback(
    async (fileId: string): Promise<AppState | null> => {
      if (!googleDriveSync || !isAuthenticated) return null;

      try {
        setIsSyncing(true);
        setSyncStatus('syncing');
        setSyncError(null);

        const data = await googleDriveSync.restoreBackup(fileId);
        if (data) {
          setLastSyncTime(Date.now());
          setSyncStatus('success');
          return data;
        } else {
          setSyncStatus('error');
          setSyncError('Falha ao restaurar backup');
          return null;
        }
      } catch (error) {
        setSyncStatus('error');
        setSyncError(error instanceof Error ? error.message : 'Erro ao restaurar backup');
        return null;
      } finally {
        setIsSyncing(false);
      }
    },
    [googleDriveSync, isAuthenticated]
  );

  const refreshBackupHistory = useCallback(async (): Promise<void> => {
    if (!googleDriveSync || !isAuthenticated) return;

    try {
      const history = await googleDriveSync.getBackupHistory();
      setBackupHistory(history);
    } catch (error) {
      console.error('Erro ao atualizar histórico de backups:', error);
    }
  }, [googleDriveSync, isAuthenticated]);

  const checkForUpdates = useCallback(async (): Promise<boolean> => {
    if (!googleDriveSync || !isAuthenticated || !lastSyncTime) return false;

    try {
      return await googleDriveSync.checkForUpdates(lastSyncTime);
    } catch (error) {
      console.error('Erro ao verificar atualizações:', error);
      return false;
    }
  }, [googleDriveSync, isAuthenticated, lastSyncTime]);

  const value: GoogleDriveContextType = {
    isAuthenticated,
    isSyncing,
    lastSyncTime,
    syncStatus,
    syncError,
    backupHistory,
    login,
    logout,
    backup,
    restore,
    restoreBackup,
    refreshBackupHistory,
    checkForUpdates,
  };

  return <GoogleDriveContext.Provider value={value}>{children}</GoogleDriveContext.Provider>;
};

export const useGoogleDrive = (): GoogleDriveContextType => {
  const context = useContext(GoogleDriveContext);
  if (!context) {
    throw new Error('useGoogleDrive deve ser usado dentro de GoogleDriveProvider');
  }
  return context;
};
