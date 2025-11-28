/**
 * Página de Gestão Documental - Gerenciar contratos e operadores
 */

import { useState } from 'react';
import { useLocation } from 'wouter';
import { Card } from '@/components/ui/card';
import { ArrowLeft, Plus, Trash2, Edit2, FileText } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function DocumentManagementPage() {
  const [, navigate] = useLocation();
  const [operators, setOperators] = useState<Array<{ code: string; name: string }>>([]);
  const [newOperator, setNewOperator] = useState({ code: '', name: '' });
  const [contractBase, setContractBase] = useState<{ fileName: string; content: string } | null>(null);
  const [contracts, setContracts] = useState<Array<{ id: string; name: string; createdAt: string }>>([]);
  const [newContractName, setNewContractName] = useState('');
  const [contractContent, setContractContent] = useState('');
  const [showNewContractForm, setShowNewContractForm] = useState(false);

  const handleAddOperator = () => {
    if (newOperator.code && newOperator.name) {
      setOperators([...operators, newOperator]);
      setNewOperator({ code: '', name: '' });
      alert('Operador adicionado com sucesso!');
    }
  };

  const handleDeleteOperator = (code: string) => {
    setOperators(operators.filter(op => op.code !== code));
  };

  const handleUploadContractBase = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const content = event.target?.result as string;
        setContractBase({
          fileName: file.name,
          content: content,
        });
        alert('Arquivo de base contratual carregado com sucesso!');
      };
      reader.readAsText(file);
    }
  };

  const handleDeleteContractBase = () => {
    setContractBase(null);
    alert('Arquivo de base contratual excluído!');
  };

  const handleGenerateContract = () => {
    if (!newContractName || !contractContent) {
      alert('Por favor, preencha o nome e o conteúdo do contrato.');
      return;
    }

    // Substituir operadores no conteúdo
    let finalContent = contractContent;
    operators.forEach(op => {
      const regex = new RegExp(op.code, 'g');
      finalContent = finalContent.replace(regex, op.name);
    });

    const newContract = {
      id: Date.now().toString(),
      name: newContractName,
      createdAt: new Date().toLocaleDateString('pt-BR'),
    };

    setContracts([...contracts, newContract]);
    setNewContractName('');
    setContractContent('');
    setShowNewContractForm(false);
    alert('Contrato gerado com sucesso!');
  };

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => navigate('/')}
            className="p-2 hover:bg-muted rounded-lg transition-colors"
          >
            <ArrowLeft className="w-6 h-6 text-primary" />
          </button>
          <h1 className="text-3xl font-bold text-primary">Gestão Documental</h1>
        </div>

        <Tabs defaultValue="contracts" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-8">
            <TabsTrigger value="contracts">Gerir Contratos</TabsTrigger>
            <TabsTrigger value="config">Configurações</TabsTrigger>
          </TabsList>

          {/* Aba: Gerir Contratos */}
          <TabsContent value="contracts" className="space-y-6">
            <Card className="card-wine p-6">
              <h2 className="text-2xl font-bold text-primary mb-6 flex items-center gap-2">
                <FileText className="w-6 h-6" />
                Gerir Contratos
              </h2>

              <div className="space-y-4 mb-6">
                <button
                  onClick={() => setShowNewContractForm(!showNewContractForm)}
                  className="btn-gold w-full flex items-center justify-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  Novo Contrato
                </button>

                {showNewContractForm && (
                  <Card className="p-4 bg-muted">
                    <div className="space-y-4">
                      <div>
                        <label className="label-wine">Nome do Contrato</label>
                        <input
                          type="text"
                          className="input-wine"
                          value={newContractName}
                          onChange={(e) => setNewContractName(e.target.value)}
                          placeholder="Ex: Contrato de Serviço - Casamento"
                        />
                      </div>

                      <div>
                        <label className="label-wine">Conteúdo do Contrato</label>
                        <textarea
                          className="input-wine h-32"
                          value={contractContent}
                          onChange={(e) => setContractContent(e.target.value)}
                          placeholder="Cole o conteúdo do contrato aqui. Use os operadores como *@1, *@2, etc."
                        />
                        <p className="text-xs text-muted-foreground mt-2">
                          Dica: Use os códigos dos operadores (ex: *@1, *@2) no texto para serem substituídos automaticamente.
                        </p>
                      </div>

                      <div className="flex gap-2">
                        <button
                          onClick={handleGenerateContract}
                          className="btn-wine flex-1"
                        >
                          Gerar Contrato
                        </button>
                        <button
                          onClick={() => setShowNewContractForm(false)}
                          className="btn-wine-outline flex-1"
                        >
                          Cancelar
                        </button>
                      </div>
                    </div>
                  </Card>
                )}
              </div>

              {contracts.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold text-primary mb-4">Contratos Gerados</h3>
                  <div className="space-y-2">
                    {contracts.map((contract) => (
                      <div key={contract.id} className="flex items-center justify-between p-4 bg-muted rounded-lg">
                        <div>
                          <p className="font-semibold text-foreground">{contract.name}</p>
                          <p className="text-sm text-muted-foreground">{contract.createdAt}</p>
                        </div>
                        <button className="p-2 hover:bg-background rounded transition-colors">
                          <Trash2 className="w-4 h-4 text-red-600" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </Card>
          </TabsContent>

          {/* Aba: Configurações */}
          <TabsContent value="config" className="space-y-6">
            {/* Operadores */}
            <Card className="card-wine p-6">
              <h2 className="text-2xl font-bold text-primary mb-6">Alterar Operadores</h2>

              <div className="space-y-4 mb-6">
                <div>
                  <label className="label-wine">Código do Operador (ex: *@1)</label>
                  <input
                    type="text"
                    className="input-wine"
                    value={newOperator.code}
                    onChange={(e) => setNewOperator({ ...newOperator, code: e.target.value })}
                    placeholder="*@1"
                  />
                </div>

                <div>
                  <label className="label-wine">Nome do Operador</label>
                  <input
                    type="text"
                    className="input-wine"
                    value={newOperator.name}
                    onChange={(e) => setNewOperator({ ...newOperator, name: e.target.value })}
                    placeholder="Ex: Data do Evento"
                  />
                </div>

                <button
                  onClick={handleAddOperator}
                  className="btn-gold w-full flex items-center justify-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  Adicionar Operador
                </button>
              </div>

              {operators.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold text-primary mb-4">Operadores Cadastrados</h3>
                  <div className="space-y-2">
                    {operators.map((op) => (
                      <div key={op.code} className="flex items-center justify-between p-4 bg-muted rounded-lg">
                        <div>
                          <p className="font-semibold text-foreground">{op.code}</p>
                          <p className="text-sm text-muted-foreground">{op.name}</p>
                        </div>
                        <button
                          onClick={() => handleDeleteOperator(op.code)}
                          className="p-2 hover:bg-background rounded transition-colors"
                        >
                          <Trash2 className="w-4 h-4 text-red-600" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </Card>

            {/* Base Contratual */}
            <Card className="card-wine p-6">
              <h2 className="text-2xl font-bold text-primary mb-6">Base Contratual</h2>

              <div className="space-y-4">
                {!contractBase ? (
                  <div>
                    <label className="label-wine">Carregar Arquivo .docx</label>
                    <input
                      type="file"
                      accept=".docx"
                      onChange={handleUploadContractBase}
                      className="input-wine"
                    />
                    <p className="text-xs text-muted-foreground mt-2">
                      Selecione um arquivo .docx para usar como base dos contratos.
                    </p>
                  </div>
                ) : (
                  <div className="p-4 bg-muted rounded-lg flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-foreground">{contractBase.fileName}</p>
                      <p className="text-sm text-muted-foreground">Arquivo carregado</p>
                    </div>
                    <button
                      onClick={handleDeleteContractBase}
                      className="p-2 hover:bg-background rounded transition-colors"
                    >
                      <Trash2 className="w-4 h-4 text-red-600" />
                    </button>
                  </div>
                )}
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
