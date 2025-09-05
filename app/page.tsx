"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  Users,
  Brain,
  Clock,
  Zap,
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
  BookOpen,
} from "lucide-react"
import { useState } from "react"
import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import Link from "next/link"

export default function HomePage() {
  const [showPassword, setShowPassword] = useState(false)
  const { login } = useAuth()
  const router = useRouter()

  const handleProfileTest = async (email: string, profileName: string) => {
    try {
      await login(email, "demo123")
      router.push("/dashboard")
    } catch (error) {
      console.error(`Erro ao fazer login como ${profileName}:`, error)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="flex min-h-screen">
        <div className="flex-1 bg-gradient-to-br from-slate-600 via-slate-700 to-slate-800 flex items-center justify-center p-12">
          <div className="max-w-2xl text-center">
            <div className="w-32 h-32 bg-gradient-to-r from-slate-500 to-slate-600 rounded-3xl flex items-center justify-center mx-auto mb-12 shadow-xl">
              <span className="text-white font-bold text-5xl">TI</span>
            </div>

            <h1 className="text-5xl font-bold text-white mb-8 leading-tight">Talent Inova</h1>

            <h2 className="text-6xl font-bold text-white mb-4 leading-tight">Revolucione</h2>
            <h2 className="text-6xl font-bold mb-8 leading-tight">
              <span className="bg-gradient-to-r from-orange-300 to-yellow-400 bg-clip-text text-transparent">sua</span>{" "}
              <span className="bg-gradient-to-r from-blue-300 to-purple-400 bg-clip-text text-transparent">Gestão</span>
            </h2>
            <h2 className="text-6xl font-bold text-blue-200 mb-12 leading-tight">Empresarial</h2>

            <p className="text-xl text-slate-300 leading-relaxed max-w-3xl">
              Sistema ERP completo com IA integrada, controle de produtividade e gestão inteligente de pessoas.
            </p>
          </div>
        </div>

        <div className="w-[500px] bg-gradient-to-br from-gray-50 to-white flex flex-col justify-center p-12">
          <div className="w-full max-w-md">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-slate-700 mb-2">Acesse sua conta</h2>
              <p className="text-slate-500">Entre e transforme sua gestão empresarial</p>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-lg border border-slate-100">
              <h3 className="text-2xl font-bold text-slate-700 mb-2 text-center">Entrar no Talent Inova</h3>
              <p className="text-slate-500 text-center mb-8">Acesse sua conta para gerenciar seus processos</p>

              <form className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-2">E-mail</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
                    <Input
                      type="email"
                      placeholder="seu@email.com"
                      className="pl-10 h-12 border-slate-200 focus:border-blue-400 bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-2">Senha</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
                    <Input
                      type={showPassword ? "text" : "password"}
                      placeholder="Digite sua senha"
                      className="pl-10 pr-10 h-12 border-slate-200 focus:border-blue-400 bg-white"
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
                  <label htmlFor="remember" className="text-sm text-slate-500">
                    Lembrar-me
                  </label>
                </div>

                <Button className="w-full h-12 bg-gradient-to-r from-blue-400 to-blue-500 hover:from-blue-500 hover:to-blue-600 text-white font-medium text-lg border-0">
                  Entrar
                </Button>
              </form>

              <div className="text-center mt-6">
                <a href="#" className="text-blue-500 hover:text-blue-600 font-medium">
                  Esqueceu sua senha?
                </a>
              </div>

              <div className="text-center mt-4">
                <span className="text-slate-500">Não tem uma conta? </span>
                <a href="#" className="text-blue-500 hover:text-blue-600 font-medium">
                  Entre em contato
                </a>
              </div>

              <div className="text-center mt-6 pt-6 border-t border-slate-100">
                <Link
                  href="/wiki"
                  className="inline-flex items-center space-x-2 text-slate-600 hover:text-blue-600 font-medium transition-colors"
                >
                  <BookOpen className="h-4 w-4" />
                  <span>📚 Documentação Completa</span>
                </Link>
                <p className="text-xs text-slate-400 mt-1">Aprenda tudo sobre o Talent Inova</p>
              </div>
            </div>

            <div className="mt-8">
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100">
                <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">Teste Rápido</h3>
                <div className="grid grid-cols-2 gap-3">
                  <Button
                    onClick={() => handleProfileTest("admin@servicospro.com", "Administrador")}
                    className="bg-red-100 hover:bg-red-200 text-red-700 border-0 text-sm h-10"
                  >
                    Admin
                  </Button>
                  <Button
                    onClick={() => handleProfileTest("manager@servicospro.com", "Gerente")}
                    className="bg-blue-100 hover:bg-blue-200 text-blue-700 border-0 text-sm h-10"
                  >
                    Gerente
                  </Button>
                  <Button
                    onClick={() => handleProfileTest("employee@servicospro.com", "Funcionário")}
                    className="bg-emerald-100 hover:bg-emerald-200 text-emerald-700 border-0 text-sm h-10"
                  >
                    Funcionário
                  </Button>
                  <Button
                    onClick={() => handleProfileTest("prestador@servicospro.com", "Prestador")}
                    className="bg-orange-100 hover:bg-orange-200 text-orange-700 border-0 text-sm h-10"
                  >
                    Prestador
                  </Button>
                  <Button
                    onClick={() => handleProfileTest("rh@servicospro.com", "RH")}
                    className="bg-purple-100 hover:bg-purple-200 text-purple-700 border-0 text-sm h-10"
                  >
                    RH
                  </Button>
                  <Button
                    onClick={() => handleProfileTest("financeiro@servicospro.com", "Financeiro")}
                    className="bg-teal-100 hover:bg-teal-200 text-teal-700 border-0 text-sm h-10"
                  >
                    Financeiro
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="py-12 px-8 bg-white">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-slate-700 mb-8 text-center">Serviços Disponíveis</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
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

      <section id="funcionalidades" className="py-12 px-8 bg-gradient-to-br from-blue-25 via-purple-25 to-cyan-25">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-700 mb-4">Funcionalidades Completas</h2>
            <p className="text-lg text-slate-500 max-w-2xl mx-auto">
              Descubra todas as funcionalidades que fazem do Talent Inova a escolha ideal para sua empresa
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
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

            <Card className="border-teal-200 hover:shadow-xl transition-all duration-300 group">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-teal-500 to-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <PieChart className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Controle Financeiro</h3>
                <p className="text-slate-600 text-sm">Fluxo de caixa, orçamentos, pagamentos e compliance fiscal</p>
              </CardContent>
            </Card>

            <Card className="border-green-200 hover:shadow-xl transition-all duration-300 group">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Clock className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Ponto Eletrônico</h3>
                <p className="text-slate-600 text-sm">Registro de ponto com geolocalização e relatórios avançados</p>
              </CardContent>
            </Card>

            <Card className="border-indigo-200 hover:shadow-xl transition-all duration-300 group">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-indigo-500 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Target className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Gestão de Projetos</h3>
                <p className="text-slate-600 text-sm">OKRs, metas, acompanhamento e relatórios de performance</p>
              </CardContent>
            </Card>

            <Card className="border-orange-200 hover:shadow-xl transition-all duration-300 group">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Headphones className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Sistema de Chamados</h3>
                <p className="text-slate-600 text-sm">Suporte integrado com workflow de aprovações e SLA</p>
              </CardContent>
            </Card>

            <Card className="border-pink-200 hover:shadow-xl transition-all duration-300 group">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-pink-600 rounded-3xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Smartphone className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Mobile & Digital</h3>
                <p className="text-slate-600 text-sm">Aplicativo móvel e transformação digital completa</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section id="diferenciais" className="py-16 px-8 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-700 mb-4">Por que escolher o Talent Inova?</h2>
            <p className="text-lg text-slate-500 max-w-2xl mx-auto">
              Descubra os diferenciais que fazem do Talent Inova a melhor escolha para sua empresa
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 mb-12">
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-3xl flex items-center justify-center mx-auto mb-6">
                <Zap className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-slate-700 mb-4">Tecnologia de Ponta</h3>
              <p className="text-slate-600">
                IA integrada, automação inteligente e análises avançadas que revolucionam sua gestão
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-blue-600 rounded-3xl flex items-center justify-center mx-auto mb-6">
                <ShieldIcon className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-slate-700 mb-4">Segurança Total</h3>
              <p className="text-slate-600">
                Proteção de dados avançada, compliance e backup automático para total tranquilidade
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-purple-600 rounded-3xl flex items-center justify-center mx-auto mb-6">
                <Award className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-slate-700 mb-4">Qualidade Premium</h3>
              <p className="text-slate-600">
                Interface elegante, experiência superior e funcionalidades que superam expectativas
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-orange-500 to-orange-600 rounded-3xl flex items-center justify-center mx-auto mb-6">
                <TrendingUp className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-slate-700 mb-4">ROI Comprovado</h3>
              <p className="text-slate-600">
                Aumento de produtividade de até 40% e redução de custos operacionais significativa
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-teal-500 to-teal-600 rounded-3xl flex items-center justify-center mx-auto mb-6">
                <Workflow className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-slate-700 mb-4">Integração Total</h3>
              <p className="text-slate-600">
                Todos os processos integrados em uma única plataforma, eliminando retrabalho
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-pink-500 to-pink-600 rounded-3xl flex items-center justify-center mx-auto mb-6">
                <Headphones className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-slate-700 mb-4">Suporte 24/7</h3>
              <p className="text-slate-600">Equipe especializada disponível sempre que precisar, com SLA garantido</p>
            </div>
          </div>
        </div>
      </section>

      <footer id="contato" className="bg-slate-800 text-slate-300 py-12 px-8">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-1 lg:grid-cols-1 gap-12 mb-12">
            <div className="lg:col-span-1">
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
          </div>
        </div>
      </footer>
    </div>
  )
}
