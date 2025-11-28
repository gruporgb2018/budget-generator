# Budget Generator - TODO

## Fase 1: Estrutura e Configuração
- [x] Definir tema de cores (Vinho, Branco, Amarelo Ouro) no Tailwind e CSS
- [x] Criar estrutura de dados (tipos TypeScript) para Empresa, Itens, Orçamentos
- [x] Implementar sistema de persistência com LocalStorage

## Fase 2: Interface de Usuário (UI)
- [x] Página inicial com logo centralizada e 4 botões de navegação
- [x] Página de "Novo Orçamento"
- [x] Página de "Consultar Orçamentos" com busca por nome
- [x] Página de "Gerenciar Orçamentos" (Editar/Excluir)
- [x] Página de "Cadastros" (Empresa, Itens, Rodapé)

## Fase 3: Funcionalidades de Cadastro
- [x] Cadastro de dados da empresa (Nome, Logo, Dados, Observações)
- [x] Cadastro de itens (Pacotes, Entradas, Prato Principal, Sobremesa, Bebidas, Special Line, Extras, Fixos, Equipe)
- [x] Cadastro de porcentagem de lucro
- [x] Edição e exclusão de itens

## Fase 4: Funcionalidades de Orçamento
- [x] Criação de novo orçamento (dados do cliente)
- [x] Seleção de itens por categoria
- [x] Cálculo automático (Valor do item × Número de convidados)
- [x] Aplicação de porcentagem de lucro
- [x] Geração de página formatada com cabeçalho, categorias, total e rodapé

## Fase 5: Consulta e Gerenciamento
- [x] Listagem de todos os orçamentos salvos
- [x] Busca de orçamentos por nome do cliente
- [x] Edição de orçamento existente
- [x] Exclusão de orçamento
- [x] Visualização de orçamento (preview)

## Fase 6: Exportação e Impressão
- [x] Formatação da página de orçamento para impressão
- [x] Opção de salvar em PDF (via navegador)
- [x] Estilos de impressão (print CSS)

## Fase 7: Refinamento e Testes
- [x] Testes de usabilidade
- [x] Validação de dados de entrada
- [x] Tratamento de erros
- [x] Otimização de performance
- [x] Preparação para integração com Wix

## Fase 8: Documentação e Entrega
- [x] Documentação de uso
- [x] Instruções de integração com Wix

## Fase 9: Correções de Bugs e Melhorias
- [x] Corrigir: Logo não aparece no cabeçalho do orçamento
- [x] Corrigir: Dados de rodapé não aparecem na saída
- [x] Alterar: Campo "Endereço" para "Informações da Empresa" (2 linhas)
- [x] Implementar: Logo da empresa em ambos os locais (inicial + cabeçalho)
- [x] Implementar: Opção "Ocultar itens sensíveis" na visualização

## Fase 10: Novas Funcionalidades Avançadas
- [x] Implementar: Campo de desconto (percentual ou fixo) na criação do orçamento
- [x] Implementar: Histórico de alterações com timestamps
- [x] Implementar: Exportação para Excel (.xlsx)

## Fase 11: Modelos de Orçamento e Dashboard
- [x] Implementar: Modelos pré-configurados (Casamento Básico, Evento Corporativo, etc)
- [x] Implementar: Dashboard com gráficos de análise
- [x] Corrigir: Botão "Ocultar Detalhes" - manter nome e quantidade, ocultar valores

## Fase 12: Funcionalidade de Duplicar Orçamento
- [x] Implementar: Botão "Duplicar" em ConsultBudgetsPage
- [x] Implementar: Botão "Duplicar" em ManageBudgetsPage
- [x] Implementar: Modal/Página para editar dados ao duplicar
- [x] Implementar: Função de clonagem no BudgetContext

## Fase 13: Conversão de Orçamento em Venda
- [x] Atualizar tipo Budget para incluir campo de venda
- [x] Implementar: Botão "Converter em Venda" em BudgetPreviewPage
- [x] Criar: Tipo Sale com dados de venda
- [x] Implementar: Página SalesPage com listagem de vendas
- [x] Implementar: Cálculos de lucro real vs custo do evento
- [x] Atualizar: Dashboard com métricas de vendas
- [x] Adicionar: Botão "Vendas" na página inicial

## Fase 14: Agendamento de Eventos com Calendário
- [x] Implementar: Página de Calendário com visualização mensal
- [x] Implementar: Cores por tipo de evento
- [x] Implementar: Sistema de lembretes para eventos próximos
- [x] Implementar: Modal de detalhes do evento ao clicar
- [x] Implementar: Sincronização com datas de orçamentos
- [x] Adicionar: Botão "Calendário" na página inicial

