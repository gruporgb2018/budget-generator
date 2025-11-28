/**
 * Serviço de sincronização com Google Drive
 * Permite backup automático e sincronização multi-dispositivo
 */

import { AppState } from '@/types';

const GOOGLE_DRIVE_FOLDER_NAME = 'BudgetGenerator_Backup';
const BACKUP_FILE_NAME = 'budget_generator_backup.json';

interface GoogleDriveConfig {
  clientId: string;
  apiKey: string;
}

export class GoogleDriveSync {
  private config: GoogleDriveConfig;
  private accessToken: string | null = null;
  private folderId: string | null = null;

  constructor(config: GoogleDriveConfig) {
    this.config = config;
    this.loadAccessToken();
  }

  async initAuth(): Promise<boolean> {
    try {
      await this.loadGoogleAPI();
      const gapi = (window as any).gapi;
      gapi.auth2.init({
        client_id: this.config.clientId,
        scope: 'https://www.googleapis.com/auth/drive.file',
      });
      return true;
    } catch (error) {
      console.error('Erro ao inicializar autenticação Google:', error);
      return false;
    }
  }

  async login(): Promise<boolean> {
    try {
      const gapi = (window as any).gapi;
      const auth2 = gapi.auth2.getAuthInstance();
      const user = await auth2.signIn();
      const authResponse = user.getAuthResponse();
      this.accessToken = authResponse.id_token;
      this.saveAccessToken();
      gapi.client.load('drive', 'v3', () => {
        console.log('Google Drive API carregada');
      });
      return true;
    } catch (error) {
      console.error('Erro ao fazer login:', error);
      return false;
    }
  }

  async logout(): Promise<void> {
    try {
      const gapi = (window as any).gapi;
      const auth2 = gapi.auth2.getAuthInstance();
      await auth2.signOut();
      this.accessToken = null;
      localStorage.removeItem('google_drive_token');
      this.folderId = null;
    } catch (error) {
      console.error('Erro ao fazer logout:', error);
    }
  }

  async backupData(data: AppState): Promise<boolean> {
    try {
      if (!this.accessToken) {
        console.error('Não autenticado');
        return false;
      }
      await this.ensureFolderExists();
      const fileContent = JSON.stringify(data, null, 2);
      const blob = new Blob([fileContent], { type: 'application/json' });
      const existingFileId = await this.findBackupFile();
      if (existingFileId) {
        await this.updateFile(existingFileId, blob);
      } else {
        await this.createFile(blob);
      }
      console.log('Backup realizado com sucesso');
      return true;
    } catch (error) {
      console.error('Erro ao fazer backup:', error);
      return false;
    }
  }

  async restoreData(): Promise<AppState | null> {
    try {
      if (!this.accessToken) {
        console.error('Não autenticado');
        return null;
      }
      const fileId = await this.findBackupFile();
      if (!fileId) {
        console.error('Arquivo de backup não encontrado');
        return null;
      }
      const gapi = (window as any).gapi;
      const response = await gapi.client.drive.files.get({
        fileId: fileId,
        alt: 'media',
      });
      const data = response.result as AppState;
      console.log('Dados restaurados com sucesso');
      return data;
    } catch (error) {
      console.error('Erro ao restaurar dados:', error);
      return null;
    }
  }

  async checkForUpdates(lastSyncTime: number): Promise<boolean> {
    try {
      if (!this.accessToken) {
        return false;
      }
      const fileId = await this.findBackupFile();
      if (!fileId) {
        return false;
      }
      const gapi = (window as any).gapi;
      const response = await gapi.client.drive.files.get({
        fileId: fileId,
        fields: 'modifiedTime',
      });
      const file = response.result as any;
      const modifiedTime = new Date(file.modifiedTime).getTime();
      return modifiedTime > lastSyncTime;
    } catch (error) {
      console.error('Erro ao verificar atualizações:', error);
      return false;
    }
  }

  async getBackupHistory(): Promise<Array<{ id: string; name: string; date: string }>> {
    try {
      if (!this.accessToken) {
        return [];
      }
      await this.ensureFolderExists();
      const gapi = (window as any).gapi;
      const response = await gapi.client.drive.files.list({
        q: `'${this.folderId}' in parents and name contains '${BACKUP_FILE_NAME}'`,
        spaces: 'drive',
        fields: 'files(id, name, modifiedTime)',
        orderBy: 'modifiedTime desc',
        pageSize: 10,
      });
      const files = response.result.files || [];
      return files.map((file: any) => ({
        id: file.id,
        name: file.name,
        date: new Date(file.modifiedTime).toLocaleString('pt-BR'),
      }));
    } catch (error) {
      console.error('Erro ao obter histórico de backups:', error);
      return [];
    }
  }

