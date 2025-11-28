# Guia de Deploy no Vercel

Este guia fornece instruções passo-a-passo para hospedar o **Gerador de Orçamentos** no Vercel e integrá-lo ao seu site Wix.

## Pré-requisitos

- Conta GitHub (gratuita em https://github.com)
- Conta Vercel (gratuita em https://vercel.com)
- Acesso ao editor do Wix

## Passo 1: Preparar o Repositório no GitHub

### 1.1 Criar um repositório GitHub

1. Acesse [GitHub.com](https://github.com) e faça login
2. Clique em **"New"** (novo repositório)
3. Preencha:
   - **Repository name**: `budget-generator`
   - **Description**: "Gerador de Orçamentos para Eventos"
   - **Visibility**: Public
4. Clique em **"Create repository"**

### 1.2 Fazer upload do código

No seu computador, abra o terminal na pasta do projeto e execute:

```bash
git init
git add .
git commit -m "Initial commit: Budget Generator"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/budget-generator.git
git push -u origin main
```

Substitua `SEU_USUARIO` pelo seu nome de usuário do GitHub.

## Passo 2: Deploy no Vercel

### 2.1 Conectar Vercel ao GitHub

1. Acesse [Vercel.com](https://vercel.com) e clique em **"Sign up"**
2. Escolha **"Continue with GitHub"**
3. Autorize o Vercel a acessar sua conta GitHub
4. Clique em **"Import Project"**
5. Selecione o repositório `budget-generator`

### 2.2 Configurar o Deploy

Na tela de configuração do Vercel:

1. **Framework Preset**: Selecione **"Vite"**
2. **Root Directory**: Deixe em branco (padrão)
3. **Build Command**: Deixe como `npm run build` (será detectado automaticamente)
4. **Output Directory**: Deixe como `dist` (será detectado automaticamente)
5. **Environment Variables**: Deixe vazio (opcional para agora)
6. Clique em **"Deploy"**

### 2.3 Aguardar o Deploy

O Vercel fará o build e deploy automaticamente. Você verá:
- ✅ Build em progresso
- ✅ Build concluído
- ✅ URL pública gerada (ex: `budget-generator-abc123.vercel.app`)

**Parabéns!** Seu gerador está online! 🎉

## Passo 3: Integrar com Wix

### 3.1 Adicionar iFrame no Wix

1. Acesse o **Editor do Wix**
2. Vá para a página onde deseja adicionar o gerador
3. Clique em **"Add Elements"** (ou **"+"**)
4. Procure por **"Embed"** ou **"HTML iFrame"**
5. Clique para adicionar

### 3.2 Configurar o iFrame

Cole o seguinte código HTML, substituindo `SUA_URL` pela URL do Vercel:

```html
<iframe 
  src="https://SUA_URL.vercel.app" 
  width="100%" 
  height="900" 
  frameborder="0"
  allow="localStorage"
  style="border: none; border-radius: 8px;"
></iframe>
```

**Exemplo real:**
```html
<iframe 
  src="https://budget-generator-abc123.vercel.app" 
  width="100%" 
  height="900" 
  frameborder="0"
  allow="localStorage"
  style="border: none; border-radius: 8px;"
></iframe>
```

### 3.3 Ajustar Tamanho (Opcional)

- **height="900"**: Altura do iFrame em pixels. Aumente se necessário
- **width="100%"**: Largura (100% = tela inteira)

## Passo 4: Testar a Integração

1. Publique a página no Wix
2. Acesse seu site
3. Teste o gerador:
   - Crie um orçamento
   - Verifique se os dados são salvos
   - Teste em mobile

## Atualizações Futuras

Sempre que você fizer mudanças no código:

```bash
git add .
git commit -m "Descrição da mudança"
git push origin main
```

O Vercel fará o deploy automaticamente! ✨

## Troubleshooting

### Problema: iFrame não carrega

**Solução**: Verifique se:
- A URL do Vercel está correta
- O Wix permite iFrames (geralmente permite)
- Não há erros no console do navegador (F12)

### Problema: Dados não persistem

**Solução**: Certifique-se de que:
- O atributo `allow="localStorage"` está no iFrame
- Você está usando navegadores modernos (Chrome, Firefox, Safari, Edge)

### Problema: Layout quebrado no mobile

**Solução**: Aumente o `height` do iFrame ou use CSS responsivo

## Suporte

Para dúvidas sobre:
- **Vercel**: https://vercel.com/docs
- **Wix iFrames**: https://support.wix.com
- **GitHub**: https://docs.github.com

---

**Versão**: 1.0  
**Data**: 2024  
**Última atualização**: Novembro 2024
