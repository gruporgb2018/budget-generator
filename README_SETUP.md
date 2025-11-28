# 🎯 Gerador de Orçamentos - Guia Completo

Sistema profissional de geração de orçamentos para eventos, com dashboard, calendário, gestão de vendas e integração com Wix.

## 📋 Índice

1. [Características](#características)
2. [Instalação Local](#instalação-local)
3. [Deploy no Vercel](#deploy-no-vercel)
4. [Integração com Wix](#integração-com-wix)
5. [Funcionalidades](#funcionalidades)
6. [Estrutura do Projeto](#estrutura-do-projeto)

## ✨ Características

- ✅ **Criação de Orçamentos** - Interface intuitiva para gerar orçamentos personalizados
- ✅ **Cálculos Automáticos** - Valor × Convidados + Lucro + Desconto
- ✅ **Gestão de Vendas** - Converta orçamentos em vendas com separação de lucro/custo
- ✅ **Dashboard Analítico** - Gráficos de faturamento, ticket médio, taxa de conversão
- ✅ **Calendário de Eventos** - Visualize eventos agendados com lembretes
- ✅ **Modelos Pré-configurados** - Templates para Casamento, Corporativo, etc
- ✅ **Exportação** - Excel, PDF, impressão
- ✅ **Persistência Local** - Dados salvos no navegador (LocalStorage)
- ✅ **Responsivo** - Funciona em desktop, tablet e mobile
- ✅ **Sem Backend** - Funciona 100% no frontend (ideal para Wix)

## 🚀 Instalação Local

### Pré-requisitos

- Node.js 18+ (https://nodejs.org)
- npm ou pnpm

### Passos

1. **Clone ou extraia o projeto**
```bash
cd budget_generator
```

2. **Instale as dependências**
```bash
pnpm install
# ou
npm install
```

3. **Inicie o servidor de desenvolvimento**
```bash
pnpm dev
# ou
npm run dev
```

4. **Acesse no navegador**
```
http://localhost:5173
```

### Comandos Úteis

```bash
# Desenvolvimento
pnpm dev              # Inicia servidor local

# Build para produção
pnpm build            # Cria versão otimizada

# Preview do build
pnpm preview          # Testa a versão de produção localmente

# Linting
pnpm lint             # Verifica erros de código
```

## 🌐 Deploy no Vercel

### Opção 1: Deploy Automático (Recomendado)

1. Faça push do código para GitHub
2. Acesse https://vercel.com
3. Clique em "Import Project"
4. Selecione o repositório
5. Clique em "Deploy"

**Pronto!** Seu site estará online em minutos.

### Opção 2: Deploy Manual

```bash
# Instale o CLI do Vercel
npm i -g vercel

# Faça deploy
vercel
```

Para instruções detalhadas, veja [DEPLOY_VERCEL.md](./DEPLOY_VERCEL.md)

## 🔗 Integração com Wix

Para adicionar o gerador ao seu site Wix:

1. Faça deploy no Vercel (obtenha a URL)
2. No editor do Wix, adicione um elemento "Embed" ou "HTML iFrame"
3. Cole o código:

```html
<iframe 
  src="https://SEU_URL.vercel.app" 
  width="100%" 
  height="900" 
  frameborder="0"
  allow="localStorage"
  style="border: none; border-radius: 8px;"
></iframe>
```

Para instruções completas, veja [INTEGRACAO_WIX.md](./INTEGRACAO_WIX.md)

## 🎨 Funcionalidades Principais

### 1. Novo Orçamento
- Dados do cliente (nome, tipo evento, data, convidados, local)
- Seleção de itens por categoria
- Cálculo automático com desconto e lucro
- Visualização em tempo real

### 2. Consultar Orçamentos
- Listagem de todos os orçamentos
- Busca por nome do cliente
- Visualização de detalhes
- Opção de duplicar para clientes recorrentes

### 3. Gerenciar Orçamentos
- Editar orçamentos existentes
- Excluir orçamentos
- Duplicar com novos dados
- Marcar como vendido

### 4. Cadastros
- Dados da empresa (nome, logo, informações, rodapé)
- Catálogo de itens (por categoria)
- Configuração de porcentagem de lucro
- Edição e exclusão de itens

### 5. Vendas
- Converter orçamento em venda
- Listagem de vendas realizadas
- Separação lucro real × custo do evento
- Resumo financeiro

### 6. Dashboard
- Faturamento total
- Ticket médio
- Total de orçamentos
- Total de convidados
- Vendas realizadas
- Lucro total
- Taxa de conversão
- Gráficos de faturamento por mês
- Distribuição por tipo de evento
- Top 10 itens mais vendidos

### 7. Calendário
- Visualização mensal dos eventos
- Cores por tipo de evento
- Lembretes de próximos eventos (7 dias)
- Resumo do mês
- Clique para ver detalhes

### 8. Modelos
- Casamento Básico
- Evento Corporativo
- Aniversários
- Formatura
- Confraternização
- Criação rápida com templates

## 📁 Estrutura do Projeto

```
budget_generator/
├── client/                    # Frontend React
│   ├── src/
│   │   ├── pages/            # Páginas da aplicação
│   │   ├── components/       # Componentes reutilizáveis
│   │   ├── contexts/         # React Context (estado global)
│   │   ├── lib/              # Utilitários e helpers
│   │   ├── types.ts          # Tipos TypeScript
│   │   ├── App.tsx           # Componente raiz
│   │   └── main.tsx          # Entrada da aplicação
│   ├── public/               # Arquivos estáticos
│   ├── index.html            # HTML principal
│   └── package.json          # Dependências
├── vercel.json               # Configuração do Vercel
├── DEPLOY_VERCEL.md          # Guia de deploy
├── INTEGRACAO_WIX.md         # Guia de integração com Wix
├── README_SETUP.md           # Este arquivo
└── todo.md                   # Rastreamento de features

```

## 🛠️ Tecnologias Utilizadas

| Tecnologia | Propósito |
|-----------|----------|
| **React 19** | Framework frontend |
| **TypeScript** | Type safety |
| **Tailwind CSS 4** | Styling |
| **shadcn/ui** | Componentes UI |
| **Wouter** | Roteamento |
| **date-fns** | Manipulação de datas |
| **recharts** | Gráficos |
| **xlsx** | Exportação Excel |
| **Vite** | Build tool |

## 🎯 Fluxo de Uso Típico

```
1. Acessar a página inicial
   ↓
2. Clicar em "Novo Orçamento"
   ↓
3. Preencher dados do cliente
   ↓
4. Selecionar itens por categoria
   ↓
5. Visualizar cálculos automáticos
   ↓
6. Exportar (PDF/Excel) ou Imprimir
   ↓
7. Converter em Venda (quando confirmado)
   ↓
8. Acompanhar em Dashboard e Calendário
```

## 📊 Dados e Persistência

**Onde os dados são salvos?**
- LocalStorage do navegador (sem servidor necessário)
- Cada usuário tem seus próprios dados isolados
- Dados persistem entre sessões

**Como fazer backup?**
- Exporte para Excel regularmente
- Salve PDFs dos orçamentos importantes

**Sincronização entre dispositivos?**
- Não é automática (dados locais)
- Recomendação: Use Excel para compartilhar entre dispositivos

## 🔐 Segurança

- ✅ Sem envio de dados para servidores externos
- ✅ Sem armazenamento em nuvem (dados locais)
- ✅ Sem necessidade de login/senha
- ✅ HTTPS automático no Vercel
- ✅ Sem cookies de rastreamento

## 🐛 Troubleshooting

### Problema: Dados desaparecem após recarregar
**Solução**: Limpe o cache do navegador ou use navegador em modo normal (não privado)

### Problema: iFrame não funciona no Wix
**Solução**: Verifique se a URL do Vercel está correta e se o Wix permite iFrames

### Problema: Cálculos incorretos
**Solução**: Verifique se a porcentagem de lucro está configurada corretamente em "Cadastros"

### Problema: Exportação não funciona
**Solução**: Verifique se o navegador permite downloads; desabilite bloqueadores de pop-ups

## 📞 Suporte e Documentação

- [Documentação Wix](https://support.wix.com)
- [Documentação Vercel](https://vercel.com/docs)
- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)

## 📝 Licença

Projeto desenvolvido para uso comercial.

## 🎉 Próximos Passos

1. ✅ Faça o deploy no Vercel
2. ✅ Integre com seu site Wix
3. ✅ Teste todas as funcionalidades
4. ✅ Customize cores e dados da empresa
5. ✅ Comece a gerar orçamentos!

---

**Versão**: 2.1  
**Data**: 2024  
**Última atualização**: Novembro 2024

**Desenvolvido com ❤️ para profissionais de eventos**
