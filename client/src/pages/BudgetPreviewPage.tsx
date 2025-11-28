/**
 * Página de Visualização e Impressão do Orçamento
 */

import React, { useState } from 'react';
import { useLocation } from 'wouter';
import { ArrowLeft, Printer, Download, Eye, EyeOff, FileSpreadsheet, ShoppingCart, MessageCircle, Copy, Check } from 'lucide-react';
import { useBudgetContext } from '@/contexts/BudgetContext';
import { exportBudgetToExcel } from '@/lib/excel-export';
import { generateWhatsAppMessage, openWhatsAppWeb, copyToClipboard, isValidBrazilianPhone } from '@/lib/whatsapp';

export default function BudgetPreviewPage(props: any) {
  const budgetId = props.params?.budgetId || '';
  const [, navigate] = useLocation();
  const { getBudget, state, convertToSale, getSaleByBudgetId } = useBudgetContext();
  const sale = budgetId ? getSaleByBudgetId(budgetId) : undefined;
  const [hideSensitiveData, setHideSensitiveData] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [showConvertModal, setShowConvertModal] = useState(false);
  const [showWhatsAppModal, setShowWhatsAppModal] = useState(false);
  const [copiedToClipboard, setCopiedToClipboard] = useState(false);

  const budget = budgetId ? getBudget(budgetId) : null;

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPDF = () => {
    window.print();
    alert('Use a opção "Salvar como PDF" do navegador para salvar o orçamento em PDF.');
  };

  const handleGenerateUpdatedCopy = () => {
    if (budget) {
      const { addNewBudget } = useBudgetContext();
      const newBudgetData = {
        clientData: budget.clientData,
        selectedItems: budget.selectedItems,
        discountType: budget.discountType,
        discountValue: budget.discountValue,
        subtotal: budget.subtotal,
        discountAmount: budget.discountAmount,
        profitAmount: budget.profitAmount,
        total: budget.total,
      };
      addNewBudget(newBudgetData);
      alert('Cópia atualizada do orçamento criada com sucesso!');
      navigate('/consult-budgets');
    }
  };

  const handleExportExcel = () => {
    if (budget) {
      exportBudgetToExcel(budget, state.company.name);
    }
  };

  const handleConvertToSale = () => {
    if (budget) {
      convertToSale(budget.id);
      alert('Orçamento convertido em venda com sucesso!');
      setShowConvertModal(false);
      navigate('/sales');
    }
  };

  const handleSendWhatsApp = () => {
    if (!budget || !budget.clientData.phone) {
      alert('Por favor, adicione o numero de telefone do cliente.');
      return;
    }

    if (!isValidBrazilianPhone(budget.clientData.phone)) {
      alert('Numero de telefone invalido. Use o formato: (11) 99999-9999 ou 11999999999');
      return;
    }

    const message = generateWhatsAppMessage(budget, state.company.name);
    openWhatsAppWeb(budget.clientData.phone, message);
  };

  const handleCopyMessage = async () => {
    if (!budget) return;
    const message = generateWhatsAppMessage(budget, state.company.name);
    const success = await copyToClipboard(message);
    if (success) {
      setCopiedToClipboard(true);
      setTimeout(() => setCopiedToClipboard(false), 2000);
    }
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('pt-BR');
  };

  if (!budget) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-primary mb-4">
            Orçamento não encontrado
          </h1>
          <button
            onClick={() => navigate('/consult-budgets')}
            className="btn-wine"
          >
            Voltar para Consultar Orçamentos
          </button>
        </div>
      </div>
    );
  }

  const groupedItems = budget.selectedItems.reduce(
    (acc: Record<string, any[]>, item: any) => {
      if (!acc[item.category]) {
        acc[item.category] = [];
      }
      acc[item.category].push(item);
      return acc;
    },
    {}
  );

  const categoryLabels: Record<string, string> = {
    entrada: 'Entradas',
    prato_principal: 'Prato Principal',
    sobremesa: 'Sobremesa',
    bebida: 'Bebidas',
    special_line: 'Special Line',
    extra: 'Extras',
    fixo: 'Itens Fixos',
    equipe: 'Equipe',
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Barra de Ações (não imprime) */}
      <div className="no-print sticky top-0 bg-primary text-primary-foreground p-4 shadow-lg z-50">
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/consult-budgets')}
              className="p-2 hover:bg-primary/80 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <h1 className="text-2xl font-bold">Visualizar Orçamento</h1>
          </div>
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => setHideSensitiveData(!hideSensitiveData)}
              className="flex items-center gap-2 bg-primary-foreground text-primary px-4 py-2 rounded-lg hover:bg-primary-foreground/90 transition-colors font-semibold text-sm"
            >
              {hideSensitiveData ? (
                <>
                  <Eye className="w-4 h-4" />
                  Mostrar Detalhes
                </>
              ) : (
                <>
                  <EyeOff className="w-4 h-4" />
                  Ocultar Detalhes
                </>
              )}
            </button>
            <button
              onClick={handleExportExcel}
              className="flex items-center gap-2 bg-primary-foreground text-primary px-4 py-2 rounded-lg hover:bg-primary-foreground/90 transition-colors font-semibold text-sm"
            >
              <FileSpreadsheet className="w-4 h-4" />
              Excel
            </button>
            <button
              onClick={handlePrint}
              className="flex items-center gap-2 bg-primary-foreground text-primary px-4 py-2 rounded-lg hover:bg-primary-foreground/90 transition-colors font-semibold text-sm"
            >
              <Printer className="w-4 h-4" />
              Imprimir
            </button>
            <button
              onClick={handleDownloadPDF}
              className="flex items-center gap-2 bg-accent text-accent-foreground px-4 py-2 rounded-lg hover:bg-accent/90 transition-colors font-semibold text-sm"
            >
              <Download className="w-4 h-4" />
              Salvar PDF
            </button>
            <button
              onClick={() => setShowDetails(!showDetails)}
              className="flex items-center gap-2 bg-primary-foreground text-primary px-4 py-2 rounded-lg hover:bg-primary-foreground/90 transition-colors font-semibold text-sm"
            >
              {showDetails ? (
                <>Ocultar Descrição</>
              ) : (
                <>Exibir Descrição</>
              )}
            </button>
            <button
              onClick={handleGenerateUpdatedCopy}
              className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition-colors font-semibold text-sm"
            >
              <Copy className="w-4 h-4" />
              Cópia Atualizada
            </button>
            <button
              onClick={() => setShowWhatsAppModal(true)}
              className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors font-semibold text-sm"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp
            </button>
            {!budget.isSold && (
              <button
                onClick={() => setShowConvertModal(true)}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors font-semibold text-sm"
              >
                <ShoppingCart className="w-4 h-4" />
                Converter em Venda
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Conteúdo do Orçamento (imprimível) */}
      <div className="max-w-4xl mx-auto p-8 bg-white">
        {/* Cabeçalho */}
        <div className="text-center border-b-2 border-primary pb-6 mb-6">
          {state.company.logo && (
            <img
              src={state.company.logo}
              alt="Logo"
              className="h-24 mx-auto mb-4"
            />
          )}
          <h1 className="text-4xl font-bold text-primary">{state.company.name}</h1>
          <p className="text-muted-foreground whitespace-pre-wrap mt-2">
            {state.company.companyInfo}
          </p>
        </div>

        {/* Dados do Cliente */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-primary mb-4">Dados do Cliente</h2>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="font-semibold text-primary">Nome</p>
                <p className="text-black">{budget.clientData.name}</p>
              </div>
              <div>
                <p className="font-semibold text-primary">Tipo de Evento</p>
                <p className="text-black">{budget.clientData.eventType}</p>
              </div>
              <div>
                <p className="font-semibold text-primary">Data do Evento</p>
                <p className="text-black">{formatDate(budget.clientData.eventDate)}</p>
              </div>
              <div>
                <p className="font-semibold text-primary">Número de Convidados</p>
                <p className="text-black">{budget.clientData.guestCount}</p>
              </div>
              <div className="col-span-2">
                <p className="font-semibold text-primary">Local</p>
                <p className="text-black">{budget.clientData.location}</p>
              </div>
            </div>
        </div>

        {/* Itens por Categoria */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-primary mb-4">Itens Selecionados</h2>
          {Object.entries(groupedItems).map(([category, items]) => (
            <div key={category} className="mb-6">
              <h3 className="text-lg font-semibold text-primary mb-3">
                {categoryLabels[category] || category}
              </h3>
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="border-b-2 border-primary">
                    <th className="text-left py-2 px-2">Item</th>
                    <th className="text-center py-2 px-2">Quantidade</th>
                    {!hideSensitiveData && (
                      <>
                        <th className="text-right py-2 px-2">Valor Unitário</th>
                        <th className="text-right py-2 px-2">Subtotal</th>
                      </>
                    )}
                  </tr>
                </thead>
                <tbody>
                  {items.map((item) => {
                    const itemDetails = state.items.find(i => i.id === item.itemId);
                    return (
                      <React.Fragment key={item.itemId}>
                        <tr className="border-b border-muted">
                          <td className="py-2 px-2 text-black">{item.name}</td>
                          <td className="text-center py-2 px-2 text-black">{item.quantity}</td>
                          {!hideSensitiveData && (
                            <>
                              <td className="text-right py-2 px-2 text-black">
                                R$ {item.costPerUnit.toFixed(2)}
                              </td>
                              <td className="text-right py-2 px-2 text-black">
                                R$ {item.subtotal.toFixed(2)}
                              </td>
                            </>
                          )}
                        </tr>
                        {showDetails && itemDetails?.description && (
                          <tr className="bg-gray-50">
                            <td colSpan={4} className="py-1 px-4 text-xs text-gray-600 italic">
                              {itemDetails.description}
                            </td>
                          </tr>
                        )}
                      </React.Fragment>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ))}
        </div>

        {/* Resumo Financeiro */}
        <div className="mb-8 border-t-2 border-primary pt-6">
          <h2 className="text-xl font-bold text-primary mb-4">Resumo Financeiro</h2>
          <div className="space-y-2 text-sm max-w-xs ml-auto">
            {!hideSensitiveData && (
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span>R$ {budget.subtotal.toFixed(2)}</span>
              </div>
            )}
            {budget.discountAmount && budget.discountAmount > 0 && !hideSensitiveData && (
              <div className="flex justify-between text-green-600">
                <span>Desconto:</span>
                <span>-R$ {budget.discountAmount.toFixed(2)}</span>
              </div>
            )}
            {!hideSensitiveData && (
              <div className="flex justify-between border-t border-muted pt-2">
                <span className="font-semibold">Lucro:</span>
                <span className="font-semibold">R$ {budget.profitAmount.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between text-lg font-bold text-primary border-t-2 border-primary pt-2">
              <span>TOTAL:</span>
              <span>R$ {budget.total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Rodapé */}
        {state.company.footerNotes && (
          <div className="border-t-2 border-primary pt-6 text-center text-sm text-muted-foreground">
            <p className="whitespace-pre-wrap">{state.company.footerNotes}</p>
          </div>
        )}

        {/* Informações de Geração */}
        <div className="text-center text-xs text-muted-foreground mt-8 pt-6 border-t border-muted">
          <p>Orçamento gerado em: {formatDate(budget.createdAt)}</p>
          {budget.updatedAt && budget.updatedAt !== budget.createdAt && (
            <p>Última atualização: {formatDate(budget.updatedAt)}</p>
          )}
        </div>
      </div>

      {/* Modal de Conversão em Venda */}
      {showConvertModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-40">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h2 className="text-2xl font-bold text-primary mb-4">
              Converter em Venda?
            </h2>
            <p className="text-muted-foreground mb-6">
              Tem certeza que deseja converter este orçamento em uma venda realizada?
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowConvertModal(false)}
                className="flex-1 px-4 py-2 border-2 border-primary text-primary rounded-lg hover:bg-primary/10 transition-colors font-semibold"
              >
                Cancelar
              </button>
              <button
                onClick={handleConvertToSale}
                className="flex-1 btn-wine"
              >
                Converter
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal de WhatsApp */}
      {showWhatsAppModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-40">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h2 className="text-2xl font-bold text-primary mb-4">
              Enviar via WhatsApp
            </h2>
            
            {!budget.clientData.phone ? (
              <div>
                <p className="text-muted-foreground mb-4">
                  Nenhum número de telefone cadastrado para este cliente.
                </p>
                <button
                  onClick={() => setShowWhatsAppModal(false)}
                  className="w-full px-4 py-2 border-2 border-primary text-primary rounded-lg hover:bg-primary/10 transition-colors font-semibold"
                >
                  Fechar
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="bg-muted p-3 rounded-lg text-sm">
                  <p className="font-semibold text-primary mb-2">Telefone do cliente:</p>
                  <p>{budget.clientData.phone}</p>
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={handleCopyMessage}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 border-2 border-primary text-primary rounded-lg hover:bg-primary/10 transition-colors font-semibold"
                  >
                    {copiedToClipboard ? (
                      <>
                        <Check className="w-4 h-4" />
                        Copiado!
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        Copiar Mensagem
                      </>
                    )}
                  </button>
                  <button
                    onClick={handleSendWhatsApp}
                    className="flex-1 flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors font-semibold"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Enviar
                  </button>
                </div>
                <button
                  onClick={() => setShowWhatsAppModal(false)}
                  className="w-full px-4 py-2 border-2 border-muted text-muted-foreground rounded-lg hover:bg-muted transition-colors font-semibold"
                >
                  Cancelar
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
