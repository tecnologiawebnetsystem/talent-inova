"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { AlertCircle, Building2, CreditCard, FileText, Settings, Save, DollarSign } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"

export default function ConfigFaturamento() {
  const [valorHora, setValorHora] = useState("150.00")
  const [faturamentoAutomatico, setFaturamentoAutomatico] = useState(true)
  const [diasVencimento, setDiasVencimento] = useState("30")

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Configurar Faturamento</h1>
            <p className="text-gray-600 mt-1">Configure suas informações de faturamento e dados bancários</p>
          </div>
          <Badge variant="secondary" className="bg-orange-100 text-orange-800">
            <Building2 className="w-4 h-4 mr-1" />
            Prestador PJ
          </Badge>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Configurações de Valor */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-green-600" />
                Configurações de Valor
              </CardTitle>
              <CardDescription>Configure seu valor por hora e condições de faturamento</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="valor-hora">Valor por Hora (R$)</Label>
                <Input
                  id="valor-hora"
                  type="number"
                  step="0.01"
                  value={valorHora}
                  onChange={(e) => setValorHora(e.target.value)}
                  className="text-lg font-semibold"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="dias-vencimento">Prazo de Vencimento (dias)</Label>
                <Select value={diasVencimento} onValueChange={setDiasVencimento}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="15">15 dias</SelectItem>
                    <SelectItem value="30">30 dias</SelectItem>
                    <SelectItem value="45">45 dias</SelectItem>
                    <SelectItem value="60">60 dias</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Faturamento Automático</Label>
                  <p className="text-sm text-gray-600">Gerar fatura automaticamente no final do mês</p>
                </div>
                <Switch checked={faturamentoAutomatico} onCheckedChange={setFaturamentoAutomatico} />
              </div>
            </CardContent>
          </Card>

          {/* Dados Bancários */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-blue-600" />
                Dados Bancários
              </CardTitle>
              <CardDescription>Informações para recebimento dos pagamentos</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="banco">Banco</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione o banco" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="001">Banco do Brasil</SelectItem>
                      <SelectItem value="104">Caixa Econômica</SelectItem>
                      <SelectItem value="237">Bradesco</SelectItem>
                      <SelectItem value="341">Itaú</SelectItem>
                      <SelectItem value="033">Santander</SelectItem>
                      <SelectItem value="260">Nu Pagamentos</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="agencia">Agência</Label>
                  <Input id="agencia" placeholder="0000" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="conta">Conta</Label>
                  <Input id="conta" placeholder="00000-0" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="tipo-conta">Tipo de Conta</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Tipo" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="corrente">Conta Corrente</SelectItem>
                      <SelectItem value="poupanca">Conta Poupança</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="pix">Chave PIX (opcional)</Label>
                <Input id="pix" placeholder="CPF, CNPJ, e-mail ou telefone" />
              </div>
            </CardContent>
          </Card>

          {/* Informações Fiscais */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-purple-600" />
                Informações Fiscais
              </CardTitle>
              <CardDescription>Dados para emissão de notas fiscais</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="cnpj">CNPJ</Label>
                <Input id="cnpj" placeholder="00.000.000/0000-00" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="razao-social">Razão Social</Label>
                <Input id="razao-social" placeholder="Nome da empresa" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="inscricao-municipal">Inscrição Municipal</Label>
                <Input id="inscricao-municipal" placeholder="000000000" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="regime-tributario">Regime Tributário</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione o regime" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="simples">Simples Nacional</SelectItem>
                    <SelectItem value="presumido">Lucro Presumido</SelectItem>
                    <SelectItem value="real">Lucro Real</SelectItem>
                    <SelectItem value="mei">MEI</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Preferências de Faturamento */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="w-5 h-5 text-gray-600" />
                Preferências
              </CardTitle>
              <CardDescription>Configure suas preferências de faturamento</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="descricao-servico">Descrição Padrão do Serviço</Label>
                <Textarea id="descricao-servico" placeholder="Serviços de consultoria em tecnologia..." rows={3} />
              </div>

              <div className="space-y-2">
                <Label htmlFor="observacoes">Observações da Nota Fiscal</Label>
                <Textarea id="observacoes" placeholder="Observações que aparecerão na nota fiscal..." rows={2} />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Enviar NF por E-mail</Label>
                  <p className="text-sm text-gray-600">Enviar automaticamente por e-mail após aprovação</p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Notificar Vencimento</Label>
                  <p className="text-sm text-gray-600">Receber notificações sobre vencimentos</p>
                </div>
                <Switch defaultChecked />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Alert de Informações */}
        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            <strong>Importante:</strong> Mantenha suas informações sempre atualizadas para evitar problemas no
            faturamento e recebimento dos pagamentos.
          </AlertDescription>
        </Alert>

        {/* Botões de Ação */}
        <div className="flex justify-end gap-4">
          <Button variant="outline">Cancelar</Button>
          <Button className="bg-primary hover:bg-primary/90">
            <Save className="w-4 h-4 mr-2" />
            Salvar Configurações
          </Button>
        </div>
      </div>
    </DashboardLayout>
  )
}
