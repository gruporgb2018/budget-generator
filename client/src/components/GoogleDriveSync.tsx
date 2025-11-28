/**
 * Componente de sincronização com Google Drive
 * Permite fazer backup, restaurar e sincronizar dados
 */

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Cloud, CloudOff, Download, Upload, RefreshCw, Trash2, Check, AlertCircle } from 'lucide-react';
import { useGoogleDrive } from '@/contexts/GoogleDriveContext';
import { useBudgetContext } from '@/contexts/BudgetContext';
import { toast } from 'sonner';

export default function GoogleDriveSync() {
  const { isAuthenticated, isSyncing, lastSyncTime, syncStatus, syncError, backupHistory, login, logout, backup, restore, restoreBackup, refreshBackupHistory } = useGoogleDrive();
  const { state } = useBudgetContext();
  const [showRestoreDialog, setShowRestoreDialog] = useState(false);

  const handleLogin = async () => {
    const success = await login();
    if (success) {
      toast.success('Conectado ao Google Drive com sucesso!');
    } else {
      toast.error('Falha ao conectar ao Google Drive');
    }
  };

  const handleLogout = async () => {
    await logout();
    toast.success('Desconectado do Google Drive');
  };

  const handleBackup = async () => {
    const success = await backup(state);
    if (success) {
      toast.success('Backup realizado com sucesso!');
    } else {
      toast.error('Falha ao fazer backup');
    }
  };

  const handleRestore = async () => {
    const data = await restore();
    if (data) {
      toast.success('Dados restaurados com sucesso! Recarregue a página.');
      setShowRestoreDialog(false);
    } else {
      toast.error('Falha ao restaurar dados');
    }
  };

  const handleRestoreBackup = async (fileId: string) => {
    const data = await restoreBackup(fileId);
    if (data) {
      toast.success('Backup restaurado com sucesso! Recarregue a página.');
      setShowRestoreDialog(false);
    } else {
      toast.error('Falha ao restaurar backup');
    }
  };

  const formatDate = (timestamp: number | null) => {
    if (!timestamp) return 'Nunca';
    return new Date(timestamp).toLocaleString('pt-BR');
  };

  return (
    <Card className="border-primary/20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          {isAuthenticated ? <Cloud className="text-primary" /> : <CloudOff className="text-muted-foreground" />}
          Google Drive - Sincronização em Nuvem
        </CardTitle>
        <CardDescription>Faça backup automático e sincronize seus dados em múltiplos dispositivos</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Status de Autenticação */}
        <div className="space-y-3">
          <h3 className="font-semibold text-sm">Status de Autenticação</h3>
          <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
            <div className="flex items-center gap-2">
              {isAuthenticated ? (
                <>
                  <Check className="text-green-600 w-5 h-5" />
                  <span className="text-sm font-medium">Conectado ao Google Drive</span>
                </>
              ) : (
                <>
                  <AlertCircle className="text-amber-600 w-5 h-5" />
                  <span className="text-sm font-medium">Não conectado</span>
                </>
              )}
            </div>
            {isAuthenticated ? (
              <Button variant="outline" size="sm" onClick={handleLogout}>
                Desconectar
              </Button>
            ) : (
              <Button size="sm" onClick={handleLogin}>
                Conectar com Google
              </Button>
            )}
          </div>
        </div>

        {/* Status de Sincronização */}
        {isAuthenticated && (
          <>
            <div className="space-y-3">
              <h3 className="font-semibold text-sm">Último Backup</h3>
              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <span className="text-sm">{formatDate(lastSyncTime)}</span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleBackup}
                  disabled={isSyncing}
                  className="gap-2"
                >
                  <Upload className="w-4 h-4" />
                  {isSyncing ? 'Sincronizando...' : 'Fazer Backup Agora'}
                </Button>
              </div>
            </div>

            {/* Opções de Restauração */}
            <div className="space-y-3">
              <h3 className="font-semibold text-sm">Restauração de Dados</h3>
              <div className="grid grid-cols-2 gap-3">
                <Button
                  variant="outline"
                  onClick={handleRestore}
                  disabled={isSyncing}
                  className="gap-2"
                >
                  <Download className="w-4 h-4" />
                  Restaurar Último
                </Button>
                <Dialog open={showRestoreDialog} onOpenChange={setShowRestoreDialog}>
                  <DialogTrigger asChild>
                    <Button
                      variant="outline"
                      onClick={refreshBackupHistory}
                      disabled={isSyncing}
                      className="gap-2"
                    >
                      <RefreshCw className="w-4 h-4" />
                      Ver Histórico
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-md">
                    <DialogHeader>
                      <DialogTitle>Histórico de Backups</DialogTitle>
                      <DialogDescription>Selecione um backup anterior para restaurar</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-2 max-h-96 overflow-y-auto">
                      {backupHistory.length === 0 ? (
                        <p className="text-sm text-muted-foreground text-center py-4">Nenhum backup encontrado</p>
                      ) : (
                        backupHistory.map((backup) => (
                          <div key={backup.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50">
                            <div className="flex-1">
                              <p className="text-sm font-medium">{backup.name}</p>
                              <p className="text-xs text-muted-foreground">{backup.date}</p>
                            </div>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => handleRestoreBackup(backup.id)}
                              disabled={isSyncing}
                            >
                              <Download className="w-4 h-4" />
                            </Button>
                          </div>
                        ))
                      )}
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </div>

            {/* Status de Sincronização */}
            {syncStatus !== 'idle' && (
              <div
                className={`p-3 rounded-lg flex items-center gap-2 text-sm ${
                  syncStatus === 'success'
                    ? 'bg-green-50 text-green-700'
                    : syncStatus === 'error'
                      ? 'bg-red-50 text-red-700'
                      : 'bg-blue-50 text-blue-700'
                }`}
              >
                {syncStatus === 'syncing' && <RefreshCw className="w-4 h-4 animate-spin" />}
                {syncStatus === 'success' && <Check className="w-4 h-4" />}
                {syncStatus === 'error' && <AlertCircle className="w-4 h-4" />}
                <span>
                  {syncStatus === 'syncing'
                    ? 'Sincronizando...'
                    : syncStatus === 'success'
                      ? 'Sincronização concluída com sucesso'
                      : syncError || 'Erro na sincronização'}
                </span>
              </div>
            )}

            {/* Informações de Sincronização */}
            <div className="p-3 bg-blue-50 rounded-lg text-sm text-blue-700">
              <p className="font-medium mb-2">💡 Como funciona:</p>
              <ul className="space-y-1 text-xs">
                <li>✓ Seus dados são salvos automaticamente no Google Drive</li>
                <li>✓ Acesse os mesmos dados em qualquer dispositivo</li>
                <li>✓ Histórico completo de backups para recuperação</li>
                <li>✓ Sincronização segura com sua conta Google</li>
              </ul>
            </div>
          </>
        )}

        {/* Aviso quando não autenticado */}
        {!isAuthenticated && (
          <div className="p-3 bg-amber-50 rounded-lg text-sm text-amber-700">
            <p className="font-medium mb-2">⚠️ Conecte ao Google Drive para:</p>
            <ul className="space-y-1 text-xs">
              <li>• Fazer backup automático de seus dados</li>
              <li>• Sincronizar entre múltiplos dispositivos</li>
              <li>• Recuperar dados em caso de perda</li>
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
