# Guia de Configuração - Google Drive Sync

## Visão Geral

O Budget Generator agora inclui sincronização automática com Google Drive, permitindo:

- **Backup automático** de todos os seus dados
- **Sincronização multi-dispositivo** - acesse os mesmos dados em qualquer lugar
- **Histórico de backups** - recupere versões anteriores dos seus dados
- **Segurança** - seus dados são sincronizados com sua conta Google pessoal

## Pré-requisitos

1. Uma conta Google ativa
2. Acesso ao Google Cloud Console
3. O Budget Generator configurado com as credenciais do Google

## Configuração Passo-a-Passo

### 1. Criar Projeto no Google Cloud Console

1. Acesse [Google Cloud Console](https://console.cloud.google.com/)
2. Clique em "Select a Project" no topo
3. Clique em "NEW PROJECT"
4. Digite um nome (ex: "Budget Generator")
5. Clique em "CREATE"

### 2. Ativar Google Drive API

1. No console, vá para "APIs & Services" > "Library"
2. Procure por "Google Drive API"
3. Clique em "Google Drive API"
4. Clique em "ENABLE"

### 3. Criar Credenciais OAuth 2.0

1. Vá para "APIs & Services" > "Credentials"
2. Clique em "Create Credentials" > "OAuth 2.0 Client ID"
3. Se solicitado, configure a "OAuth consent screen" primeiro:
   - Selecione "External"
   - Preencha as informações básicas
   - Adicione seu email como usuário de teste
   - Salve e continue
4. Após configurar a tela de consentimento, volte para criar as credenciais
5. Selecione "Web application"
6. Adicione URIs autorizados:
   - `http://localhost:3000`
   - `http://localhost:5173`
   - Seu domínio do Vercel (ex: `seu-gerador.vercel.app`)
7. Clique em "CREATE"
8. Copie o **Client ID**

### 4. Criar API Key

1. Em "Credentials", clique em "Create Credentials" > "API Key"
2. Copie a **API Key**

### 5. Configurar no Budget Generator

1. Abra o Budget Generator
2. Vá para "Cadastros" > aba "Sincronização"
3. Clique em "Conectar com Google"
4. Você será redirecionado para fazer login com sua conta Google
5. Autorize o acesso ao Google Drive
6. Após autorizar, você verá "Conectado ao Google Drive com sucesso!"

## Como Usar

### Fazer Backup Manual

1. Vá para "Cadastros" > aba "Sincronização"
2. Clique em "Fazer Backup Agora"
3. Aguarde a confirmação de sucesso

### Restaurar Dados

**Restaurar o último backup:**
1. Vá para "Cadastros" > aba "Sincronização"
2. Clique em "Restaurar Último"
3. Recarregue a página

**Restaurar um backup específico:**
1. Vá para "Cadastros" > aba "Sincronização"
2. Clique em "Ver Histórico"
3. Selecione o backup desejado
4. Clique no ícone de download
5. Recarregue a página

### Sincronização Automática

A sincronização automática ocorre:
- A cada 5 minutos (se conectado ao Google Drive)
- Sempre que há mudanças nos dados
- Você verá o indicador de status no canto superior direito

## Indicador de Status

O indicador no canto superior direito mostra:

- **Não sincronizado** (vermelho) - Não conectado ao Google Drive
- **Sincronizando...** (azul) - Sincronização em progresso
- **Sincronizado** (verde) - Sincronização concluída com sucesso
- **Erro** (vermelho) - Erro na sincronização

Passe o mouse sobre o indicador para ver quando foi o último backup.

## Segurança

- Seus dados são criptografados em trânsito (HTTPS)
- Apenas você tem acesso aos seus backups no Google Drive
- O Budget Generator não armazena suas credenciais
- Você pode revogar o acesso a qualquer momento nas configurações da sua conta Google

## Solução de Problemas

### "Falha ao conectar ao Google Drive"

1. Verifique se as credenciais estão corretas
2. Verifique se a Google Drive API está ativada
3. Verifique se o domínio está autorizado nas credenciais OAuth

### "Falha ao fazer backup"

1. Verifique sua conexão com a internet
2. Verifique se há espaço disponível no Google Drive
3. Tente fazer logout e login novamente

### Dados não sincronizam entre dispositivos

1. Certifique-se de estar usando a mesma conta Google em ambos os dispositivos
2. Aguarde 5 minutos para a sincronização automática ocorrer
3. Clique em "Fazer Backup Agora" para forçar a sincronização

## Suporte

Para dúvidas ou problemas, consulte a documentação completa do projeto ou entre em contato com o suporte.
