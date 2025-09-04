"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DashboardLayout } from "@/components/dashboard-layout"
import { FileText, Download, Eye, Calendar, Building, User, Phone, MapPin, Printer } from "lucide-react"

export default function ComprovanteRendaPage() {
  const [tipoComprovante, setTipoComprovante] = useState("")
  const [finalidade, setFinalidade] = useState("")
  const [observacoes, setObservacoes] = useState("")

  const dadosFuncionario = {
    nome: "João Silva Santos",
    cpf: "123.456.789-00",
    rg: "12.345.678-9",
    cargo: "Analista de Sistemas Sênior",
    departamento: "Tecnologia da Informação",
    dataAdmissao: "15/03/2020",
    salarioBruto: 8500.0,
    salarioLiquido: 6800.0,
    email: "joao.silva@empresa.com",
    telefone: "(11) 99999-9999",
    endereco: "Rua das Flores, 123 - São Paulo, SP",
  }

  const dadosEmpresa = {
    razaoSocial: "Talent Inova Tecnologia Ltda",
    cnpj: "12.345.678/0001-90",
    endereco: "Av. Paulista, 1000 - São Paulo, SP",
    telefone: "(11) 3333-4444",
    email: "rh@talentinova.com.br",
  }

  const tiposComprovante = [
    { value: "renda", label: "Comprovante de Renda" },
    { value: "vinculo", label: "Declaração de Vínculo Empregatício" },
    { value: "salario", label: "Declaração de Salário" },
    { value: "tempo_servico", label: "Tempo de Serviço" },
    { value: "completo", label: "Declaração Completa" },
  ]

  const finalidades = [
    "Financiamento Imobiliário",
    "Financiamento Veicular",
    "Cartão de Crédito",
    "Empréstimo Bancário",
    "Locação de Imóvel",
    "Comprovação de Renda",
    "Processo Judicial",
    "Outros",
  ]

  const gerarComprovante = () => {
    if (!tipoComprovante || !finalidade) {
      alert("Preencha todos os campos obrigatórios")
      return
    }

    // Simular geração do comprovante
    alert("Comprovante gerado com sucesso! Será enviado por email em até 24 horas.")
  }

  const visualizarPrevia = () => {
    if (!tipoComprovante) {
      alert("Selecione o tipo de comprovante primeiro")
      return
    }

    // Simular visualização
    alert("Abrindo prévia do documento...")
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Comprovante de Renda</h1>
            <p className="text-muted-foreground">Gere declarações e comprovantes de renda com validade jurídica</p>
          </div>
          <Badge className="bg-blue-100 text-blue-800 w-fit">
            <FileText className="h-4 w-4 mr-2" />
            Documentos Oficiais
          </Badge>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Formulário de Solicitação */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Solicitar Comprovante
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium">Tipo de Comprovante *</label>
                <Select value={tipoComprovante} onValueChange={setTipoComprovante}>
                  <SelectTrigger className="mt-2">
                    <SelectValue placeholder="Selecione o tipo" />
                  </SelectTrigger>
                  <SelectContent>
                    {tiposComprovante.map((tipo) => (
                      <SelectItem key={tipo.value} value={tipo.value}>
                        {tipo.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium">Finalidade *</label>
                <Select value={finalidade} onValueChange={setFinalidade}>
                  <SelectTrigger className="mt-2">
                    <SelectValue placeholder="Para que será usado?" />
                  </SelectTrigger>
                  <SelectContent>
                    {finalidades.map((fim) => (
                      <SelectItem key={fim} value={fim}>
                        {fim}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium">Observações (Opcional)</label>
                <Input
                  value={observacoes}
                  onChange={(e) => setObservacoes(e.target.value)}
                  placeholder="Informações adicionais..."
                  className="mt-2"
                />
              </div>

              <div className="flex gap-2 pt-4">
                <Button onClick={visualizarPrevia} variant="outline" className="flex-1 bg-transparent">
                  <Eye className="h-4 w-4 mr-2" />
                  Prévia
                </Button>
                <Button onClick={gerarComprovante} className="flex-1">
                  <Download className="h-4 w-4 mr-2" />
                  Gerar
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Dados do Funcionário */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                Seus Dados
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Nome:</span>
                  <p className="font-medium">{dadosFuncionario.nome}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">CPF:</span>
                  <p className="font-medium">{dadosFuncionario.cpf}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Cargo:</span>
                  <p className="font-medium">{dadosFuncionario.cargo}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Departamento:</span>
                  <p className="font-medium">{dadosFuncionario.departamento}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Admissão:</span>
                  <p className="font-medium">{dadosFuncionario.dataAdmissao}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Salário Bruto:</span>
                  <p className="font-medium text-green-600">
                    R$ {dadosFuncionario.salarioBruto.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t">
                <h4 className="font-medium mb-3 flex items-center gap-2">
                  <Building className="h-4 w-4" />
                  Dados da Empresa
                </h4>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <Building className="h-3 w-3 text-muted-foreground" />
                    <span>{dadosEmpresa.razaoSocial}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FileText className="h-3 w-3 text-muted-foreground" />
                    <span>CNPJ: {dadosEmpresa.cnpj}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-3 w-3 text-muted-foreground" />
                    <span>{dadosEmpresa.endereco}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-3 w-3 text-muted-foreground" />
                    <span>{dadosEmpresa.telefone}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Histórico de Solicitações */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Histórico de Solicitações
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                {
                  id: 1,
                  tipo: "Comprovante de Renda",
                  finalidade: "Financiamento Imobiliário",
                  data: "2024-01-25",
                  status: "aprovado",
                },
                {
                  id: 2,
                  tipo: "Declaração de Vínculo",
                  finalidade: "Cartão de Crédito",
                  data: "2024-01-15",
                  status: "aprovado",
                },
                {
                  id: 3,
                  tipo: "Tempo de Serviço",
                  finalidade: "Processo Judicial",
                  data: "2024-01-10",
                  status: "pendente",
                },
              ].map((solicitacao) => (
                <div key={solicitacao.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <h4 className="font-medium">{solicitacao.tipo}</h4>
                    <p className="text-sm text-muted-foreground">Finalidade: {solicitacao.finalidade}</p>
                    <p className="text-xs text-muted-foreground">
                      Solicitado em: {new Date(solicitacao.data).toLocaleDateString("pt-BR")}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge
                      className={
                        solicitacao.status === "aprovado"
                          ? "bg-green-100 text-green-800"
                          : solicitacao.status === "pendente"
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-red-100 text-red-800"
                      }
                    >
                      {solicitacao.status}
                    </Badge>
                    {solicitacao.status === "aprovado" && (
                      <div className="flex gap-1">
                        <Button size="sm" variant="outline">
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button size="sm" variant="outline">
                          <Download className="h-3 w-3" />
                        </Button>
                        <Button size="sm" variant="outline">
                          <Printer className="h-3 w-3" />
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
