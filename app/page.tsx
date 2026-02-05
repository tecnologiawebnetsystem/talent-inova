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
} from "lucide-react"
import { useState, useEffect } from "react"
import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"

export default function HomePage() {
  const [showPassword, setShowPassword] = useState(false)
  const [showWiki, setShowWiki] = useState(false)
  const [mounted, setMounted] = useState(false)
  const { login } = useAuth()
  const router = useRouter()

  useEffect(() => {
    setMounted(true)
  }, [])

  const passwordMap: Record<string, string> = {
    "admin@talentinova.com": "admin123",
    "gerente@talentinova.com": "gerente123",
    "supervisor@talentinova.com": "supervisor123",
    "funcionario@talentinova.com": "func123",
    "rh@talentinova.com": "rh123",
    "financeiro@talentinova.com": "financeiro123",
    "prestador@talentinova.com": "prestador123",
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

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: "#0a0a0a" }}>
        <div className="text-center">
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: "#dc2626" }}>
            <Zap className="h-8 w-8" style={{ color: "#ffffff" }} />
          </div>
          <p style={{ color: "#a1a1aa", fontSize: "14px" }}>Carregando...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Wiki Modal */}
      {showWiki && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-card rounded-2xl max-w-6xl max-h-[90vh] overflow-y-auto border border-border">
            <div className="sticky top-0 bg-card border-b border-border p-6 flex justify-between items-center">
              <h2 className="text-2xl font-bold font-heading text-foreground">Manual Completo - Talent Inova ERP</h2>
              <button onClick={() => setShowWiki(false)} className="p-2 hover:bg-muted rounded-lg transition-colors">
                <X className="h-6 w-6 text-muted-foreground" />
              </button>
            </div>
            <div className="p-8 space-y-12">
              {/* Visao Geral */}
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

              {/* Perfis */}
              <section>
                <h3 className="text-2xl font-bold font-heading text-foreground mb-6 border-b border-border pb-2">
                  Perfis e Hierarquia de Usuarios
                </h3>
                <div className="space-y-4">
                  {[
                    { role: "Administrador", color: "#dc2626", desc: "Controle total do sistema, usuarios, permissoes, backup e configuracoes globais." },
                    { role: "Gerente", color: "#2563eb", desc: "Gestao departamental, aprovacoes, metas OKRs, avaliacao de desempenho e relatorios de equipe." },
                    { role: "Supervisor", color: "#0ea5e9", desc: "Supervisao operacional de equipes, monitoramento de produtividade e gestao de chamados." },
                    { role: "RH", color: "#7c3aed", desc: "Gestao de pessoas completa: recrutamento, onboarding, beneficios, treinamentos, compliance trabalhista." },
                    { role: "Financeiro", color: "#0d9488", desc: "Contas a pagar/receber, fluxo de caixa, conciliacao bancaria, impostos, DRE e compliance fiscal." },
                    { role: "Funcionario", color: "#16a34a", desc: "Ponto eletronico, solicitacoes, holerite, treinamentos, chamados e produtividade pessoal." },
                    { role: "Prestador PJ", color: "#ea580c", desc: "Controle de horas, faturamento, contratos, chamados e gestao de projetos PJ." },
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

              {/* Seguranca */}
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

              {/* Suporte */}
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

      {/* Hero Section - Login */}
      <div className="flex min-h-screen">
        {/* Left Side - Branding */}
        <div className="flex-1 bg-background flex items-center justify-center p-12 relative overflow-hidden">
          {/* Background decorative elements */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute -top-40 -left-40 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
            <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-3xl" />
            {/* Grid pattern */}
            <div className="absolute inset-0 opacity-[0.03]" style={{
              backgroundImage: 'linear-gradient(rgba(220, 38, 38, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(220, 38, 38, 0.3) 1px, transparent 1px)',
              backgroundSize: '60px 60px',
            }} />
          </div>

          <div className="max-w-2xl text-center relative z-10">
            <div className="flex justify-center mb-12">
              <TalentInovaLogo variant="icon" size="xl" glow />
            </div>

            <h1 className="text-5xl font-bold font-heading text-foreground mb-4 leading-tight text-balance">
              Talent Inova
            </h1>

            <h2 className="text-6xl font-bold font-heading mb-4 leading-tight">
              <span className="text-muted-foreground">Revolucione</span>
            </h2>
            <h2 className="text-6xl font-bold font-heading mb-4 leading-tight">
              <span className="text-gradient">sua Gestao</span>
            </h2>
            <h2 className="text-6xl font-bold font-heading mb-12 leading-tight">
              <span className="text-muted-foreground">Empresarial</span>
            </h2>

            <p className="text-xl text-muted-foreground leading-relaxed max-w-lg mx-auto">
              Sistema ERP completo com IA integrada, controle de produtividade e gestao inteligente de pessoas.
            </p>

            {/* Stats */}
            <div className="flex gap-8 mt-12 justify-center">
              <div className="text-center">
                <div className="text-3xl font-bold font-heading text-primary">+40%</div>
                <div className="text-xs text-muted-foreground mt-1">Produtividade</div>
              </div>
              <div className="w-px bg-border" />
              <div className="text-center">
                <div className="text-3xl font-bold font-heading text-accent">-30%</div>
                <div className="text-xs text-muted-foreground mt-1">Custos</div>
              </div>
              <div className="w-px bg-border" />
              <div className="text-center">
                <div className="text-3xl font-bold font-heading text-secondary-foreground">99.9%</div>
                <div className="text-xs text-muted-foreground mt-1">Uptime</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Login Panel */}
        <div className="w-[500px] bg-card border-l border-border flex flex-col justify-center p-12">
          <div className="w-full max-w-md mx-auto">
            {/* Login Form */}
            <div className="bg-muted/50 rounded-2xl p-8 border border-border">
              <h3 className="text-2xl font-bold font-heading text-foreground mb-2 text-center">Acessar Plataforma</h3>
              <p className="text-muted-foreground text-center mb-8 text-sm">Entre com suas credenciais para continuar</p>

              <form className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">E-mail</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      type="email"
                      placeholder="seu@email.com"
                      className="pl-10 h-11 bg-background border-border text-foreground placeholder:text-muted-foreground rounded-xl focus:border-primary focus:ring-primary/20"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Senha</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      type={showPassword ? "text" : "password"}
                      placeholder="Digite sua senha"
                      className="pl-10 pr-10 h-11 bg-background border-border text-foreground placeholder:text-muted-foreground rounded-xl focus:border-primary focus:ring-primary/20"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <input type="checkbox" id="remember" className="rounded border-border bg-background" />
                  <label htmlFor="remember" className="text-sm text-muted-foreground">Lembrar-me</label>
                </div>

                <Button className="w-full h-11 bg-primary hover:bg-primary/90 text-primary-foreground font-medium text-sm border-0 rounded-xl glow-red">
                  Entrar
                </Button>
              </form>

              <div className="text-center mt-5">
                <a href="#" className="text-primary hover:text-primary/80 font-medium text-sm">Esqueceu sua senha?</a>
              </div>

              <div className="text-center mt-5 pt-5 border-t border-border">
                <button
                  onClick={() => setShowWiki(true)}
                  className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary font-medium transition-colors text-sm"
                >
                  <BookOpen className="h-4 w-4" />
                  <span>Documentacao Completa</span>
                </button>
              </div>
            </div>

            {/* Quick Test Buttons */}
            <div className="mt-6">
              <div className="bg-muted/50 rounded-2xl p-5 border border-border">
                <h3 className="text-sm font-bold font-heading text-foreground mb-3 text-center">Teste Rapido por Perfil</h3>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { email: "admin@talentinova.com", label: "Admin", color: "bg-red-600/10 hover:bg-red-600/20 text-red-500 border-red-600/20" },
                    { email: "gerente@talentinova.com", label: "Gerente", color: "bg-blue-600/10 hover:bg-blue-600/20 text-blue-500 border-blue-600/20" },
                    { email: "supervisor@talentinova.com", label: "Supervisor", color: "bg-sky-500/10 hover:bg-sky-500/20 text-sky-400 border-sky-500/20" },
                    { email: "funcionario@talentinova.com", label: "Funcionario", color: "bg-emerald-600/10 hover:bg-emerald-600/20 text-emerald-500 border-emerald-600/20" },
                    { email: "rh@talentinova.com", label: "RH", color: "bg-violet-600/10 hover:bg-violet-600/20 text-violet-400 border-violet-600/20" },
                    { email: "financeiro@talentinova.com", label: "Financeiro", color: "bg-teal-600/10 hover:bg-teal-600/20 text-teal-400 border-teal-600/20" },
                    { email: "prestador@talentinova.com", label: "Prestador PJ", color: "bg-orange-600/10 hover:bg-orange-600/20 text-orange-500 border-orange-600/20" },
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
      </div>

      {/* Servicos Section */}
      <section className="py-20 px-8 bg-card border-t border-border">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold font-heading text-foreground mb-4 text-balance">Plataforma Completa</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Tudo que sua empresa precisa em um unico sistema integrado
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Activity, title: "ProdutivERP", desc: "Controle inteligente de produtividade com captura de tela e analise de tempo", color: "#16a34a" },
              { icon: Brain, title: "Assistente IA", desc: "IA integrada que automatiza processos e gera insights inteligentes", color: "#dc2626" },
              { icon: Users, title: "Gestao de RH", desc: "Recrutamento, beneficios, treinamentos e desenvolvimento completo", color: "#7c3aed" },
              { icon: PieChart, title: "Financeiro", desc: "Fluxo de caixa, orcamentos, pagamentos e compliance fiscal", color: "#0d9488" },
              { icon: Clock, title: "Ponto Eletronico", desc: "Registro de ponto com geolocalizacao e relatorios avancados", color: "#2563eb" },
              { icon: Target, title: "Gestao de Projetos", desc: "OKRs, metas, acompanhamento e relatorios de performance", color: "#c2410c" },
              { icon: Headphones, title: "Sistema de Chamados", desc: "Suporte integrado com workflow de aprovacoes e SLA", color: "#ea580c" },
              { icon: Smartphone, title: "Mobile & Digital", desc: "Aplicativo movel PWA e transformacao digital completa", color: "#0ea5e9" },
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

      {/* Funcionalidades Section */}
      <section className="py-20 px-8 bg-background border-t border-border">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold font-heading text-foreground mb-4 text-balance">Por que escolher o Talent Inova?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Diferenciais que fazem do Talent Inova a melhor escolha para sua empresa
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
            {[
              { icon: Zap, title: "Tecnologia de Ponta", desc: "IA integrada, automacao inteligente e analises avancadas que revolucionam sua gestao", color: "#dc2626" },
              { icon: ShieldIcon, title: "Seguranca Total", desc: "Protecao de dados avancada, compliance e backup automatico para total tranquilidade", color: "#1e3a5f" },
              { icon: Award, title: "Qualidade Premium", desc: "Interface elegante, experiencia superior e funcionalidades que superam expectativas", color: "#c2410c" },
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

      {/* Numbers Section */}
      <section className="py-16 px-8 bg-card border-t border-border">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "500+", label: "Empresas Ativas", color: "#dc2626" },
              { value: "50k+", label: "Usuarios Ativos", color: "#c2410c" },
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

      {/* Footer */}
      <footer className="py-8 px-8 bg-background border-t border-border">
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
