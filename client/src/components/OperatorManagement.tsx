/**
 * Componente para gerenciar operadores de contratos
 */

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useBudgetContext } from '@/contexts/BudgetContext';
import { Operator } from '@/types';
import { Edit2, Trash2, Plus } from 'lucide-react';
import { toast } from 'sonner';

export default function OperatorManagement() {
  const { state } = useBudgetContext();
  const [editingOperator, setEditingOperator] = useState<Operator | null>(null);
  const [editValue, setEditValue] = useState('');
  const [newOperatorCode, setNewOperatorCode] = useState('');
  const [newOperatorName, setNewOperatorName] = useState('');

  const handleEditOperator = (operator: Operator) => {
    setEditingOperator(operator);
    setEditValue(operator.value);
  };

  const handleSaveEdit = () => {
    if (!editingOperator) return;
    // Aqui você atualizaria o operador no contexto
    toast.success(`Operador ${editingOperator.code} atualizado`);
    setEditingOperator(null);
  };

  const handleDeleteOperator = (code: string) => {
    if (code.match(/^\*@\d+$/)) {
      toast.error('Não é possível deletar operadores padrão');
      return;
    }
    // Aqui você deletaria o operador no contexto
    toast.success(`Operador ${code} removido`);
  };

  const handleAddOperator = () => {
    if (!newOperatorCode.trim() || !newOperatorName.trim()) {
      toast.error('Preencha código e nome do operador');
      return;
    }
    // Aqui você adicionaria o novo operador no contexto
    toast.success(`Operador ${newOperatorCode} criado`);
    setNewOperatorCode('');
    setNewOperatorName('');
  };

  const defaultOperators = state.operators.filter(op => op.code.match(/^\*@\d+$/));
  const customOperators = state.operators.filter(op => !op.code.match(/^\*@\d+$/));

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-primary mb-2">Gerenciar Operadores</h3>
        <p className="text-sm text-muted-foreground">
          Visualize, edite ou crie operadores para substituição em contratos
        </p>
      </div>

      {/* Operadores Padrão */}
      <Card>
        <CardHeader>
          <CardTitle>Operadores Padrão (29)</CardTitle>
          <CardDescription>
            Operadores pré-configurados do sistema (*@1 a *@29)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {defaultOperators.map(operator => (
              <div key={operator.code} className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50">
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <code className="bg-primary/10 text-primary px-2 py-1 rounded text-sm font-mono">
                      {operator.code}
                    </code>
                    <div>
                      <p className="font-medium text-sm">{operator.name}</p>
                      {operator.value && (
                        <p className="text-xs text-muted-foreground truncate">
                          Valor: {operator.value}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleEditOperator(operator)}
                  className="text-blue-600 hover:text-blue-700"
                >
                  <Edit2 className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Operadores Customizados */}
      {customOperators.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Operadores Customizados</CardTitle>
            <CardDescription>
              Operadores criados por você
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {customOperators.map(operator => (
                <div key={operator.code} className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50">
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <code className="bg-accent/10 text-accent px-2 py-1 rounded text-sm font-mono">
                        {operator.code}
                      </code>
                      <div>
                        <p className="font-medium text-sm">{operator.name}</p>
                        {operator.value && (
                          <p className="text-xs text-muted-foreground truncate">
                            Valor: {operator.value}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleEditOperator(operator)}
                      className="text-blue-600 hover:text-blue-700"
                    >
                      <Edit2 className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDeleteOperator(operator.code)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Adicionar Novo Operador */}
      <Card>
        <CardHeader>
          <CardTitle>Adicionar Novo Operador</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium">Código do Operador</label>
              <Input
                placeholder="Ex: *@30"
                value={newOperatorCode}
                onChange={(e) => setNewOperatorCode(e.target.value)}
                className="mt-1"
              />
            </div>
            <div>
              <label className="text-sm font-medium">Nome do Operador</label>
              <Input
                placeholder="Ex: Campo Customizado"
                value={newOperatorName}
                onChange={(e) => setNewOperatorName(e.target.value)}
                className="mt-1"
              />
            </div>
          </div>
          <Button onClick={handleAddOperator} className="w-full bg-primary">
            <Plus className="w-4 h-4 mr-2" />
            Adicionar Operador
          </Button>
        </CardContent>
      </Card>

      {/* Modal de Edição */}
      {editingOperator && (
        <Dialog open={!!editingOperator} onOpenChange={() => setEditingOperator(null)}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Editar Operador</DialogTitle>
              <DialogDescription>
                Atualize o valor do operador {editingOperator.code}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium">Código</label>
                <Input disabled value={editingOperator.code} className="mt-1" />
              </div>
              <div>
                <label className="text-sm font-medium">Nome</label>
                <Input disabled value={editingOperator.name} className="mt-1" />
              </div>
              <div>
                <label className="text-sm font-medium">Valor</label>
                <Input
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                  placeholder="Digite o valor"
                  className="mt-1"
                />
              </div>
              <div className="flex gap-4 justify-end">
                <Button variant="outline" onClick={() => setEditingOperator(null)}>
                  Cancelar
                </Button>
                <Button onClick={handleSaveEdit} className="bg-primary">
                  Salvar
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