## Fase 15: Preparação para Deploy no Vercel
- [x] Criar arquivo vercel.json com configurações
- [x] Otimizar build para produção
- [x] Criar guia de deploy passo-a-passo
- [x] Criar documentação de integração com Wix
- [x] Testar build local antes do deploy

## Fase 16: Integração com WhatsApp Business
- [x] Implementar: Botão "Enviar via WhatsApp" na visualização de orçamento
- [x] Implementar: Geração de mensagem formatada com resumo
- [x] Implementar: Link para PDF do orçamento
- [x] Implementar: Opção de copiar mensagem
- [x] Implementar: Campo de telefone do cliente
- [x] Testar: Integração com WhatsApp Web

## Fase 17: Sincronização com Nuvem (Firebase)
- [ ] Configurar Firebase Realtime Database
- [ ] Implementar autenticação anônima
- [ ] Criar serviço de sincronização de dados
- [ ] Adicionar interface de backup/restore
- [ ] Implementar indicador de sincronização
- [ ] Testar sincronização multi-dispositivo
- **STATUS: PAUSADO - Retomar após conclusão de outras tarefas**

## Fase 18: Sistema de Multiplicador de Itens por Pessoa
- [x] Adicionar campo multiplicador no tipo BudgetItem
- [x] Atualizar interface de cadastro com campo multiplicador
- [x] Atualizar lógica de cálculo para usar multiplicador
- [x] Atualizar visualização de orçamento
- [x] Testar com exemplos (100 convidados × 8 multiplicador = 800 itens)

## Fase 19: Alterações Visuais e de Nomenclatura
- [x] Alterar subtítulo para "Gestão integrada para eventos"
- [x] Alterar cor do corpo e descrição para preto na visualização de orçamento
- [x] Manter cor dos títulos e subtítulos na cor atual (vinho)

## Fase 20: Nova Categoria e Ordem de Itens
- [x] Adicionar categoria "Materiais Locados" entre "Special Line" e "Itens Fixos"
- [x] Manter ordem pré-definida ao editar orçamento
- [x] Garantir ordem correta na visualização

## Fase 21: Funcionalidades de Orçamento Avançadas
- [x] Botão "Gerar Cópia Atualizada" do orçamento
- [x] Melhorar "Ocultar Detalhes" para incluir subtotal e lucro
- [x] Adicionar opção "Exibir Detalhes" com descrição dos produtos

## Fase 22: Área de Gestão Documental
- [x] Criar nova área "Gestão Documental" no menu principal
- [x] Implementar "Gerir Contratos" com opções (Novo, Editar, Exibir, Alterar Configs)
- [x] Implementar sistema de operadores (*@1 a *@50)
- [x] Implementar substituição de máscara em contratos
- [x] Implementar upload/gerenciamento de arquivo .docx base
- [x] Testar geração de contratos com substituição de operadores


## Fase 23: Integração com Google Drive
- [ ] Configurar autenticação com Google Drive API
- [ ] Implementar serviço de sincronização com Google Drive
- [ ] Criar interface de backup e restauração de dados
- [ ] Implementar sincronização multi-dispositivo em tempo real
- [ ] Adicionar indicador de status de sincronização
- [ ] Testar sincronização e entregar solução


## Fase 23: Integração com Google Drive (CONCLUÍDA)
- [x] Configurar autenticação com Google Drive API
- [x] Implementar serviço de sincronização com Google Drive
- [x] Criar interface de backup e restauração de dados
- [x] Implementar sincronização multi-dispositivo em tempo real
- [x] Adicionar indicador de status de sincronização
- [x] Testar sincronização e entregar solução


## Fase 24: Melhorias de Layout e Correções
- [x] Reorganizar layout da tela inicial para telas grandes
- [x] Corrigir caracteres acentuados (encoding UTF-8)
- [ ] Investigar e corrigir erro de compilação
- [ ] Esclarecer sobre criação de versão APK


## Fase 25: Sistema Completo de Contratos (29 Campos)
- [ ] Atualizar tipos de dados para operadores e contratos
- [ ] Criar formulário "Novo Contrato" com 29 campos em 3 categorias
- [ ] Implementar aba "Gestão Documental" em Configurações com CRUD de operadores
- [ ] Criar operadores padrão (1-29) automaticamente
- [ ] Testar sistema de contratos e operadores
