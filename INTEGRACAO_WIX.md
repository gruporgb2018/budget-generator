# Integração do Gerador de Orçamentos com Wix

Guia completo para integrar o gerador de orçamentos hospedado no Vercel ao seu site Wix.

## 📋 Resumo Rápido

| Aspecto | Detalhes |
|---------|----------|
| **Hospedagem** | Vercel (gratuito) |
| **Integração** | iFrame HTML |
| **Dados** | Salvos localmente (LocalStorage) |
| **Responsividade** | Funciona em desktop e mobile |
| **Custo** | Gratuito |

## 🚀 Passo-a-Passo de Integração

### Etapa 1: Obter a URL do Vercel

Após fazer o deploy no Vercel (veja `DEPLOY_VERCEL.md`), você receberá uma URL como:
```
https://budget-generator-abc123.vercel.app
```

Copie essa URL - você precisará dela.

### Etapa 2: Acessar o Editor do Wix

1. Faça login em [Wix.com](https://www.wix.com)
2. Clique em **"Editar Site"** ou **"Editor"**
3. Escolha a página onde deseja adicionar o gerador

### Etapa 3: Adicionar um Elemento Embed

**Opção A: Menu de Elementos**
1. Clique em **"Add Elements"** (ou ícone **"+"**)
2. Procure por **"Embed"** ou **"Custom Embed"**
3. Clique para adicionar à página

**Opção B: Menu Avançado**
1. Clique em **"Add Elements"**
2. Vá para **"Advanced"** ou **"More"**
3. Procure por **"HTML iFrame"**
4. Clique para adicionar

### Etapa 4: Inserir o Código do iFrame

No elemento Embed, cole o seguinte código:

```html
<iframe 
  src="https://SUA_URL_VERCEL.vercel.app" 
  width="100%" 
  height="900" 
  frameborder="0"
  allow="localStorage"
  style="border: none; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1);"
></iframe>
```

**Substitua `SUA_URL_VERCEL` pela sua URL real do Vercel**

Exemplo completo:
```html
<iframe 
  src="https://budget-generator-xyz789.vercel.app" 
  width="100%" 
  height="900" 
  frameborder="0"
  allow="localStorage"
  style="border: none; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1);"
></iframe>
```

### Etapa 5: Ajustar Dimensões (Opcional)

Modifique esses valores conforme necessário:

```html
height="900"      <!-- Altura em pixels. Aumente se o conteúdo ficar cortado -->
width="100%"      <!-- Largura. Mantenha 100% para ocupar a tela inteira -->
```

**Recomendações:**
- **Desktop**: `height="900"` a `height="1200"`
- **Mobile**: O iFrame se adapta automaticamente
- **Teste em ambos** para garantir boa experiência

### Etapa 6: Publicar

1. Clique em **"Publish"** ou **"Publicar"**
2. Aguarde a publicação
3. Acesse seu site para testar

## ✅ Checklist de Funcionalidades

Após integrar, teste se tudo funciona:

- [ ] Página carrega sem erros
- [ ] Botões respondem ao clique
- [ ] Posso criar um novo orçamento
- [ ] Dados são salvos (recarregue a página)
- [ ] Posso visualizar orçamentos salvos
- [ ] Exportação para Excel funciona
- [ ] Impressão/PDF funciona
- [ ] Funciona bem em mobile
- [ ] Calendário mostra eventos

## 🎨 Personalizações Opcionais

### Adicionar Estilo CSS Customizado

Para melhorar a aparência, você pode adicionar CSS:

```html
<div style="background: #f5f5f5; padding: 20px; border-radius: 8px;">
  <h2 style="color: #6B2C2C; text-align: center; margin-bottom: 20px;">
    Gerador de Orçamentos
  </h2>
  <iframe 
    src="https://SUA_URL.vercel.app" 
    width="100%" 
    height="900" 
    frameborder="0"
    allow="localStorage"
    style="border: none; border-radius: 8px;"
  ></iframe>
</div>
```

### Adicionar Descrição

```html
<div>
  <h2>Gere seu Orçamento Agora</h2>
  <p>Utilize nossa ferramenta para criar orçamentos personalizados para seu evento.</p>
  <iframe 
    src="https://SUA_URL.vercel.app" 
    width="100%" 
    height="900" 
    frameborder="0"
    allow="localStorage"
  ></iframe>
</div>
```

## 🔒 Segurança e Privacidade

**Dados Salvos Localmente:**
- Os orçamentos são salvos no navegador do usuário (LocalStorage)
- Nenhum dado é enviado para servidores externos
- Cada usuário tem seus próprios dados isolados
- Ao limpar o cache do navegador, os dados são perdidos

**Recomendação:**
- Informe aos usuários que devem fazer backup de seus orçamentos (exportar para Excel/PDF)
- Considere adicionar um aviso na página

## 📱 Responsividade

O gerador é totalmente responsivo e funciona em:
- ✅ Desktop (Chrome, Firefox, Safari, Edge)
- ✅ Tablet (iPad, Android)
- ✅ Mobile (iPhone, Android)

**Teste em diferentes dispositivos** para garantir boa experiência.

## 🔄 Atualizações

Sempre que houver atualizações no gerador:

1. O código é atualizado no GitHub
2. O Vercel faz deploy automaticamente
3. Seu site Wix mostra a versão mais recente automaticamente
4. Nenhuma ação necessária da sua parte!

## ❓ Perguntas Frequentes

### P: Os dados são salvos na nuvem?
**R:** Não. Os dados são salvos localmente no navegador do usuário. Se você quiser sincronizar em múltiplos dispositivos, recomendamos exportar para Excel.

### P: Posso customizar as cores?
**R:** Sim! As cores (Vinho, Branco, Amarelo Ouro) estão definidas no código. Entre em contato para customizações.

### P: O iFrame funciona em mobile?
**R:** Sim! O gerador é totalmente responsivo e funciona perfeitamente em mobile.

### P: Preciso pagar algo?
**R:** Não! Vercel é gratuito para este tipo de aplicação.

### P: E se o Vercel cair?
**R:** Vercel tem 99.9% de uptime. É muito confiável. Você pode também fazer backup do código no GitHub.

## 📞 Suporte

Para dúvidas sobre:

- **Integração Wix**: Consulte a documentação do Wix
- **Vercel**: https://vercel.com/support
- **Gerador**: Verifique a documentação do projeto

## 📚 Recursos Adicionais

- [Documentação Wix - Embed](https://support.wix.com/en/article/embedding-custom-code-on-your-site)
- [Documentação Vercel](https://vercel.com/docs)
- [MDN - iFrame](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/iframe)

---

**Versão**: 1.0  
**Data**: 2024  
**Última atualização**: Novembro 2024
