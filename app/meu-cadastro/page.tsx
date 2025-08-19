"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useAuth } from "@/lib/auth-context"
import {
  User,
  Save,
  Edit,
  Shield,
  AlertCircle,
  Phone,
  Calendar,
  Users,
  Briefcase,
  GraduationCap,
  Eye,
  EyeOff,
  History,
} from "lucide-react"

export default function MeuCadastroPage() {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState("pessoais")
  const [isEditing, setIsEditing] = useState(false)
  const [showSensitiveData, setShowSensitiveData] = useState(false)

  const [formData, setFormData] = useState({
    // Dados Pessoais
    nome: user?.name || "João Silva Santos",
    nomeCompleto: "João Silva Santos",
    nomeSocial: "",
    email: user?.email || "joao.silva@empresa.com",
    emailPessoal: "joao.silva@gmail.com",
    telefone: "(11) 99999-9999",
    telefoneEmergencia: "(11) 88888-8888",
    whatsapp: "(11) 99999-9999",
    nascimento: "1990-01-01",
    genero: "masculino",
    estadoCivil: "solteiro",
    nacionalidade: "brasileira",
    naturalidade: "São Paulo - SP",

    // Documentos
    rg: "12.345.678-9",
    rgOrgaoEmissor: "SSP-SP",
    rgDataEmissao: "2015-01-01",
    cpf: "123.456.789-00",
    tituloEleitor: "1234.5678.0123",
    pis: "123.45678.90-1",
    cnh: "12345678901",
    cnhCategoria: "B",
    cnhVencimento: "2025-12-31",
    passaporte: "",

    // Endereço
    cep: "01234-567",
    logradouro: "Rua das Flores",
    numero: "123",
    complemento: "Apto 45",
    bairro: "Centro",
    cidade: "São Paulo",
    estado: "SP",
    pais: "Brasil",

    // Contatos de Emergência
    contatoEmergenciaNome: "Maria Silva Santos",
    contatoEmergenciaParentesco: "mãe",
    contatoEmergenciaTelefone: "(11) 88888-8888",

    // Dados Bancários
    banco: "001 - Banco do Brasil",
    agencia: "1234-5",
    conta: "12345-6",
    tipoConta: "corrente",

    // Dados Profissionais
    cargo: "Desenvolvedor Senior",
    departamento: "Tecnologia",
    dataAdmissao: "2023-01-15",
    salario: "8500.00",

    // Escolaridade
    escolaridade: "superior-completo",
    instituicao: "Universidade de São Paulo",
    curso: "Engenharia de Software",
    anoConclusao: "2020",

    // Saúde
    tipoSanguineo: "O+",
    alergias: "Nenhuma alergia conhecida",
    medicamentos: "",
    planoSaude: "Unimed",
    numeroCarteirinha: "123456789012",

    // Observações
    observacoes: "",
  })

  const [alteracoesPendentes, setAlteracoesPendentes] = useState([
    {
      id: 1,
      campo: "Telefone",
      valorAtual: "(11) 99999-9999",
      valorNovo: "(11) 88888-8888",
      dataSolicitacao: "2024-01-20",
      status: "pendente",
      aprovador: "RH - Maria Santos",
    },
    {
      id: 2,
      campo: "Endereço",
      valorAtual: "Rua das Flores, 123",
      valorNovo: "Av. Paulista, 456",
      dataSolicitacao: "2024-01-18",
      status: "aprovado",
      aprovador: "RH - João Costa",
      dataAprovacao: "2024-01-19",
    },
  ])

  const historicoAlteracoes = [
    {
      id: 1,
      campo: "E-mail pessoal",
      valorAnterior: "joao.antigo@gmail.com",
      valorNovo: "joao.silva@gmail.com",
      data: "2024-01-15",
      aprovadoPor: "Sistema - Validação automática",
    },
    {
      id: 2,
      campo: "Telefone",
      valorAnterior: "(11) 77777-7777",
      valorNovo: "(11) 99999-9999",
      data: "2024-01-10",
      aprovadoPor: "RH - Maria Santos",
    },
  ]

  const completudePerfil = 85 // Calculado baseado nos campos preenchidos

  const getStatusColor = (status: string) => {
    switch (status) {
      case "aprovado":
        return "bg-green-100 text-green-800"
      case "pendente":
        return "bg-yellow-100 text-yellow-800"
      case "rejeitado":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const handleSave = () => {
    // Aqui seria feita a integração com a API
    setIsEditing(false)
    // Mostrar toast de sucesso
  }

  const mascaraCPF = (cpf: string) => {
    return showSensitiveData ? cpf : cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, "***.***.***-**")
  }

  const mascaraRG = (rg: string) => {
    return showSensitiveData ? rg : rg.replace(/(\d+)/, "***.***.***-*")
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Meus Dados Pessoais</h1>
            <p className="text-muted-foreground">Gerencie suas informações pessoais e profissionais</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setShowSensitiveData(!showSensitiveData)} className="gap-2">
              {showSensitiveData ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              {showSensitiveData ? "Ocultar" : "Mostrar"} Dados Sensíveis
            </Button>
            <Button onClick={() => setIsEditing(!isEditing)} variant={isEditing ? "outline" : "default"}>
              <Edit className="w-4 h-4 mr-2" />
              {isEditing ? "Cancelar" : "Editar"}
            </Button>
          </div>
        </div>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium">Completude do Perfil</h3>
                <p className="text-sm text-muted-foreground">Mantenha seus dados sempre atualizados</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-blue-600">{completudePerfil}%</p>
                <Progress value={completudePerfil} className="w-32 h-2 mt-1" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="pessoais">Dados Pessoais</TabsTrigger>
            <TabsTrigger value="contato">Contato</TabsTrigger>
            <TabsTrigger value="documentos">Documentos</TabsTrigger>
            <TabsTrigger value="profissionais">Profissionais</TabsTrigger>
            <TabsTrigger value="alteracoes">Alterações</TabsTrigger>
            <TabsTrigger value="historico">Histórico</TabsTrigger>
          </TabsList>

          <TabsContent value="pessoais" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="w-5 h-5" />
                    Informações Básicas
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="nomeCompleto">Nome Completo</Label>
                    <Input
                      id="nomeCompleto"
                      value={formData.nomeCompleto}
                      onChange={(e) => setFormData({ ...formData, nomeCompleto: e.target.value })}
                      disabled={!isEditing}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="nomeSocial">Nome Social (Opcional)</Label>
                    <Input
                      id="nomeSocial"
                      value={formData.nomeSocial}
                      onChange={(e) => setFormData({ ...formData, nomeSocial: e.target.value })}
                      disabled={!isEditing}
                      placeholder="Como gostaria de ser chamado(a)"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="nascimento">Data de Nascimento</Label>
                    <Input
                      id="nascimento"
                      type="date"
                      value={formData.nascimento}
                      onChange={(e) => setFormData({ ...formData, nascimento: e.target.value })}
                      disabled={!isEditing}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="genero">Gênero</Label>
                    <Select
                      value={formData.genero}
                      onValueChange={(value) => setFormData({ ...formData, genero: value })}
                      disabled={!isEditing}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="masculino">Masculino</SelectItem>
                        <SelectItem value="feminino">Feminino</SelectItem>
                        <SelectItem value="nao-binario">Não-binário</SelectItem>
                        <SelectItem value="prefiro-nao-informar">Prefiro não informar</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="w-5 h-5" />
                    Informações Complementares
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="estadoCivil">Estado Civil</Label>
                    <Select
                      value={formData.estadoCivil}
                      onValueChange={(value) => setFormData({ ...formData, estadoCivil: value })}
                      disabled={!isEditing}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="solteiro">Solteiro(a)</SelectItem>
                        <SelectItem value="casado">Casado(a)</SelectItem>
                        <SelectItem value="divorciado">Divorciado(a)</SelectItem>
                        <SelectItem value="viuvo">Viúvo(a)</SelectItem>
                        <SelectItem value="uniao-estavel">União Estável</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="nacionalidade">Nacionalidade</Label>
                    <Input
                      id="nacionalidade"
                      value={formData.nacionalidade}
                      onChange={(e) => setFormData({ ...formData, nacionalidade: e.target.value })}
                      disabled={!isEditing}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="naturalidade">Naturalidade</Label>
                    <Input
                      id="naturalidade"
                      value={formData.naturalidade}
                      onChange={(e) => setFormData({ ...formData, naturalidade: e.target.value })}
                      disabled={!isEditing}
                      placeholder="Cidade - Estado"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="tipoSanguineo">Tipo Sanguíneo</Label>
                    <Select
                      value={formData.tipoSanguineo}
                      onValueChange={(value) => setFormData({ ...formData, tipoSanguineo: value })}
                      disabled={!isEditing}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="A+">A+</SelectItem>
                        <SelectItem value="A-">A-</SelectItem>
                        <SelectItem value="B+">B+</SelectItem>
                        <SelectItem value="B-">B-</SelectItem>
                        <SelectItem value="AB+">AB+</SelectItem>
                        <SelectItem value="AB-">AB-</SelectItem>
                        <SelectItem value="O+">O+</SelectItem>
                        <SelectItem value="O-">O-</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="contato" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Phone className="w-5 h-5" />
                    Contatos
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">E-mail Corporativo</Label>
                    <Input id="email" type="email" value={formData.email} disabled={true} className="bg-gray-50" />
                    <p className="text-xs text-muted-foreground">E-mail corporativo não pode ser alterado</p>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="emailPessoal">E-mail Pessoal</Label>
                    <Input
                      id="emailPessoal"
                      type="email"
                      value={formData.emailPessoal}
                      onChange={(e) => setFormData({ ...formData, emailPessoal: e.target.value })}
                      disabled={!isEditing}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="telefone">Telefone Principal</Label>
                    <Input
                      id="telefone"
                      value={formData.telefone}
                      onChange={(e) => setFormData({ ...formData, telefone: e.target.value })}
                      disabled={!isEditing}
                      placeholder="(11) 99999-9999"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="whatsapp">WhatsApp</Label>
                    <Input
                      id="whatsapp"
                      value={formData.whatsapp}
                      onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                      disabled={!isEditing}
                      placeholder="(11) 99999-9999"
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertCircle className="w-5 h-5" />
                    Contato de Emergência
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="contatoEmergenciaNome">Nome Completo</Label>
                    <Input
                      id="contatoEmergenciaNome"
                      value={formData.contatoEmergenciaNome}
                      onChange={(e) => setFormData({ ...formData, contatoEmergenciaNome: e.target.value })}
                      disabled={!isEditing}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contatoEmergenciaParentesco">Parentesco</Label>
                    <Select
                      value={formData.contatoEmergenciaParentesco}
                      onValueChange={(value) => setFormData({ ...formData, contatoEmergenciaParentesco: value })}
                      disabled={!isEditing}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pai">Pai</SelectItem>
                        <SelectItem value="mae">Mãe</SelectItem>
                        <SelectItem value="conjuge">Cônjuge</SelectItem>
                        <SelectItem value="irmao">Irmão(ã)</SelectItem>
                        <SelectItem value="filho">Filho(a)</SelectItem>
                        <SelectItem value="amigo">Amigo(a)</SelectItem>
                        <SelectItem value="outro">Outro</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contatoEmergenciaTelefone">Telefone</Label>
                    <Input
                      id="contatoEmergenciaTelefone"
                      value={formData.contatoEmergenciaTelefone}
                      onChange={(e) => setFormData({ ...formData, contatoEmergenciaTelefone: e.target.value })}
                      disabled={!isEditing}
                      placeholder="(11) 99999-9999"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="telefoneEmergencia">Telefone Alternativo</Label>
                    <Input
                      id="telefoneEmergencia"
                      value={formData.telefoneEmergencia}
                      onChange={(e) => setFormData({ ...formData, telefoneEmergencia: e.target.value })}
                      disabled={!isEditing}
                      placeholder="(11) 88888-8888"
                    />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="documentos" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="w-5 h-5" />
                    Documentos Pessoais
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="cpf">CPF</Label>
                    <Input id="cpf" value={mascaraCPF(formData.cpf)} disabled={true} className="bg-gray-50" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="rg">RG</Label>
                    <Input id="rg" value={mascaraRG(formData.rg)} disabled={true} className="bg-gray-50" />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-2">
                      <Label htmlFor="rgOrgaoEmissor">Órgão Emissor</Label>
                      <Input
                        id="rgOrgaoEmissor"
                        value={formData.rgOrgaoEmissor}
                        onChange={(e) => setFormData({ ...formData, rgOrgaoEmissor: e.target.value })}
                        disabled={!isEditing}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="rgDataEmissao">Data Emissão</Label>
                      <Input
                        id="rgDataEmissao"
                        type="date"
                        value={formData.rgDataEmissao}
                        onChange={(e) => setFormData({ ...formData, rgDataEmissao: e.target.value })}
                        disabled={!isEditing}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="tituloEleitor">Título de Eleitor</Label>
                    <Input
                      id="tituloEleitor"
                      value={formData.tituloEleitor}
                      onChange={(e) => setFormData({ ...formData, tituloEleitor: e.target.value })}
                      disabled={!isEditing}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="pis">PIS/PASEP</Label>
                    <Input
                      id="pis"
                      value={formData.pis}
                      onChange={(e) => setFormData({ ...formData, pis: e.target.value })}
                      disabled={!isEditing}
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="w-5 h-5" />
                    Outros Documentos
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="cnh">CNH</Label>
                    <Input
                      id="cnh"
                      value={formData.cnh}
                      onChange={(e) => setFormData({ ...formData, cnh: e.target.value })}
                      disabled={!isEditing}
                      placeholder="Número da CNH"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-2">
                      <Label htmlFor="cnhCategoria">Categoria</Label>
                      <Select
                        value={formData.cnhCategoria}
                        onValueChange={(value) => setFormData({ ...formData, cnhCategoria: value })}
                        disabled={!isEditing}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="A">A</SelectItem>
                          <SelectItem value="B">B</SelectItem>
                          <SelectItem value="C">C</SelectItem>
                          <SelectItem value="D">D</SelectItem>
                          <SelectItem value="E">E</SelectItem>
                          <SelectItem value="AB">AB</SelectItem>
                          <SelectItem value="AC">AC</SelectItem>
                          <SelectItem value="AD">AD</SelectItem>
                          <SelectItem value="AE">AE</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="cnhVencimento">Vencimento</Label>
                      <Input
                        id="cnhVencimento"
                        type="date"
                        value={formData.cnhVencimento}
                        onChange={(e) => setFormData({ ...formData, cnhVencimento: e.target.value })}
                        disabled={!isEditing}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="passaporte">Passaporte (Opcional)</Label>
                    <Input
                      id="passaporte"
                      value={formData.passaporte}
                      onChange={(e) => setFormData({ ...formData, passaporte: e.target.value })}
                      disabled={!isEditing}
                      placeholder="Número do passaporte"
                    />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="profissionais" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Briefcase className="w-5 h-5" />
                    Dados Profissionais
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="cargo">Cargo</Label>
                    <Input id="cargo" value={formData.cargo} disabled={true} className="bg-gray-50" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="departamento">Departamento</Label>
                    <Input id="departamento" value={formData.departamento} disabled={true} className="bg-gray-50" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="dataAdmissao">Data de Admissão</Label>
                    <Input
                      id="dataAdmissao"
                      type="date"
                      value={formData.dataAdmissao}
                      disabled={true}
                      className="bg-gray-50"
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <GraduationCap className="w-5 h-5" />
                    Escolaridade
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="escolaridade">Nível de Escolaridade</Label>
                    <Select
                      value={formData.escolaridade}
                      onValueChange={(value) => setFormData({ ...formData, escolaridade: value })}
                      disabled={!isEditing}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="fundamental-incompleto">Fundamental Incompleto</SelectItem>
                        <SelectItem value="fundamental-completo">Fundamental Completo</SelectItem>
                        <SelectItem value="medio-incompleto">Médio Incompleto</SelectItem>
                        <SelectItem value="medio-completo">Médio Completo</SelectItem>
                        <SelectItem value="superior-incompleto">Superior Incompleto</SelectItem>
                        <SelectItem value="superior-completo">Superior Completo</SelectItem>
                        <SelectItem value="pos-graduacao">Pós-graduação</SelectItem>
                        <SelectItem value="mestrado">Mestrado</SelectItem>
                        <SelectItem value="doutorado">Doutorado</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="instituicao">Instituição</Label>
                    <Input
                      id="instituicao"
                      value={formData.instituicao}
                      onChange={(e) => setFormData({ ...formData, instituicao: e.target.value })}
                      disabled={!isEditing}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="curso">Curso</Label>
                    <Input
                      id="curso"
                      value={formData.curso}
                      onChange={(e) => setFormData({ ...formData, curso: e.target.value })}
                      disabled={!isEditing}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="anoConclusao">Ano de Conclusão</Label>
                    <Input
                      id="anoConclusao"
                      value={formData.anoConclusao}
                      onChange={(e) => setFormData({ ...formData, anoConclusao: e.target.value })}
                      disabled={!isEditing}
                      placeholder="2020"
                    />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="alteracoes" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Alterações Pendentes</CardTitle>
                <CardDescription>Solicitações de alteração aguardando aprovação</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {alteracoesPendentes.map((alteracao) => (
                    <div key={alteracao.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <h3 className="font-medium">{alteracao.campo}</h3>
                        <div className="text-sm text-muted-foreground">
                          <p>
                            De: <span className="line-through">{alteracao.valorAtual}</span>
                          </p>
                          <p>
                            Para: <span className="font-medium">{alteracao.valorNovo}</span>
                          </p>
                          <p>Solicitado em: {new Date(alteracao.dataSolicitacao).toLocaleDateString("pt-BR")}</p>
                          <p>Aprovador: {alteracao.aprovador}</p>
                        </div>
                      </div>
                      <Badge className={getStatusColor(alteracao.status)}>{alteracao.status}</Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="historico" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <History className="w-5 h-5" />
                  Histórico de Alterações
                </CardTitle>
                <CardDescription>Todas as alterações realizadas em seus dados</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {historicoAlteracoes.map((item) => (
                    <div key={item.id} className="flex items-start gap-4 p-4 border rounded-lg">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                      <div className="flex-1">
                        <h3 className="font-medium">{item.campo}</h3>
                        <div className="text-sm text-muted-foreground">
                          <p>
                            De: <span className="line-through">{item.valorAnterior}</span>
                          </p>
                          <p>
                            Para: <span className="font-medium text-green-600">{item.valorNovo}</span>
                          </p>
                        </div>
                      </div>
                      <div className="text-right text-sm text-muted-foreground">
                        <p>{new Date(item.data).toLocaleDateString("pt-BR")}</p>
                        <p>{item.aprovadoPor}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {isEditing && (
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setIsEditing(false)}>
              Cancelar
            </Button>
            <Button onClick={handleSave} className="bg-emerald-600 hover:bg-emerald-700">
              <Save className="w-4 h-4 mr-2" />
              Salvar Alterações
            </Button>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
