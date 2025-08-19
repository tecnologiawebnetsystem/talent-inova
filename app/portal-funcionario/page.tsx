"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  User,
  Clock,
  Calendar,
  FileText,
  Heart,
  BookOpen,
  Star,
  Folder,
  MessageSquare,
  TrendingUp,
  Award,
  Target,
  Users,
  Bell,
  Settings,
} from "lucide-react"

export default function PortalFuncionarioPage() {
  const [activeTab, setActiveTab] = useState("visao-geral")

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Portal do Funcionário</h1>
            <p className="text-muted-foreground">Seu espaço completo para gestão pessoal e profissional</p>
          </div>
          <Button variant="outline" className="gap-2 bg-transparent">
            <Settings className="h-4 w-4" />
            Configurações
          </Button>
        </div>

        {/* Tabs Principal */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="visao-geral">Visão Geral</TabsTrigger>
            <TabsTrigger value="meus-dados">Meus Dados</TabsTrigger>
            <TabsTrigger value="financeiro">Financeiro</TabsTrigger>
            <TabsTrigger value="desenvolvimento">Desenvolvimento</TabsTrigger>
            <TabsTrigger value="comunicacao">Comunicação</TabsTrigger>
            <TabsTrigger value="suporte">Suporte</TabsTrigger>
          </TabsList>

          <TabsContent value="visao-geral" className="space-y-6">
            {/* KPIs Pessoais */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Presença</CardTitle>
                  <Clock className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-600">98%</div>
                  <p className="text-xs text-muted-foreground">Este mês</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Performance</CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-blue-600">4.8</div>
                  <p className="text-xs text-muted-foreground">Última avaliação</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Objetivos</CardTitle>
                  <Target className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-purple-600">85%</div>
                  <p className="text-xs text-muted-foreground">Concluídos</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Treinamentos</CardTitle>
                  <BookOpen className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-orange-600">12</div>
                  <p className="text-xs text-muted-foreground">Concluídos</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Reconhecimentos</CardTitle>
                  <Award className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-yellow-600">3</div>
                  <p className="text-xs text-muted-foreground">Este ano</p>
                </CardContent>
              </Card>
            </div>

            {/* Ações Rápidas Expandidas */}
            <Card>
              <CardHeader>
                <CardTitle>Ações Rápidas</CardTitle>
                <CardDescription>Acesse rapidamente suas funcionalidades mais utilizadas</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
                  <Button variant="outline" className="h-20 flex flex-col gap-2 bg-transparent">
                    <Clock className="h-6 w-6" />
                    <span className="text-sm">Ponto</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex flex-col gap-2 bg-transparent">
                    <FileText className="h-6 w-6" />
                    <span className="text-sm">Holerite</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex flex-col gap-2 bg-transparent">
                    <Calendar className="h-6 w-6" />
                    <span className="text-sm">Férias</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex flex-col gap-2 bg-transparent">
                    <Heart className="h-6 w-6" />
                    <span className="text-sm">Benefícios</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex flex-col gap-2 bg-transparent">
                    <Folder className="h-6 w-6" />
                    <span className="text-sm">Documentos</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex flex-col gap-2 bg-transparent">
                    <BookOpen className="h-6 w-6" />
                    <span className="text-sm">Cursos</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex flex-col gap-2 bg-transparent">
                    <MessageSquare className="h-6 w-6" />
                    <span className="text-sm">Suporte</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex flex-col gap-2 bg-transparent">
                    <User className="h-6 w-6" />
                    <span className="text-sm">Perfil</span>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Dashboard Detalhado */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Meu Progresso Mensal</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Horas Trabalhadas</span>
                      <span>168/176h</span>
                    </div>
                    <Progress value={95} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Objetivos Mensais</span>
                      <span>8/10</span>
                    </div>
                    <Progress value={80} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Treinamentos</span>
                      <span>2/3</span>
                    </div>
                    <Progress value={67} className="h-2" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Próximas Atividades</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-3 p-2 border rounded">
                    <Calendar className="h-4 w-4 text-blue-500" />
                    <div className="flex-1">
                      <p className="text-sm font-medium">Reunião de Equipe</p>
                      <p className="text-xs text-muted-foreground">Amanhã 14:00</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-2 border rounded">
                    <BookOpen className="h-4 w-4 text-green-500" />
                    <div className="flex-1">
                      <p className="text-sm font-medium">Curso de Excel</p>
                      <p className="text-xs text-muted-foreground">15/12 09:00</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-2 border rounded">
                    <Star className="h-4 w-4 text-yellow-500" />
                    <div className="flex-1">
                      <p className="text-sm font-medium">Avaliação 360°</p>
                      <p className="text-xs text-muted-foreground">20/12</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Notificações</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-3 p-2 border rounded border-orange-200 bg-orange-50">
                    <Bell className="h-4 w-4 text-orange-500" />
                    <div className="flex-1">
                      <p className="text-sm font-medium">Holerite Disponível</p>
                      <p className="text-xs text-muted-foreground">Dezembro 2024</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-2 border rounded">
                    <Users className="h-4 w-4 text-blue-500" />
                    <div className="flex-1">
                      <p className="text-sm font-medium">Nova Política</p>
                      <p className="text-xs text-muted-foreground">Home Office</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-2 border rounded">
                    <Heart className="h-4 w-4 text-red-500" />
                    <div className="flex-1">
                      <p className="text-sm font-medium">Novo Convênio</p>
                      <p className="text-xs text-muted-foreground">Farmácia 15% OFF</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="meus-dados" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Informações Pessoais</CardTitle>
                  <CardDescription>Mantenha seus dados sempre atualizados</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button className="w-full" onClick={() => (window.location.href = "/meu-cadastro")}>
                    <User className="h-4 w-4 mr-2" />
                    Alterar Dados Pessoais
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full bg-transparent"
                    onClick={() => (window.location.href = "/meu-endereco")}
                  >
                    <Folder className="h-4 w-4 mr-2" />
                    Atualizar Endereço
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full bg-transparent"
                    onClick={() => (window.location.href = "/meus-documentos")}
                  >
                    <FileText className="h-4 w-4 mr-2" />
                    Gerenciar Documentos
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Status dos Dados</CardTitle>
                  <CardDescription>Verifique a completude das suas informações</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Dados Pessoais</span>
                    <Badge variant="default" className="bg-green-100 text-green-800">
                      Completo
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Endereço</span>
                    <Badge variant="default" className="bg-green-100 text-green-800">
                      Completo
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Documentos</span>
                    <Badge variant="secondary" className="bg-orange-100 text-orange-800">
                      Pendente
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Dependentes</span>
                    <Badge variant="outline">Opcional</Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="financeiro" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Holerite e Salário</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button className="w-full" onClick={() => (window.location.href = "/holerite")}>
                    <FileText className="h-4 w-4 mr-2" />
                    Ver Holerite Atual
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full bg-transparent"
                    onClick={() => (window.location.href = "/historico-salarial")}
                  >
                    <TrendingUp className="h-4 w-4 mr-2" />
                    Histórico Salarial
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full bg-transparent"
                    onClick={() => (window.location.href = "/comprovante-renda")}
                  >
                    <FileText className="h-4 w-4 mr-2" />
                    Comprovante de Renda
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Benefícios</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button className="w-full" onClick={() => (window.location.href = "/beneficios")}>
                    <Heart className="h-4 w-4 mr-2" />
                    Meus Benefícios
                  </Button>
                  <div className="text-center p-4 bg-gray-50 rounded">
                    <p className="text-2xl font-bold text-green-600">R$ 1.130</p>
                    <p className="text-sm text-muted-foreground">Valor total mensal</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Ponto e Horas</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button className="w-full" onClick={() => (window.location.href = "/ponto")}>
                    <Clock className="h-4 w-4 mr-2" />
                    Registrar Ponto
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full bg-transparent"
                    onClick={() => (window.location.href = "/meu-historico-ponto")}
                  >
                    <Clock className="h-4 w-4 mr-2" />
                    Histórico de Ponto
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full bg-transparent"
                    onClick={() => (window.location.href = "/justificativas-ponto")}
                  >
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Justificativas
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="desenvolvimento" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Meu Desenvolvimento</CardTitle>
                  <CardDescription>Acompanhe seu crescimento profissional</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-center p-4 bg-blue-50 rounded">
                    <p className="text-3xl font-bold text-blue-600">4.8</p>
                    <p className="text-sm text-muted-foreground">Avaliação Atual</p>
                  </div>
                  <Button className="w-full" onClick={() => (window.location.href = "/desempenho")}>
                    <Star className="h-4 w-4 mr-2" />
                    Ver Avaliação Completa
                  </Button>
                  <Button variant="outline" className="w-full bg-transparent">
                    <Target className="h-4 w-4 mr-2" />
                    Meus Objetivos
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Treinamentos e Cursos</CardTitle>
                  <CardDescription>Continue aprendendo e se desenvolvendo</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div className="p-3 bg-green-50 rounded">
                      <p className="text-2xl font-bold text-green-600">12</p>
                      <p className="text-xs text-muted-foreground">Concluídos</p>
                    </div>
                    <div className="p-3 bg-orange-50 rounded">
                      <p className="text-2xl font-bold text-orange-600">3</p>
                      <p className="text-xs text-muted-foreground">Em Andamento</p>
                    </div>
                  </div>
                  <Button className="w-full" onClick={() => (window.location.href = "/cursos")}>
                    <BookOpen className="h-4 w-4 mr-2" />
                    Ver Cursos Disponíveis
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="comunicacao" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Solicitações</CardTitle>
                  <CardDescription>Gerencie suas solicitações</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button className="w-full" onClick={() => (window.location.href = "/solicitacoes")}>
                    <Calendar className="h-4 w-4 mr-2" />
                    Nova Solicitação
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full bg-transparent"
                    onClick={() => (window.location.href = "/minhas-solicitacoes")}
                  >
                    <FileText className="h-4 w-4 mr-2" />
                    Minhas Solicitações
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full bg-transparent"
                    onClick={() => (window.location.href = "/historico-solicitacoes")}
                  >
                    <Clock className="h-4 w-4 mr-2" />
                    Histórico
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Comunicação</CardTitle>
                  <CardDescription>Mantenha-se conectado</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button className="w-full" onClick={() => (window.location.href = "/comunicacao")}>
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Chat da Empresa
                  </Button>
                  <Button variant="outline" className="w-full bg-transparent">
                    <Bell className="h-4 w-4 mr-2" />
                    Comunicados
                  </Button>
                  <Button variant="outline" className="w-full bg-transparent">
                    <Users className="h-4 w-4 mr-2" />
                    Diretório de Funcionários
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="suporte" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Central de Ajuda</CardTitle>
                  <CardDescription>Encontre respostas para suas dúvidas</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button className="w-full" onClick={() => (window.location.href = "/abrir-chamado")}>
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Abrir Chamado
                  </Button>
                  <Button variant="outline" className="w-full bg-transparent">
                    <BookOpen className="h-4 w-4 mr-2" />
                    Base de Conhecimento
                  </Button>
                  <Button variant="outline" className="w-full bg-transparent">
                    <Users className="h-4 w-4 mr-2" />
                    Contatar RH
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>FAQ</CardTitle>
                  <CardDescription>Perguntas frequentes</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="p-3 border rounded">
                    <p className="font-medium text-sm">Como solicitar férias?</p>
                    <p className="text-xs text-muted-foreground">Acesse Solicitações &gt; Nova Solicitação</p>
                  </div>
                  <div className="p-3 border rounded">
                    <p className="font-medium text-sm">Como baixar o holerite?</p>
                    <p className="text-xs text-muted-foreground">Vá em Financeiro &gt; Holerite &gt; Download</p>
                  </div>
                  <div className="p-3 border rounded">
                    <p className="font-medium text-sm">Como atualizar meus dados?</p>
                    <p className="text-xs text-muted-foreground">Acesse Meus Dados &gt; Alterar Cadastro</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