  async restoreBackup(fileId: string): Promise<AppState | null> {
    try {
      if (!this.accessToken) {
        return null;
      }
      const gapi = (window as any).gapi;
      const response = await gapi.client.drive.files.get({
        fileId: fileId,
        alt: 'media',
      });
      const data = response.result as AppState;
      console.log('Backup restaurado com sucesso');
      return data;
    } catch (error) {
      console.error('Erro ao restaurar backup:', error);
      return null;
    }
  }

  isAuthenticated(): boolean {
    return this.accessToken !== null;
  }

  private async loadGoogleAPI(): Promise<void> {
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://apis.google.com/js/api.js';
      script.onload = () => {
        const gapi = (window as any).gapi;
        gapi.load('auth2', () => {
          resolve();
        });
      };
      script.onerror = reject;
      document.head.appendChild(script);
    });
  }

  private async ensureFolderExists(): Promise<void> {
    if (this.folderId) {
      return;
    }
    try {
      const gapi = (window as any).gapi;
      const response = await gapi.client.drive.files.list({
        q: `name='${GOOGLE_DRIVE_FOLDER_NAME}' and mimeType='application/vnd.google-apps.folder' and trashed=false`,
        spaces: 'drive',
        fields: 'files(id)',
        pageSize: 1,
      });
      const files = response.result.files || [];
      if (files.length > 0) {
        this.folderId = files[0].id;
      } else {
        const createResponse = await gapi.client.drive.files.create({
          resource: {
            name: GOOGLE_DRIVE_FOLDER_NAME,
            mimeType: 'application/vnd.google-apps.folder',
          },
          fields: 'id',
        });
        this.folderId = (createResponse as any).result.id;
      }
    } catch (error) {
      console.error('Erro ao garantir existência da pasta:', error);
      throw error;
    }
  }

  private async findBackupFile(): Promise<string | null> {
    try {
      await this.ensureFolderExists();
      const gapi = (window as any).gapi;
      const response = await gapi.client.drive.files.list({
        q: `'${this.folderId}' in parents and name='${BACKUP_FILE_NAME}' and trashed=false`,
        spaces: 'drive',
        fields: 'files(id)',
        pageSize: 1,
      });
      const files = response.result.files || [];
      return files.length > 0 ? files[0].id : null;
    } catch (error) {
      console.error('Erro ao encontrar arquivo de backup:', error);
      return null;
    }
  }

  private async createFile(blob: Blob): Promise<void> {
    try {
      await this.ensureFolderExists();
      const metadata = {
        name: BACKUP_FILE_NAME,
        parents: [this.folderId],
      };
      const form = new FormData();
      form.append('metadata', new Blob([JSON.stringify(metadata)], { type: 'application/json' }));
      form.append('file', blob);
      const response = await fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${this.accessToken}`,
        },
        body: form,
      });
      if (!response.ok) {
        throw new Error(`Erro ao criar arquivo: ${response.statusText}`);
      }
    } catch (error) {
      console.error('Erro ao criar arquivo:', error);
      throw error;
    }
  }

  private async updateFile(fileId: string, blob: Blob): Promise<void> {
    try {
      const response = await fetch(
        `https://www.googleapis.com/upload/drive/v3/files/${fileId}?uploadType=media`,
        {
          method: 'PATCH',
          headers: {
            Authorization: `Bearer ${this.accessToken}`,
          },
          body: blob,
        }
      );
      if (!response.ok) {
        throw new Error(`Erro ao atualizar arquivo: ${response.statusText}`);
      }
    } catch (error) {
      console.error('Erro ao atualizar arquivo:', error);
      throw error;
    }
  }

  private saveAccessToken(): void {
    if (this.accessToken) {
      localStorage.setItem('google_drive_token', this.accessToken);
    }
  }

  private loadAccessToken(): void {
    const token = localStorage.getItem('google_drive_token');
    if (token) {
      this.accessToken = token;
    }
  }
}

declare global {
  interface Window {
    gapi: any;
  }
}
