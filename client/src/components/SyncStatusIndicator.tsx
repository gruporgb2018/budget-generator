/**
 * Componente indicador de status de sincronização
 * Exibe status visual da sincronização com Google Drive
 */

import React from 'react';
import { Cloud, CloudOff, Check, AlertCircle, RefreshCw } from 'lucide-react';
import { useGoogleDrive } from '@/contexts/GoogleDriveContext';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

export default function SyncStatusIndicator() {
  const { isAuthenticated, isSyncing, syncStatus, lastSyncTime } = useGoogleDrive();

  const formatLastSync = () => {
    if (!lastSyncTime) return 'Nunca sincronizado';

    const now = Date.now();
    const diff = now - lastSyncTime;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Agora';
    if (minutes < 60) return `${minutes}m atrás`;
    if (hours < 24) return `${hours}h atrás`;
    return `${days}d atrás`;
  };

  if (!isAuthenticated) {
    return (
      <Tooltip>
        <TooltipTrigger asChild>
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-muted/50">
            <CloudOff className="w-4 h-4 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">Não sincronizado</span>
          </div>
        </TooltipTrigger>
        <TooltipContent>
          <p>Conecte ao Google Drive para sincronizar seus dados</p>
        </TooltipContent>
      </Tooltip>
    );
  }

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <div
          className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
            syncStatus === 'syncing'
              ? 'bg-blue-50 text-blue-700'
              : syncStatus === 'success'
                ? 'bg-green-50 text-green-700'
                : syncStatus === 'error'
                  ? 'bg-red-50 text-red-700'
                  : 'bg-muted/50 text-muted-foreground'
          }`}
        >
          {syncStatus === 'syncing' && <RefreshCw className="w-4 h-4 animate-spin" />}
          {syncStatus === 'success' && <Check className="w-4 h-4" />}
          {syncStatus === 'error' && <AlertCircle className="w-4 h-4" />}
          {syncStatus === 'idle' && <Cloud className="w-4 h-4" />}

          <span className="text-xs font-medium">
            {syncStatus === 'syncing'
              ? 'Sincronizando...'
              : syncStatus === 'success'
                ? 'Sincronizado'
                : syncStatus === 'error'
                  ? 'Erro'
                  : 'Sincronizado'}
          </span>
        </div>
      </TooltipTrigger>
      <TooltipContent>
        <p>Último sync: {formatLastSync()}</p>
        <p className="text-xs text-muted-foreground mt-1">Google Drive</p>
      </TooltipContent>
    </Tooltip>
  );
}
