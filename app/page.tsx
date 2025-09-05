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
  X,
} from "lucide-react"
import { useState } from "react"
import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"

export default function HomePage() {
  const [showPassword, setShowPassword] = useState(false)
  const [showWiki, setShowWiki] = useState(false)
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
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-25">
      {showWiki && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="sticky top-0 bg-white border-b border-orange-100 p-6 flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-700">📚 Documentação Talent Inova</h2>
              <button onClick={() => setShowWiki(false)} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <X className="h-6 w-6 text-gray-500" />
              </button>
            </div>
            <div className="p-6 space-y-8">
              <section>
                <h3 className="text-xl font-bold text-gray-700 mb-4">🎯 Visão Geral</h3>
                <p className="text-gray-600 mb-4">
                  O Talent Inova é um sistema ERP completo que revoluciona a gestão empresarial através de tecnologia
                  avançada, inteligência artificial e automação inteligente.
                </p>
                <div className="bg-orange-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-700 mb-2">Principais Benefícios:</h4>
                  <ul className="list-disc list-inside text-gray-600 space-y-1">
                    <li>Aumento de produtividade de até 40%</li>
                    <li>Redução de custos operacionais</li>
                    <li>Automação de processos repetitivos</li>
                    <li>Insights inteligentes com IA</li>
                  </ul>
                </div>
              </section>

              <section>
                <h3 className="text-xl font-bold text-gray-700 mb-4">👥 Perfis de Usuário</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="border border-red-200 p-4 rounded-lg">
                    <h4 className="font-semibold text-red-600 mb-2">🔴 Administrador</h4>
                    <p className="text-sm text-gray-600">
                      Acesso total ao sistema, configurações e relatórios executivos.
                    </p>
                  </div>
                  <div className="border border-blue-200 p-4 rounded-lg">
                    <h4 className="font-semibold text-blue-600 mb-2">🔵 Gerente</h4>
                    <p className="text-sm text-gray-600">Gestão de equipes, aprovações e análises departamentais.</p>
                  </div>
                  <div className="border border-emerald-200 p-4 rounded-lg">
                    <h4 className="font-semibold text-emerald-600 mb-2">🟢 Funcionário</h4>
                    <p className="text-sm text-gray-600">Acesso às funcionalidades do dia a dia e produtividade.</p>
                  </div>
                  <div className="border border-orange-200 p-4 rounded-lg">
                    <h4 className="font-semibold text-orange-600 mb-2">🟠 Prestador</h4>
                    <p className="text-sm text-gray-600">Controle de horas, projetos e pagamentos.</p>
                  </div>
                </div>
              </section>

              <section>
                <h3 className="text-xl font-bold text-gray-700 mb-4">⚙️ Funcionalidades Principais</h3>
                <div className="space-y-4">
                  <div className="border-l-4 border-emerald-500 pl-4">
                    <h4 className="font-semibold text-gray-700">ProdutivERP</h4>
                    <p className="text-sm text-gray-600">
                      Sistema de monitoramento de produtividade com captura de tela automática, análise de tempo e
                      relatórios detalhados.
                    </p>
                  </div>
                  <div className="border-l-4 border-blue-500 pl-4">
                    <h4 className="font-semibold text-gray-700">Assistente IA</h4>
                    <p className="text-sm text-gray-600">
                      Inteligência artificial integrada que automatiza processos, gera insights e otimiza operações.
                    </p>
                  </div>
                  <div className="border-l-4 border-purple-500 pl-4">
                    <h4 className="font-semibold text-gray-700">Gestão de RH</h4>
                    <p className="text-sm text-gray-600">
                      Módulo completo para recrutamento, treinamentos, benefícios e desenvolvimento de pessoas.
                    </p>
                  </div>
                  <div className="border-l-4 border-teal-500 pl-4">
                    <h4 className="font-semibold text-gray-700">Controle Financeiro</h4>
                    <p className="text-sm text-gray-600">
                      Gestão financeira completa com fluxo de caixa, orçamentos e compliance fiscal.
                    </p>
                  </div>
                </div>
              </section>

              <section>
                <h3 className="text-xl font-bold text-gray-700 mb-4">🚀 Como Começar</h3>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <ol className="list-decimal list-inside text-gray-600 space-y-2">
                    <li>Use os botões de "Teste Rápido" para explorar diferentes perfis</li>
                    <li>Navegue pelas funcionalidades do dashboard</li>
                    <li>Configure sua empresa nas configurações do sistema</li>
                    <li>Convide sua equipe e defina permissões</li>
                    <li>Comece a usar as funcionalidades principais</li>
                  </ol>
                </div>
              </section>

              <section>
                <h3 className="text-xl font-bold text-gray-700 mb-4">📞 Suporte</h3>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-gray-600 mb-2">
                    <strong>Email:</strong> contato@talentinova.com
                  </p>
                  <p className="text-gray-600 mb-2">
                    <strong>Telefone:</strong> +55 (11) 9999-9999
                  </p>
                  <p className="text-gray-600">
                    <strong>Horário:</strong> Segunda a Sexta, 8h às 18h
                  </p>
                </div>
              </section>
            </div>
          </div>
        </div>
      )}

      <div className="flex min-h-screen">
        <div className="flex-1 bg-gradient-to-br from-orange-100 via-orange-50 to-white flex items-center justify-center p-12">
          <div className="max-w-2xl text-center">
            <div className="w-32 h-32 bg-gradient-to-r from-orange-400 to-orange-500 rounded-3xl flex items-center justify-center mx-auto mb-12 shadow-2xl border border-orange-200">
              <span className="text-white font-bold text-5xl">TI</span>
            </div>

            <h1 className="text-5xl font-bold text-gray-700 mb-8 leading-tight">Talent Inova</h1>

            <h2 className="text-6xl font-bold text-gray-600 mb-4 leading-tight">Revolucione</h2>
            <h2 className="text-6xl font-bold mb-8 leading-tight">
              <span className="bg-gradient-to-r from-orange-400 to-yellow-500 bg-clip-text text-transparent">sua</span>{" "}
              <span className="bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent">
                Gestão
              </span>
            </h2>
            <h2 className="text-6xl font-bold text-gray-500 mb-12 leading-tight">Empresarial</h2>

            <p className="text-xl text-gray-500 leading-relaxed max-w-3xl">
              Sistema ERP completo com IA integrada, controle de produtividade e gestão inteligente de pessoas.
            </p>
          </div>
        </div>

        <div className="w-[500px] bg-white flex flex-col justify-center p-12 shadow-xl">
          <div className="w-full max-w-md">
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-orange-100">
              <h3 className="text-2xl font-bold text-gray-700 mb-2 text-center">Entrar no Talent Inova</h3>
              <p className="text-gray-500 text-center mb-8">Acesse sua conta para gerenciar seus processos</p>

              <form className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-2">E-mail</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <Input
                      type="email"
                      placeholder="seu@email.com"
                      className="pl-10 h-12 border-orange-200 focus:border-orange-400 bg-white rounded-xl"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-2">Senha</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <Input
                      type={showPassword ? "text" : "password"}
                      placeholder="Digite sua senha"
                      className="pl-10 pr-10 h-12 border-orange-200 focus:border-orange-400 bg-white rounded-xl"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <input type="checkbox" id="remember" className="rounded border-orange-300" />
                  <label htmlFor="remember" className="text-sm text-gray-500">
                    Lembrar-me
                  </label>
                </div>

                <Button className="w-full h-12 bg-gradient-to-r from-orange-400 to-orange-500 hover:from-orange-500 hover:to-orange-600 text-white font-medium text-lg border-0 rounded-xl shadow-lg">
                  Entrar
                </Button>
              </form>

              <div className="text-center mt-6">
                <a href="#" className="text-orange-500 hover:text-orange-600 font-medium">
                  Esqueceu sua senha?
                </a>
              </div>

              <div className="text-center mt-4">
                <span className="text-gray-500">Não tem uma conta? </span>
                <a href="#" className="text-orange-500 hover:text-orange-600 font-medium">
                  Entre em contato
                </a>
              </div>

              <div className="text-center mt-6 pt-6 border-t border-orange-100">
                <button
                  onClick={() => setShowWiki(true)}
                  className="inline-flex items-center space-x-2 text-gray-600 hover:text-orange-600 font-medium transition-colors"
                >
                  <BookOpen className="h-4 w-4" />
                  <span>📚 Documentação Completa</span>
                </button>
                <p className="text-xs text-gray-400 mt-1">Aprenda tudo sobre o Talent Inova</p>
              </div>
            </div>

            <div className="mt-8">
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-orange-100">
                <h3 className="text-lg font-bold text-gray-700 mb-4 text-center">Teste Rápido</h3>
                <div className="grid grid-cols-2 gap-3">
                  <Button
                    onClick={() => handleProfileTest("admin@servicospro.com", "Administrador")}
                    className="bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 text-sm h-10 rounded-xl"
                  >
                    Admin
                  </Button>
                  <Button
                    onClick={() => handleProfileTest("manager@servicospro.com", "Gerente")}
                    className="bg-blue-50 hover:bg-blue-100 text-blue-600 border border-blue-200 text-sm h-10 rounded-xl"
                  >
                    Gerente
                  </Button>
                  <Button
                    onClick={() => handleProfileTest("employee@servicospro.com", "Funcionário")}
                    className="bg-emerald-50 hover:bg-emerald-100 text-emerald-600 border border-emerald-200 text-sm h-10 rounded-xl"
                  >
                    Funcionário
                  </Button>
                  <Button
                    onClick={() => handleProfileTest("prestador@servicospro.com", "Prestador")}
                    className="bg-orange-50 hover:bg-orange-100 text-orange-600 border border-orange-200 text-sm h-10 rounded-xl"
                  >
                    Prestador
                  </Button>
                  <Button
                    onClick={() => handleProfileTest("rh@servicospro.com", "RH")}
                    className="bg-purple-50 hover:bg-purple-100 text-purple-600 border border-purple-200 text-sm h-10 rounded-xl"
                  >
                    RH
                  </Button>
                  <Button
                    onClick={() => handleProfileTest("financeiro@servicospro.com", "Financeiro")}
                    className="bg-teal-50 hover:bg-teal-100 text-teal-600 border border-teal-200 text-sm h-10 rounded-xl"
                  >
                    Financeiro
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="py-12 px-8 bg-gradient-to-r from-orange-25 to-white">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-gray-700 mb-8 text-center">Serviços Disponíveis</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="border-emerald-200 hover:shadow-xl transition-all duration-300 group">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Activity className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">ProdutivERP</h3>
                <p className="text-gray-600 text-sm">Controle inteligente de produtividade</p>
              </CardContent>
            </Card>

            <Card className="border-blue-200 hover:shadow-xl transition-all duration-300 group">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Brain className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Assistente IA</h3>
                <p className="text-gray-600 text-sm">IA integrada e automação</p>
              </CardContent>
            </Card>

            <Card className="border-purple-200 hover:shadow-xl transition-all duration-300 group">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Users className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Gestão de RH</h3>
                <p className="text-gray-600 text-sm">Recursos humanos completo</p>
              </CardContent>
            </Card>

            <Card className="border-teal-200 hover:shadow-xl transition-all duration-300 group">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-teal-500 to-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <PieChart className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Controle Financeiro</h3>
                <p className="text-gray-600 text-sm">Gestão financeira completa</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section id="funcionalidades" className="py-12 px-8 bg-gradient-to-br from-orange-25 via-white to-orange-50">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-700 mb-4">Funcionalidades Completas</h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              Descubra todas as funcionalidades que fazem do Talent Inova a escolha ideal para sua empresa
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <Card className="border-emerald-200 hover:shadow-xl transition-all duration-300 group">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Activity className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">ProdutivERP</h3>
                <p className="text-gray-600 text-sm">
                  Controle inteligente de produtividade com captura de tela e análise de tempo
                </p>
              </CardContent>
            </Card>

            <Card className="border-blue-200 hover:shadow-xl transition-all duration-300 group">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Brain className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Assistente IA</h3>
                <p className="text-gray-600 text-sm">
                  IA integrada que automatiza processos e gera insights inteligentes
                </p>
              </CardContent>
            </Card>

            <Card className="border-purple-200 hover:shadow-xl transition-all duration-300 group">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Users className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Gestão de RH</h3>
                <p className="text-gray-600 text-sm">
                  Recrutamento, benefícios, treinamentos e desenvolvimento completo
                </p>
              </CardContent>
            </Card>

            <Card className="border-teal-200 hover:shadow-xl transition-all duration-300 group">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-teal-500 to-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <PieChart className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Controle Financeiro</h3>
                <p className="text-gray-600 text-sm">Fluxo de caixa, orçamentos, pagamentos e compliance fiscal</p>
              </CardContent>
            </Card>

            <Card className="border-green-200 hover:shadow-xl transition-all duration-300 group">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-3xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Clock className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Ponto Eletrônico</h3>
                <p className="text-gray-600 text-sm">Registro de ponto com geolocalização e relatórios avançados</p>
              </CardContent>
            </Card>

            <Card className="border-indigo-200 hover:shadow-xl transition-all duration-300 group">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-indigo-500 to-indigo-600 rounded-3xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Target className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Gestão de Projetos</h3>
                <p className="text-gray-600 text-sm">OKRs, metas, acompanhamento e relatórios de performance</p>
              </CardContent>
            </Card>

            <Card className="border-orange-200 hover:shadow-xl transition-all duration-300 group">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-orange-600 rounded-3xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Headphones className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Sistema de Chamados</h3>
                <p className="text-gray-600 text-sm">Suporte integrado com workflow de aprovações e SLA</p>
              </CardContent>
            </Card>

            <Card className="border-pink-200 hover:shadow-xl transition-all duration-300 group">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-pink-600 rounded-3xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Smartphone className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Mobile & Digital</h3>
                <p className="text-gray-600 text-sm">Aplicativo móvel e transformação digital completa</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section id="diferenciais" className="py-16 px-8 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-700 mb-4">Por que escolher o Talent Inova?</h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              Descubra os diferenciais que fazem do Talent Inova a melhor escolha para sua empresa
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 mb-12">
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-3xl flex items-center justify-center mx-auto mb-6">
                <Zap className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-700 mb-4">Tecnologia de Ponta</h3>
              <p className="text-gray-600">
                IA integrada, automação inteligente e análises avançadas que revolucionam sua gestão
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-blue-600 rounded-3xl flex items-center justify-center mx-auto mb-6">
                <ShieldIcon className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-700 mb-4">Segurança Total</h3>
              <p className="text-gray-600">
                Proteção de dados avançada, compliance e backup automático para total tranquilidade
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-purple-600 rounded-3xl flex items-center justify-center mx-auto mb-6">
                <Award className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-700 mb-4">Qualidade Premium</h3>
              <p className="text-gray-600">
                Interface elegante, experiência superior e funcionalidades que superam expectativas
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-orange-500 to-orange-600 rounded-3xl flex items-center justify-center mx-auto mb-6">
                <TrendingUp className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-700 mb-4">ROI Comprovado</h3>
              <p className="text-gray-600">
                Aumento de produtividade de até 40% e redução de custos operacionais significativa
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-teal-500 to-teal-600 rounded-3xl flex items-center justify-center mx-auto mb-6">
                <Workflow className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-700 mb-4">Integração Total</h3>
              <p className="text-gray-600">
                Todos os processos integrados em uma única plataforma, eliminando retrabalho
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-pink-500 to-pink-600 rounded-3xl flex items-center justify-center mx-auto mb-6">
                <Headphones className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-700 mb-4">Suporte 24/7</h3>
              <p className="text-gray-600">Equipe especializada disponível sempre que precisar, com SLA garantido</p>
            </div>
          </div>
        </div>
      </section>

      <footer id="contato" className="bg-gradient-to-r from-orange-100 via-orange-50 to-white text-gray-600 py-12 px-8">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-1 lg:grid-cols-1 gap-12 mb-12">
            <div className="lg:col-span-1">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-orange-400 to-orange-500 rounded-2xl flex items-center justify-center">
                  <span className="text-white font-bold text-lg">TI</span>
                </div>
                <span className="font-bold text-gray-700 text-2xl">Talent Inova</span>
              </div>
              <p className="text-gray-500 mb-6 leading-relaxed">
                Revolucionando a gestão empresarial com tecnologia de ponta, IA integrada e soluções completas para sua
                empresa crescer.
              </p>
              <div className="flex gap-4">
                <a
                  href="#"
                  className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center hover:bg-orange-200 transition-colors"
                >
                  <Linkedin className="h-5 w-5 text-orange-600" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center hover:bg-orange-200 transition-colors"
                >
                  <Twitter className="h-5 w-5 text-orange-600" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center hover:bg-orange-200 transition-colors"
                >
                  <Facebook className="h-5 w-5 text-orange-600" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center hover:bg-orange-200 transition-colors"
                >
                  <Instagram className="h-5 w-5 text-orange-600" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
