"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { TalentInovaLogo } from "@/components/talent-inova-logo"
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  Users,
  Brain,
  Clock,
  Zap,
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
  ArrowRight,
  CheckCircle,
  Shield,
  Menu,
} from "lucide-react"
import { useState } from "react"
import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import Link from "next/link"

export default function HomePage() {
  const [showPassword, setShowPassword] = useState(false)
  const [showWiki, setShowWiki] = useState(false)
  const [showMobileMenu, setShowMobileMenu] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loginError, setLoginError] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const { login } = useAuth()
  const router = useRouter()

  const passwordMap: Record<string, string> = {
    "admin@talentinova.com": "admin123",
    "gerente@talentinova.com": "gerente123",
    "supervisor@talentinova.com": "supervisor123",
    "funcionario@talentinova.com": "func123",
    "rh@talentinova.com": "rh123",
    "financeiro@talentinova.com": "financeiro123",
    "prestador@talentinova.com": "prestador123",
    "projetos@talentinova.com": "projetos123",
  }

  const handleProfileTest = async (email: string, profileName: string) => {
    try {
      const pwd = passwordMap[email] || "demo123"
      await login(email, pwd)
      router.push("/dashboard")
    } catch (error) {
      console.error(`Erro ao fazer login como ${profileName}:`, error)
    }
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setLoginError("")
    try {
      await login(email, password)
      router.push("/dashboard")
    } catch {
      setLoginError("Credenciais invalidas. Verifique seu e-mail e senha.")
    } finally {
      setIsLoading(false)
    }
  }

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Wiki Modal */}
      {showWiki && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-card rounded-2xl max-w-6xl max-h-[90vh] overflow-y-auto border border-border">
            <div className="sticky top-0 bg-card border-b border-border p-6 space-y-4 z-10">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold font-heading text-foreground">Manual Completo - Talent Inova ERP</h2>
                <button onClick={() => setShowWiki(false)} className="p-2 hover:bg-muted rounded-lg transition-colors">
                  <X className="h-6 w-6 text-muted-foreground" />
                </button>
              </div>
              <nav className="flex items-center gap-4 flex-wrap">
                <button
                  onClick={() => { setShowWiki(false); }}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Inicio
                </button>
                <button
                  onClick={() => { setShowWiki(false); scrollTo("funcionalidades"); }}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Funcionalidades
                </button>
                <button
                  onClick={() => { setShowWiki(false); scrollTo("ia"); }}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  IA
                </button>
                <button
                  onClick={() => { setShowWiki(false); scrollTo("resultados"); }}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Resultados
                </button>
                <button
                  onClick={() => { setShowWiki(false); scrollTo("blog"); }}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Blog
                </button>
                <Link
                  href="/sobre-nos"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Sobre Nos
                </Link>
              </nav>
            </div>
            <div className="p-8 space-y-12">
              <section>
                <h3 className="text-2xl font-bold font-heading text-foreground mb-6 border-b border-border pb-2">
                  Visao Geral do Sistema
                </h3>
                <div className="bg-muted p-6 rounded-xl mb-6">
                  <p className="text-muted-foreground text-lg leading-relaxed mb-4">
                    O Talent Inova e um sistema ERP empresarial completo que integra gestao de pessoas, produtividade,
                    inteligencia artificial e automacao de processos em uma unica plataforma.
                  </p>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-bold text-foreground mb-3">Beneficios Quantificaveis:</h4>
                      <ul className="space-y-2 text-muted-foreground">
                        <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-primary shrink-0" /> Aumento de produtividade: 35-45%</li>
                        <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-primary shrink-0" /> Reducao de custos operacionais: 25-30%</li>
                        <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-primary shrink-0" /> Economia de tempo em processos: 60%</li>
                        <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-primary shrink-0" /> ROI medio em 6-8 meses</li>
                        <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-primary shrink-0" /> Reducao de erros humanos: 80%</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-bold text-foreground mb-3">Publico-Alvo:</h4>
                      <ul className="space-y-2 text-muted-foreground">
                        <li className="flex items-center gap-2"><ArrowRight className="h-4 w-4 text-accent shrink-0" /> Empresas de 10 a 5000+ funcionarios</li>
                        <li className="flex items-center gap-2"><ArrowRight className="h-4 w-4 text-accent shrink-0" /> Prestadores de servicos</li>
                        <li className="flex items-center gap-2"><ArrowRight className="h-4 w-4 text-accent shrink-0" /> Consultorias e agencias</li>
                        <li className="flex items-center gap-2"><ArrowRight className="h-4 w-4 text-accent shrink-0" /> Empresas de tecnologia</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </section>

              <section>
                <h3 className="text-2xl font-bold font-heading text-foreground mb-6 border-b border-border pb-2">
                  Perfis e Hierarquia de Usuários
                </h3>
                <div className="space-y-4">
                  {[
                    { role: "Administrador", color: "#F26522", desc: "Controle total do sistema, usuários, permissões, backup e configurações globais." },
                    { role: "Gerente", color: "#4A4A4A", desc: "Gestão departamental, aprovações, metas OKRs, avaliação de desempenho e relatórios de equipe." },
                    { role: "Supervisor", color: "#FF8C4B", desc: "Supervisão operacional de equipes, monitoramento de produtividade e gestão de chamados." },
                    { role: "RH", color: "#F26522", desc: "Gestão de pessoas completa: recrutamento, onboarding, benefícios, treinamentos, compliance trabalhista." },
                    { role: "Financeiro", color: "#4A4A4A", desc: "Contas a pagar/receber, fluxo de caixa, conciliação bancária, impostos, DRE e compliance fiscal." },
                    { role: "Funcionário", color: "#FF8C4B", desc: "Ponto eletrônico, solicitações, holerite, treinamentos, chamados e produtividade pessoal." },
                    { role: "Prestador PJ", color: "#F26522", desc: "Controle de horas, faturamento, contratos, chamados e gestão de projetos PJ." },
                    { role: "Gestão de Projetos", color: "#F26522", desc: "Acesso completo a projetos, PJs, CLTs, contratos, orçamentos e analytics de projetos." },
                  ].map(p => (
                    <div key={p.role} className="flex gap-4 p-4 rounded-xl bg-muted border border-border">
                      <div className="w-1.5 rounded-full shrink-0" style={{ backgroundColor: p.color }} />
                      <div>
                        <h4 className="font-bold text-foreground" style={{ color: p.color }}>{p.role}</h4>
                        <p className="text-sm text-muted-foreground mt-1">{p.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h3 className="text-2xl font-bold font-heading text-foreground mb-6 border-b border-border pb-2">
                  Seguranca e Compliance
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-muted p-6 rounded-xl border border-border">
                    <h4 className="text-lg font-bold text-primary mb-4">Seguranca de Dados</h4>
                    <ul className="text-sm text-muted-foreground space-y-2">
                      <li><strong className="text-foreground">Criptografia AES-256:</strong> Dados em repouso e em transito</li>
                      <li><strong className="text-foreground">Autenticacao 2FA:</strong> Obrigatoria para perfis administrativos</li>
                      <li><strong className="text-foreground">Backup automatico:</strong> 3 copias (local, nuvem, offsite)</li>
                      <li><strong className="text-foreground">Logs de auditoria:</strong> Rastreamento completo de acoes</li>
                      <li><strong className="text-foreground">Controle de acesso:</strong> Permissoes granulares por funcionalidade</li>
                    </ul>
                  </div>
                  <div className="bg-muted p-6 rounded-xl border border-border">
                    <h4 className="text-lg font-bold text-secondary-foreground mb-4">Compliance Regulatorio</h4>
                    <ul className="text-sm text-muted-foreground space-y-2">
                      <li><strong className="text-foreground">LGPD:</strong> Controle total de dados pessoais</li>
                      <li><strong className="text-foreground">SOX:</strong> Controles internos para empresas de capital aberto</li>
                      <li><strong className="text-foreground">ISO 27001:</strong> Gestao de seguranca da informacao</li>
                      <li><strong className="text-foreground">Trabalhista:</strong> CLT, convencoes coletivas, eSocial</li>
                      <li><strong className="text-foreground">Fiscal:</strong> SPED, NFe, CTe, MDFe automatizados</li>
                    </ul>
                  </div>
                </div>
              </section>

              <section>
                <h3 className="text-2xl font-bold font-heading text-foreground mb-6 border-b border-border pb-2">
                  Suporte e Treinamento
                </h3>
                <div className="bg-muted p-6 rounded-xl border border-border">
                  <div className="grid md:grid-cols-3 gap-6">
                    <div>
                      <h4 className="font-bold text-foreground mb-3">Suporte Tecnico</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li><strong className="text-foreground">24/7:</strong> Suporte critico</li>
                        <li><strong className="text-foreground">SLA:</strong> 4h para critico, 24h para normal</li>
                        <li><strong className="text-foreground">Canais:</strong> Chat, email, telefone, WhatsApp</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-bold text-foreground mb-3">Treinamento</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li><strong className="text-foreground">Onboarding:</strong> 40h de treinamento inicial</li>
                        <li><strong className="text-foreground">EAD:</strong> Plataforma com 200+ cursos</li>
                        <li><strong className="text-foreground">Certificacao:</strong> Programa oficial Talent Inova</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-bold text-foreground mb-3">Implementacao</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li><strong className="text-foreground">Consultoria:</strong> Especialista dedicado</li>
                        <li><strong className="text-foreground">Migracao:</strong> Dados de sistemas legados</li>
                        <li><strong className="text-foreground">Go-live:</strong> Acompanhamento 30 dias</li>
                      </ul>
                    </div>
                  </div>
                  <div className="mt-6 pt-6 border-t border-border">
                    <p className="text-muted-foreground text-center text-sm">
                      <strong className="text-foreground">Contato:</strong> contato@talentinova.com | <strong className="text-foreground">Telefone:</strong> +55 (11) 9999-9999
                    </p>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      )}

      {/* ========== MOBILE MENU ========== */}
      {showMobileMenu && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 md:hidden">
          <div className="bg-card h-full w-72 border-r border-border p-6 flex flex-col">
            <div className="flex items-center justify-between mb-8">
              <TalentInovaLogo variant="full" size="sm" />
              <button onClick={() => setShowMobileMenu(false)} className="p-2 hover:bg-muted rounded-lg transition-colors">
                <X className="h-5 w-5 text-muted-foreground" />
              </button>
            </div>
            <nav className="flex flex-col gap-2 flex-1">
              <button onClick={() => { setShowMobileMenu(false); scrollTo("funcionalidades"); }} className="text-left text-sm text-muted-foreground hover:text-foreground hover:bg-muted px-4 py-3 rounded-lg transition-colors">Funcionalidades</button>
              <button onClick={() => { setShowMobileMenu(false); scrollTo("ia"); }} className="text-left text-sm text-muted-foreground hover:text-foreground hover:bg-muted px-4 py-3 rounded-lg transition-colors">IA</button>
              <button onClick={() => { setShowMobileMenu(false); scrollTo("resultados"); }} className="text-left text-sm text-muted-foreground hover:text-foreground hover:bg-muted px-4 py-3 rounded-lg transition-colors">Resultados</button>
              <button onClick={() => { setShowMobileMenu(false); scrollTo("blog"); }} className="text-left text-sm text-muted-foreground hover:text-foreground hover:bg-muted px-4 py-3 rounded-lg transition-colors">Blog</button>
              <button onClick={() => { setShowMobileMenu(false); setShowWiki(true); }} className="text-left text-sm text-muted-foreground hover:text-foreground hover:bg-muted px-4 py-3 rounded-lg transition-colors">Wiki</button>
              <Link href="/sobre-nos" onClick={() => setShowMobileMenu(false)} className="text-left text-sm text-muted-foreground hover:text-foreground hover:bg-muted px-4 py-3 rounded-lg transition-colors">Sobre Nos</Link>
            </nav>
          </div>
        </div>
      )}

      {/* ========== TOP NAV BAR ========== */}
      <header className="fixed top-0 left-0 right-0 z-40 border-b border-border/50 bg-background/80 backdrop-blur-md">
        <div className="container mx-auto flex items-center justify-between h-16 px-6">
          <TalentInovaLogo variant="full" size="sm" />
          <nav className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollTo("funcionalidades")} className="text-sm text-muted-foreground hover:text-foreground transition-colors">Funcionalidades</button>
            <button onClick={() => scrollTo("ia")} className="text-sm text-muted-foreground hover:text-foreground transition-colors">IA</button>
            <button onClick={() => scrollTo("resultados")} className="text-sm text-muted-foreground hover:text-foreground transition-colors">Resultados</button>
            <button onClick={() => scrollTo("blog")} className="text-sm text-muted-foreground hover:text-foreground transition-colors">Blog</button>
            <button onClick={() => setShowWiki(true)} className="text-sm text-muted-foreground hover:text-foreground transition-colors">Wiki</button>
            <Link href="/sobre-nos" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Sobre Nos</Link>
          </nav>
          <button onClick={() => setShowMobileMenu(true)} className="md:hidden p-2 hover:bg-muted rounded-lg transition-colors">
            <Menu className="h-5 w-5 text-muted-foreground" />
          </button>
        </div>
      </header>

      {/* ========== HERO SECTION ========== */}
      <section className="min-h-screen pt-16 relative overflow-hidden">
        {/* Background decorative */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px]" />
          <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-secondary/8 rounded-full blur-[120px]" />
          {/* Grid pattern like the reference */}
          <div className="absolute inset-0 opacity-[0.04]" style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)',
            backgroundSize: '50px 50px',
          }} />
          {/* Subtle red glow line at top */}
          <div className="absolute top-16 left-0 right-0 h-px bg-primary/20" />
        </div>

        <div className="container mx-auto flex flex-col lg:flex-row items-center min-h-[calc(100vh-4rem)] px-6 gap-12 lg:gap-20">
          {/* Left - Branding & Headline */}
          <div className="flex-1 py-16 lg:py-0 relative z-10">
            <div className="flex items-center gap-3 mb-10">
              <TalentInovaLogo variant="icon" size="lg" glow />
              <span className="text-2xl font-bold font-heading">
                <span className="text-foreground">Talent</span>
                <span className="text-primary">Inova</span>
              </span>
            </div>

            <h1 className="text-5xl lg:text-6xl font-bold font-heading text-foreground leading-tight mb-2 text-balance">
              Revolucione seu
            </h1>
            <h1 className="text-5xl lg:text-6xl font-bold font-heading text-primary leading-tight mb-8">
              Recrutamento
            </h1>

            <p className="text-lg text-muted-foreground leading-relaxed max-w-xl mb-10 text-pretty">
              A plataforma inteligente que transforma processos de
              R&S com tecnologia avancada, IA e automacao completa
              para o mercado brasileiro.
            </p>

            {/* Feature badges - like reference */}
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-3 bg-card border border-border rounded-xl px-5 py-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Zap className="h-5 w-5 text-primary" />
                </div>
                <span className="text-sm font-medium text-foreground">IA Avancada</span>
              </div>
              <div className="flex items-center gap-3 bg-card border border-border rounded-xl px-5 py-3">
                <div className="w-10 h-10 rounded-lg bg-secondary/15 flex items-center justify-center">
                  <Shield className="h-5 w-5 text-secondary-foreground" />
                </div>
                <span className="text-sm font-medium text-foreground">LGPD Compliant</span>
              </div>
              <div className="flex items-center gap-3 bg-card border border-border rounded-xl px-5 py-3">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                  <Activity className="h-5 w-5 text-accent" />
                </div>
                <span className="text-sm font-medium text-foreground">ERP Completo</span>
              </div>
            </div>
          </div>

          {/* Right - Login Card */}
          <div className="w-full lg:w-[440px] shrink-0 relative z-10 pb-16 lg:pb-0">
            <div className="bg-card border border-border rounded-2xl p-8">
              {/* Card header with logo */}
              <div className="flex flex-col items-center mb-6">
                <TalentInovaLogo variant="icon" size="md" glow />
                <h2 className="text-xl font-bold font-heading text-foreground mt-4">
                  Bem-vindo ao <span className="text-primary">TalentInova</span>
                </h2>
                <p className="text-sm text-muted-foreground mt-1">Acesse sua conta para gerenciar seus processos seletivos</p>
              </div>

              {/* Login error */}
              {loginError && (
                <div className="mb-4 p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-sm text-destructive">
                  {loginError}
                </div>
              )}

              {/* Login Form */}
              <form onSubmit={handleLogin} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">E-mail</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      type="email"
                      placeholder="seu@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      disabled={isLoading}
                      className="pl-10 h-11 bg-muted border-border text-foreground placeholder:text-muted-foreground rounded-xl focus:border-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Senha</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      type={showPassword ? "text" : "password"}
                      placeholder="Digite sua senha"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      disabled={isLoading}
                      className="pl-10 pr-10 h-11 bg-muted border-border text-foreground placeholder:text-muted-foreground rounded-xl focus:border-primary"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-base rounded-xl glow-red"
                >
                  {isLoading ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                      Entrando...
                    </span>
                  ) : (
                    "Entrar"
                  )}
                </Button>
              </form>

              <div className="text-center mt-5">
                <a href="/recuperar-senha" className="text-sm text-primary hover:text-primary/80 font-medium transition-colors">
                  Esqueceu sua senha?
                </a>
              </div>

              <div className="flex items-center gap-3 mt-5 pt-5 border-t border-border justify-center">
                <button
                  onClick={() => setShowWiki(true)}
                  className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  <BookOpen className="h-4 w-4" />
                  <span>Documentacao</span>
                </button>
              </div>
            </div>

            {/* Quick Test Buttons */}
            <div className="mt-4">
              <div className="bg-card border border-border rounded-2xl p-5">
                <h3 className="text-xs font-bold font-heading text-muted-foreground mb-3 text-center uppercase tracking-wider">Teste Rápido por Perfil</h3>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { email: "admin@talentinova.com", label: "Admin", color: "bg-orange-600/10 hover:bg-orange-600/20 text-orange-500 border-orange-600/20" },
                    { email: "gerente@talentinova.com", label: "Gerente", color: "bg-gray-600/10 hover:bg-gray-600/20 text-gray-400 border-gray-600/20" },
                    { email: "supervisor@talentinova.com", label: "Supervisor", color: "bg-orange-500/10 hover:bg-orange-500/20 text-orange-400 border-orange-500/20" },
                    { email: "funcionario@talentinova.com", label: "Funcionário", color: "bg-orange-600/10 hover:bg-orange-600/20 text-orange-500 border-orange-600/20" },
                    { email: "rh@talentinova.com", label: "RH", color: "bg-orange-500/10 hover:bg-orange-500/20 text-orange-400 border-orange-500/20" },
                    { email: "financeiro@talentinova.com", label: "Financeiro", color: "bg-gray-600/10 hover:bg-gray-600/20 text-gray-400 border-gray-600/20" },
                    { email: "prestador@talentinova.com", label: "Prestador PJ", color: "bg-orange-600/10 hover:bg-orange-600/20 text-orange-500 border-orange-600/20" },
                    { email: "projetos@talentinova.com", label: "Gestão Projetos", color: "bg-orange-600/10 hover:bg-orange-600/20 text-orange-500 border-orange-600/20" },
                  ].map(p => (
                    <Button
                      key={p.email}
                      onClick={() => handleProfileTest(p.email, p.label)}
                      className={`${p.color} border text-xs h-9 rounded-lg`}
                    >
                      {p.label}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== FUNCIONALIDADES ========== */}
      <section id="funcionalidades" className="py-20 px-6 bg-card border-t border-border">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold font-heading text-foreground mb-4 text-balance">Plataforma Completa</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Tudo que sua empresa precisa em um único sistema integrado
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Activity, title: "ProdutivERP", desc: "Controle inteligente de produtividade com captura de tela e analise de tempo", color: "#F26522" },
              { icon: Brain, title: "Assistente IA", desc: "IA integrada que automatiza processos e gera insights inteligentes", color: "#4A4A4A" },
              { icon: Users, title: "Gestao de RH", desc: "Recrutamento, beneficios, treinamentos e desenvolvimento completo", color: "#FF8C4B" },
              { icon: PieChart, title: "Financeiro", desc: "Fluxo de caixa, orcamentos, pagamentos e compliance fiscal", color: "#4A4A4A" },
              { icon: Clock, title: "Ponto Eletronico", desc: "Registro de ponto com geolocalizacao e relatorios avancados", color: "#F26522" },
              { icon: Target, title: "Gestao de Projetos", desc: "OKRs, metas, acompanhamento e relatorios de performance", color: "#F26522" },
              { icon: Headphones, title: "Sistema de Chamados", desc: "Suporte integrado com workflow de aprovacoes e SLA", color: "#FF8C4B" },
              { icon: Smartphone, title: "Mobile & Digital", desc: "Aplicativo movel PWA e transformacao digital completa", color: "#F26522" },
            ].map(s => (
              <Card key={s.title} className="bg-muted border-border hover:border-primary/30 transition-all duration-300 group">
                <CardContent className="p-6 text-center">
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform"
                    style={{ backgroundColor: `${s.color}15` }}
                  >
                    <s.icon className="h-7 w-7" style={{ color: s.color }} />
                  </div>
                  <h3 className="text-lg font-bold font-heading text-foreground mb-2">{s.title}</h3>
                  <p className="text-muted-foreground text-sm">{s.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ========== IA ========== */}
      <section id="ia" className="py-20 px-6 bg-background border-t border-border">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold font-heading text-foreground mb-4 text-balance">Por que escolher o Talent Inova?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Diferenciais que fazem do Talent Inova a melhor escolha para sua empresa
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
            {[
              { icon: Zap, title: "Tecnologia de Ponta", desc: "IA integrada, automacao inteligente e analises avancadas que revolucionam sua gestao", color: "#1e3a5f" },
              { icon: ShieldIcon, title: "Seguranca Total", desc: "Protecao de dados avancada, compliance e backup automatico para total tranquilidade", color: "#1e3a5f" },
              { icon: Award, title: "Qualidade Premium", desc: "Interface elegante, experiencia superior e funcionalidades que superam expectativas", color: "#2563eb" },
              { icon: TrendingUp, title: "ROI Comprovado", desc: "Aumento de produtividade de ate 40% e reducao de custos operacionais significativa", color: "#16a34a" },
              { icon: Workflow, title: "Integracao Total", desc: "Todos os processos integrados em uma unica plataforma, eliminando retrabalho", color: "#0ea5e9" },
              { icon: Headphones, title: "Suporte 24/7", desc: "Equipe especializada disponivel sempre que precisar, com SLA garantido", color: "#7c3aed" },
            ].map(d => (
              <div key={d.title} className="text-center group">
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform"
                  style={{ backgroundColor: `${d.color}15` }}
                >
                  <d.icon className="h-8 w-8" style={{ color: d.color }} />
                </div>
                <h3 className="text-xl font-bold font-heading text-foreground mb-3">{d.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{d.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== RESULTADOS ========== */}
      <section id="resultados" className="py-16 px-6 bg-card border-t border-border">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "500+", label: "Empresas Ativas", color: "#1e3a5f" },
              { value: "50k+", label: "Usuarios Ativos", color: "#2563eb" },
              { value: "99.9%", label: "Uptime Garantido", color: "#1e3a5f" },
              { value: "24/7", label: "Suporte Premium", color: "#0ea5e9" },
            ].map(n => (
              <div key={n.label}>
                <div className="text-4xl font-bold font-heading mb-2" style={{ color: n.color }}>{n.value}</div>
                <div className="text-sm text-muted-foreground">{n.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== BLOG ========== */}
      <section id="blog" className="py-20 px-6 bg-background border-t border-border">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold font-heading text-foreground mb-4">Ultimas do Blog</h2>
            <p className="text-lg text-muted-foreground">Novidades e insights sobre gestao empresarial</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: "Como a IA esta revolucionando o RH", date: "05 Fev 2026", tag: "IA" },
              { title: "5 estrategias para aumentar produtividade", date: "28 Jan 2026", tag: "Produtividade" },
              { title: "Compliance LGPD: guia completo para empresas", date: "15 Jan 2026", tag: "Compliance" },
            ].map(post => (
              <Card key={post.title} className="bg-card border-border hover:border-primary/30 transition-all">
                <CardContent className="p-6">
                  <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-md">{post.tag}</span>
                  <h3 className="text-lg font-bold font-heading text-foreground mt-3 mb-2">{post.title}</h3>
                  <p className="text-sm text-muted-foreground">{post.date}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ========== FOOTER ========== */}
      <footer className="py-8 px-6 bg-card border-t border-border">
        <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <TalentInovaLogo variant="minimal" size="sm" />
          <p className="text-sm text-muted-foreground">
            Talent Inova - Sistema Inteligente de Gestao Empresarial
          </p>
          <p className="text-xs text-muted-foreground">contato@talentinova.com</p>
        </div>
      </footer>
    </div>
  )
}
