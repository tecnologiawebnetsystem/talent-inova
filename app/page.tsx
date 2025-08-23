"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  Shield,
  UserCheck,
  User,
  Briefcase,
  HeartHandshake,
  DollarSign,
  Eye,
  EyeOff,
  Mail,
  Lock,
  ArrowRight,
  Users,
  Brain,
  Clock,
  Zap,
  Phone,
  MapPin,
  Linkedin,
  Twitter,
  Facebook,
  Instagram,
  TrendingUp,
  ShieldIcon,
  Award,
  Target,
  Headphones,
  PieChart,
  Smartphone,
  Workflow,
  Activity,
} from "lucide-react"
import Link from "next/link"
import { useState } from "react"

export default function HomePage() {
  const [showPassword, setShowPassword] = useState(false)

  return (
    <div className="min-h-screen bg-white">
      <header className="w-full bg-gradient-to-r from-slate-700 to-slate-800 px-8 py-6">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center">
              <span className="text-white font-bold text-lg">TI</span>
            </div>
            <span className="font-bold text-white text-2xl">Talent Inova</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#funcionalidades" className="text-slate-300 hover:text-white font-medium transition-colors">
              Funcionalidades
            </a>
            <a href="#perfis" className="text-slate-300 hover:text-white font-medium transition-colors">
              Perfis
            </a>
            <a href="#diferenciais" className="text-slate-300 hover:text-white font-medium transition-colors">
              Diferenciais
            </a>
            <a href="#contato" className="text-slate-300 hover:text-white font-medium transition-colors">
              Contato
            </a>
            <Button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-6 border-0">
              Demo Grátis
            </Button>
          </nav>
        </div>
      </header>

      <div className="flex min-h-[80vh]">
        <div className="flex-1 bg-gradient-to-br from-slate-700 via-slate-800 to-slate-900 flex items-center justify-center p-12">
          <div className="max-w-2xl text-center">
            <div className="w-32 h-32 bg-gradient-to-r from-slate-600 to-slate-700 rounded-3xl flex items-center justify-center mx-auto mb-12 shadow-2xl">
              <span className="text-white font-bold text-5xl">TI</span>
            </div>

            <h1 className="text-5xl font-bold text-white mb-8 leading-tight">Talent Inova</h1>

            <h2 className="text-6xl font-bold text-white mb-4 leading-tight">Revolucione</h2>
            <h2 className="text-6xl font-bold mb-8 leading-tight">
              <span className="bg-gradient-to-r from-orange-400 to-yellow-500 bg-clip-text text-transparent">sua</span>{" "}
              <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Gestão</span>
            </h2>
            <h2 className="text-6xl font-bold text-blue-300 mb-12 leading-tight">Empresarial</h2>

            <p className="text-xl text-slate-300 leading-relaxed max-w-3xl">
              Sistema ERP completo com IA integrada, controle de produtividade e gestão inteligente de pessoas.
            </p>
          </div>
        </div>

        <div className="w-[500px] bg-gradient-to-br from-slate-100 to-white flex items-center justify-center p-12">
          <div className="w-full max-w-md">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-slate-800 mb-2">Acesse sua conta</h2>
              <p className="text-slate-600">Entre e transforme sua gestão empresarial</p>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-200">
              <h3 className="text-2xl font-bold text-slate-800 mb-2 text-center">Entrar no Talent Inova</h3>
              <p className="text-slate-600 text-center mb-8">Acesse sua conta para gerenciar seus processos</p>

              <form className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">E-mail</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
                    <Input
                      type="email"
                      placeholder="seu@email.com"
                      className="pl-10 h-12 border-slate-300 focus:border-blue-500 bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Senha</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
                    <Input
                      type={showPassword ? "text" : "password"}
                      placeholder="Digite sua senha"
                      className="pl-10 pr-10 h-12 border-slate-300 focus:border-blue-500 bg-white"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    >
                      {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <input type="checkbox" id="remember" className="rounded border-slate-300" />
                  <label htmlFor="remember" className="text-sm text-slate-600">
                    Lembrar-me
                  </label>
                </div>

                <Button className="w-full h-12 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-medium text-lg border-0">
                  Entrar
                </Button>
              </form>

              <div className="text-center mt-6">
                <a href="#" className="text-blue-600 hover:text-blue-700 font-medium">
                  Esqueceu sua senha?
                </a>
              </div>

              <div className="text-center mt-4">
                <span className="text-slate-600">Não tem uma conta? </span>
                <a href="#" className="text-blue-600 hover:text-blue-700 font-medium">
                  Entre em contato
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="py-16 px-8 bg-white">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-slate-800 mb-12 text-center">Serviços Disponíveis</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="border-emerald-200 hover:shadow-xl transition-all duration-300 group">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Activity className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">ProdutivERP</h3>
                <p className="text-slate-600 text-sm">Controle inteligente de produtividade</p>
              </CardContent>
            </Card>

            <Card className="border-blue-200 hover:shadow-xl transition-all duration-300 group">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Brain className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Assistente IA</h3>
                <p className="text-slate-600 text-sm">IA integrada e automação</p>
              </CardContent>
            </Card>

            <Card className="border-purple-200 hover:shadow-xl transition-all duration-300 group">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Users className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Gestão de RH</h3>
                <p className="text-slate-600 text-sm">Recursos humanos completo</p>
              </CardContent>
            </Card>

            <Card className="border-teal-200 hover:shadow-xl transition-all duration-300 group">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-teal-500 to-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <PieChart className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Controle Financeiro</h3>
                <p className="text-slate-600 text-sm">Gestão financeira completa</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* All Features Section */}
      <section id="funcionalidades" className="py-20 px-8 bg-gradient-to-br from-blue-50 via-purple-50 to-cyan-50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-slate-800 mb-6">Funcionalidades Completas</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Descubra todas as funcionalidades que fazem do Talent Inova a escolha ideal para sua empresa
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {/* ProdutivERP */}
            <Card className="border-emerald-200 hover:shadow-xl transition-all duration-300 group">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Activity className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">ProdutivERP</h3>
                <p className="text-slate-600 text-sm">
                  Controle inteligente de produtividade com captura de tela e análise de tempo
                </p>
              </CardContent>
            </Card>

            {/* Assistente IA */}
            <Card className="border-blue-200 hover:shadow-xl transition-all duration-300 group">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Brain className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Assistente IA</h3>
                <p className="text-slate-600 text-sm">
                  IA integrada que automatiza processos e gera insights inteligentes
                </p>
              </CardContent>
            </Card>

            {/* Gestão de RH */}
            <Card className="border-purple-200 hover:shadow-xl transition-all duration-300 group">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Users className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Gestão de RH</h3>
                <p className="text-slate-600 text-sm">
                  Recrutamento, benefícios, treinamentos e desenvolvimento completo
                </p>
              </CardContent>
            </Card>

            {/* Controle Financeiro */}
            <Card className="border-teal-200 hover:shadow-xl transition-all duration-300 group">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-teal-500 to-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <PieChart className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Controle Financeiro</h3>
                <p className="text-slate-600 text-sm">Fluxo de caixa, orçamentos, pagamentos e compliance fiscal</p>
              </CardContent>
            </Card>

            {/* Ponto Eletrônico */}
            <Card className="border-green-200 hover:shadow-xl transition-all duration-300 group">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Clock className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Ponto Eletrônico</h3>
                <p className="text-slate-600 text-sm">Registro de ponto com geolocalização e relatórios avançados</p>
              </CardContent>
            </Card>

            {/* Gestão de Projetos */}
            <Card className="border-indigo-200 hover:shadow-xl transition-all duration-300 group">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-indigo-500 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Target className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Gestão de Projetos</h3>
                <p className="text-slate-600 text-sm">OKRs, metas, acompanhamento e relatórios de performance</p>
              </CardContent>
            </Card>

            {/* Sistema de Chamados */}
            <Card className="border-orange-200 hover:shadow-xl transition-all duration-300 group">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Headphones className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Sistema de Chamados</h3>
                <p className="text-slate-600 text-sm">Suporte integrado com workflow de aprovações e SLA</p>
              </CardContent>
            </Card>

            {/* Mobile & Digital */}
            <Card className="border-pink-200 hover:shadow-xl transition-all duration-300 group">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-pink-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Smartphone className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Mobile & Digital</h3>
                <p className="text-slate-600 text-sm">Aplicativo móvel e transformação digital completa</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Demo Profiles Section */}
      <section id="perfis" className="py-20 px-8 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-800 mb-4">Teste Todos os Perfis</h2>
            <p className="text-xl text-slate-600">
              Cada perfil tem funcionalidades e cores específicas. Experimente agora!
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Admin Profile */}
            <Card className="border-red-200 hover:shadow-2xl transition-all duration-500 hover:scale-105 bg-gradient-to-br from-red-50 to-red-100 group">
              <CardContent className="p-8 text-center">
                <div className="w-20 h-20 bg-gradient-to-r from-red-500 to-red-600 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <Shield className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-slate-800 mb-3">Administrador</h3>
                <p className="text-slate-600 mb-6">
                  Acesso completo ao sistema com controle total de usuários e configurações
                </p>
                <Link href="/login">
                  <Button className="w-full bg-red-500 hover:bg-red-600 text-white font-medium h-12">
                    Testar Admin
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Manager Profile */}
            <Card className="border-blue-200 hover:shadow-2xl transition-all duration-500 hover:scale-105 bg-gradient-to-br from-blue-50 to-blue-100 group">
              <CardContent className="p-8 text-center">
                <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-blue-600 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <UserCheck className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-slate-800 mb-3">Gerente</h3>
                <p className="text-slate-600 mb-6">Gestão operacional, aprovações e relatórios gerenciais avançados</p>
                <Link href="/login">
                  <Button className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium h-12">
                    Testar Gerente
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Employee Profile */}
            <Card className="border-emerald-200 hover:shadow-2xl transition-all duration-500 hover:scale-105 bg-gradient-to-br from-emerald-50 to-emerald-100 group">
              <CardContent className="p-8 text-center">
                <div className="w-20 h-20 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <User className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-slate-800 mb-3">Funcionário</h3>
                <p className="text-slate-600 mb-6">Ponto eletrônico, holerite, benefícios e desenvolvimento pessoal</p>
                <Link href="/login">
                  <Button className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-medium h-12">
                    Testar Funcionário
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Contractor Profile */}
            <Card className="border-orange-200 hover:shadow-2xl transition-all duration-500 hover:scale-105 bg-gradient-to-br from-orange-50 to-orange-100 group">
              <CardContent className="p-8 text-center">
                <div className="w-20 h-20 bg-gradient-to-r from-orange-500 to-orange-600 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <Briefcase className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-slate-800 mb-3">Prestador PJ</h3>
                <p className="text-slate-600 mb-6">ProdutivERP, controle de horas, faturamento e gestão de projetos</p>
                <Link href="/login">
                  <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white font-medium h-12">
                    Testar Prestador
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* HR Profile */}
            <Card className="border-purple-200 hover:shadow-2xl transition-all duration-500 hover:scale-105 bg-gradient-to-br from-purple-50 to-purple-100 group">
              <CardContent className="p-8 text-center">
                <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-purple-600 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <HeartHandshake className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-slate-800 mb-3">RH</h3>
                <p className="text-slate-600 mb-6">
                  Gestão completa de pessoas, benefícios, recrutamento e desenvolvimento
                </p>
                <Link href="/login">
                  <Button className="w-full bg-purple-500 hover:bg-purple-600 text-white font-medium h-12">
                    Testar RH
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Financial Profile */}
            <Card className="border-teal-200 hover:shadow-2xl transition-all duration-500 hover:scale-105 bg-gradient-to-br from-teal-50 to-teal-100 group">
              <CardContent className="p-8 text-center">
                <div className="w-20 h-20 bg-gradient-to-r from-teal-500 to-teal-600 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <DollarSign className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-slate-800 mb-3">Financeiro</h3>
                <p className="text-slate-600 mb-6">Controle financeiro completo, pagamentos, orçamentos e compliance</p>
                <Link href="/login">
                  <Button className="w-full bg-teal-500 hover:bg-teal-600 text-white font-medium h-12">
                    Testar Financeiro
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Choose Talent Inova */}
      <section id="diferenciais" className="py-20 px-8 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-slate-800 mb-6">Por que escolher o Talent Inova?</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Descubra os diferenciais que fazem do Talent Inova a melhor escolha para sua empresa
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 mb-16">
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-3xl flex items-center justify-center mx-auto mb-6">
                <Zap className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-4">Tecnologia de Ponta</h3>
              <p className="text-slate-600">
                IA integrada, automação inteligente e análises avançadas que revolucionam sua gestão
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-blue-600 rounded-3xl flex items-center justify-center mx-auto mb-6">
                <ShieldIcon className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-4">Segurança Total</h3>
              <p className="text-slate-600">
                Proteção de dados avançada, compliance e backup automático para total tranquilidade
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-purple-600 rounded-3xl flex items-center justify-center mx-auto mb-6">
                <Award className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-4">Qualidade Premium</h3>
              <p className="text-slate-600">
                Interface elegante, experiência superior e funcionalidades que superam expectativas
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-orange-500 to-orange-600 rounded-3xl flex items-center justify-center mx-auto mb-6">
                <TrendingUp className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-4">ROI Comprovado</h3>
              <p className="text-slate-600">
                Aumento de produtividade de até 40% e redução de custos operacionais significativa
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-teal-500 to-teal-600 rounded-3xl flex items-center justify-center mx-auto mb-6">
                <Workflow className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-4">Integração Total</h3>
              <p className="text-slate-600">
                Todos os processos integrados em uma única plataforma, eliminando retrabalho
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-pink-500 to-pink-600 rounded-3xl flex items-center justify-center mx-auto mb-6">
                <Headphones className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-4">Suporte 24/7</h3>
              <p className="text-slate-600">Equipe especializada disponível sempre que precisar, com SLA garantido</p>
            </div>
          </div>

          {/* Stats Section */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-12 text-white">
            <div className="grid md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold mb-2">500+</div>
                <div className="text-blue-100">Empresas Atendidas</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">50k+</div>
                <div className="text-blue-100">Usuários Ativos</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">99.9%</div>
                <div className="text-blue-100">Uptime Garantido</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">40%</div>
                <div className="text-blue-100">Aumento de Produtividade</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contato" className="bg-slate-900 text-slate-300 py-16 px-8">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
            {/* Company Info */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center">
                  <span className="text-white font-bold text-lg">TI</span>
                </div>
                <span className="font-bold text-white text-2xl">Talent Inova</span>
              </div>
              <p className="text-slate-400 mb-6 leading-relaxed">
                Revolucionando a gestão empresarial com tecnologia de ponta, IA integrada e soluções completas para sua
                empresa crescer.
              </p>
              <div className="flex gap-4">
                <a
                  href="#"
                  className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors"
                >
                  <Twitter className="h-5 w-5" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors"
                >
                  <Facebook className="h-5 w-5" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors"
                >
                  <Instagram className="h-5 w-5" />
                </a>
              </div>
            </div>

            {/* Funcionalidades */}
            <div>
              <h3 className="font-bold text-white text-lg mb-6">Funcionalidades</h3>
              <ul className="space-y-3">
                <li>
                  <a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors">
                    ProdutivERP
                  </a>
                </li>
                <li>
                  <a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors">
                    Assistente IA
                  </a>
                </li>
                <li>
                  <a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors">
                    Gestão de RH
                  </a>
                </li>
                <li>
                  <a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors">
                    Controle Financeiro
                  </a>
                </li>
                <li>
                  <a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors">
                    Ponto Eletrônico
                  </a>
                </li>
                <li>
                  <a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors">
                    Gestão de Projetos
                  </a>
                </li>
              </ul>
            </div>

            {/* Perfis */}
            <div>
              <h3 className="font-bold text-white text-lg mb-6">Perfis</h3>
              <ul className="space-y-3">
                <li>
                  <a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors">
                    Administrador
                  </a>
                </li>
                <li>
                  <a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors">
                    Gerente
                  </a>
                </li>
                <li>
                  <a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors">
                    Funcionário
                  </a>
                </li>
                <li>
                  <a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors">
                    Prestador PJ
                  </a>
                </li>
                <li>
                  <a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors">
                    RH
                  </a>
                </li>
                <li>
                  <a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors">
                    Financeiro
                  </a>
                </li>
              </ul>
            </div>

            {/* Suporte */}
            <div>
              <h3 className="font-bold text-white text-lg mb-6">Suporte</h3>
              <ul className="space-y-3">
                <li>
                  <a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors">
                    Central de Ajuda
                  </a>
                </li>
                <li>
                  <a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors">
                    Documentação
                  </a>
                </li>
                <li>
                  <a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors">
                    Tutoriais
                  </a>
                </li>
                <li>
                  <a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors">
                    API
                  </a>
                </li>
                <li>
                  <a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors">
                    Status do Sistema
                  </a>
                </li>
                <li>
                  <a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors">
                    Contato
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Contact Info */}
          <div className="border-t border-slate-800 pt-12 mb-8">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-slate-800 rounded-lg flex items-center justify-center">
                  <Phone className="h-6 w-6 text-blue-400" />
                </div>
                <div>
                  <div className="font-medium text-white">Telefone</div>
                  <div className="text-slate-400">+55 (11) 9999-9999</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-slate-800 rounded-lg flex items-center justify-center">
                  <Mail className="h-6 w-6 text-blue-400" />
                </div>
                <div>
                  <div className="font-medium text-white">E-mail</div>
                  <div className="text-slate-400">contato@talentinova.com</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-slate-800 rounded-lg flex items-center justify-center">
                  <MapPin className="h-6 w-6 text-blue-400" />
                </div>
                <div>
                  <div className="font-medium text-white">Endereço</div>
                  <div className="text-slate-400">São Paulo, SP - Brasil</div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom */}
          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-slate-400 mb-4 md:mb-0">© 2025 Talent Inova. Todos os direitos reservados.</p>
            <div className="flex gap-6">
              <a href="#" className="text-slate-400 hover:text-blue-400 transition-colors">
                Política de Privacidade
              </a>
              <a href="#" className="text-slate-400 hover:text-blue-400 transition-colors">
                Termos de Uso
              </a>
              <a href="#" className="text-slate-400 hover:text-blue-400 transition-colors">
                LGPD
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
