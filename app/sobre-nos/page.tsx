"use client"

import { TalentInovaLogo } from "@/components/talent-inova-logo"
import {
  Building2,
  Eye,
  Heart,
  Target,
  TrendingUp,
  MapPin,
  Users,
  ArrowRight,
  Star,
  Quote,
  Menu,
  X,
  Lightbulb,
  Search,
  Gem,
  Rocket,
} from "lucide-react"
import Link from "next/link"
import { useState, useEffect, useRef } from "react"

const stats = [
  { icon: Building2, value: 500, suffix: "+", label: "Empresas Ativas" },
  { icon: Users, value: 50, suffix: "k+", label: "Usuarios Cadastrados" },
  { icon: TrendingUp, value: 98, suffix: "%", label: "Satisfacao dos Clientes" },
  { icon: MapPin, value: 10, suffix: "+", label: "Estados Atendidos" },
]

const clients = [
  "Petrobras", "Claro", "BS2", "Caixa Economica", "Globo.com",
  "Zurich", "HDI", "Generali", "Excelsior", "Ergodata",
  "Alelo", "Banco do Brasil Assets", "Liberty Seguros", "Mercado Livre", "JSL",
]

const testimonials = [
  {
    name: "Carlos Eduardo Silva",
    role: "Diretor de TI",
    company: "Grupo Excelsior",
    text: "A WebNetSystem transformou completamente a forma como gerenciamos nossos processos internos. O Talent Inova e uma ferramenta indispensavel para nossa operacao. Em 6 meses, reduzimos custos operacionais em 35%.",
    rating: 5,
  },
  {
    name: "Mariana Costa",
    role: "Gerente de RH",
    company: "BS2 Tecnologia",
    text: "Trabalhar com a WebNetSystem e ter a certeza de que estamos usando o que ha de melhor em tecnologia para gestao de pessoas. O suporte e excepcional e o sistema evolui constantemente com funcionalidades inovadoras.",
    rating: 5,
  },
  {
    name: "Roberto Mendes",
    role: "CEO",
    company: "Ergodata Solutions",
    text: "Conhecemos a WebNetSystem ha mais de 10 anos e a evolucao da empresa e impressionante. O Talent Inova consolidou tudo o que precisamos em uma unica plataforma inteligente, robusta e confiavel.",
    rating: 5,
  },
  {
    name: "Fernanda Oliveira",
    role: "Diretora Financeira",
    company: "Liberty Seguros",
    text: "A integracao entre os modulos financeiros e de RH no Talent Inova simplificou nosso dia a dia. A WebNetSystem entende realmente as necessidades das grandes empresas brasileiras.",
    rating: 5,
  },
]

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const hasAnimated = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true
          const duration = 1500
          const steps = 40
          const increment = value / steps
          let current = 0
          const timer = setInterval(() => {
            current += increment
            if (current >= value) {
              setCount(value)
              clearInterval(timer)
            } else {
              setCount(Math.floor(current))
            }
          }, duration / steps)
        }
      },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [value])

  return (
    <div ref={ref} className="text-3xl lg:text-4xl font-bold font-heading text-primary mb-1">
      {count}{suffix}
    </div>
  )
}

export default function SobreNosPage() {
  const [showMobileMenu, setShowMobileMenu] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      {/* ========== MOBILE MENU ========== */}
      {showMobileMenu && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 md:hidden" onClick={() => setShowMobileMenu(false)}>
          <div className="bg-card h-full w-72 border-r border-border p-6 flex flex-col" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-8">
              <TalentInovaLogo variant="full" size="sm" />
              <button onClick={() => setShowMobileMenu(false)} className="p-2 hover:bg-muted rounded-lg transition-colors" aria-label="Fechar menu">
                <X className="h-5 w-5 text-muted-foreground" />
              </button>
            </div>
            <nav className="flex flex-col gap-1 flex-1">
              <Link href="/" className="text-sm text-muted-foreground hover:text-foreground hover:bg-muted px-4 py-3 rounded-lg transition-colors">Inicio</Link>
              <span className="text-sm text-foreground font-medium bg-primary/10 border border-primary/20 px-4 py-3 rounded-lg">Sobre Nos</span>
            </nav>
          </div>
        </div>
      )}

      {/* ========== TOP NAV BAR ========== */}
      <header className="fixed top-0 left-0 right-0 z-40 border-b border-border/50 bg-background/80 backdrop-blur-md">
        <div className="container mx-auto flex items-center justify-between h-16 px-6">
          <Link href="/" aria-label="Voltar ao inicio">
            <TalentInovaLogo variant="full" size="sm" />
          </Link>
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Inicio
            </Link>
            <span className="text-sm text-foreground font-medium border-b-2 border-primary pb-0.5">
              Sobre Nos
            </span>
          </nav>
          <button onClick={() => setShowMobileMenu(true)} className="md:hidden p-2 hover:bg-muted rounded-lg transition-colors" aria-label="Abrir menu">
            <Menu className="h-5 w-5 text-muted-foreground" />
          </button>
        </div>
      </header>

      {/* ========== HERO - Text only ========== */}
      <section className="pt-16 relative overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px]" />
          <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-secondary/8 rounded-full blur-[120px]" />
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />
        </div>

        <div className="container mx-auto px-6 py-24 lg:py-32 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 mb-8">
              <Building2 className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">
                Sobre a WebNetSystem
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading text-foreground leading-tight mb-6 text-balance">
              Transformando empresas com{" "}
              <span className="text-gradient">tecnologia</span> ha mais de{" "}
              <span className="text-gradient">20 anos</span>
            </h1>
            <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto text-pretty">
              Fundada em 2005, a WebNetSystem nasceu com o proposito de levar
              inovacao digital para empresas de todos os portes. Com duas decadas
              de experiencia, construimos solucoes que realmente fazem a diferenca.
            </p>
          </div>
        </div>

        {/* Divider line */}
        <div className="h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      </section>

      {/* ========== NOSSA HISTORIA ========== */}
      <section className="py-20 px-6 bg-card">
        <div className="container mx-auto">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
              <Building2 className="h-5 w-5 text-primary" />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold font-heading text-foreground">
              Nossa Historia
            </h2>
          </div>

          <div className="max-w-4xl space-y-6">
            <p className="text-muted-foreground leading-relaxed text-lg">
              O{" "}
              <strong className="text-primary">Talent Inova</strong> nasceu da
              experiencia da{" "}
              <strong className="text-foreground">WebNetSystem</strong>, empresa
              fundada em{" "}
              <strong className="text-foreground">2005</strong> com o objetivo de
              levar transformacao digital para empresas de todos os portes. Com mais
              de{" "}
              <strong className="text-foreground">
                20 anos de experiencia
              </strong>{" "}
              em desenvolvimento de sistemas, decidimos revolucionar o mercado de
              gestao empresarial.
            </p>

            <p className="text-muted-foreground leading-relaxed text-lg">
              Localizada no{" "}
              <strong className="text-primary">Vale do Paraiba</strong>, nossa
              equipe conhece de perto as necessidades das empresas da regiao e de
              todo o Brasil. Desenvolvemos o{" "}
              <strong className="text-primary">Talent Inova</strong> para ser a
              solucao completa que faltava no mercado:{" "}
              <strong className="text-foreground">
                gestao de pessoas, produtividade, inteligencia artificial, controle
                financeiro e muito mais
              </strong>
              .
            </p>

            <p className="text-muted-foreground leading-relaxed text-lg">
              Ao longo de duas decadas, acumulamos a confianca de centenas de
              empresas de grande porte e nos consolidamos como referencia em
              solucoes tecnologicas corporativas. Nosso diferencial sempre foi
              a proximidade com o cliente e o compromisso inabalavel com a
              qualidade e inovacao constante.
            </p>
          </div>
        </div>
      </section>

      {/* ========== MISSAO, VISAO, VALORES ========== */}
      <section className="py-20 px-6 bg-background border-t border-border">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-3 gap-6">
            {/* Missao */}
            <div className="bg-card border border-border rounded-2xl p-8 hover:border-primary/30 transition-all duration-300 group">
              <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Target className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold font-heading text-foreground mb-4">
                Missao
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Transformar a gestao empresarial atraves da tecnologia,
                proporcionando mais tempo para o que realmente importa: o
                crescimento dos nossos clientes. Desenvolvemos solucoes inovadoras
                que simplificam processos complexos e geram resultados
                mensuraveis.
              </p>
            </div>

            {/* Visao */}
            <div className="bg-card border border-border rounded-2xl p-8 hover:border-primary/30 transition-all duration-300 group">
              <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Eye className="h-6 w-6 text-accent" />
              </div>
              <h3 className="text-xl font-bold font-heading text-foreground mb-4">
                Visao
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Ser a plataforma de gestao empresarial mais inovadora e utilizada
                do Brasil, presente em todas as empresas que buscam excelencia
                operacional. Queremos ser sinonimo de transformacao digital
                acessivel e eficiente.
              </p>
            </div>

            {/* Valores */}
            <div className="bg-card border border-border rounded-2xl p-8 hover:border-primary/30 transition-all duration-300 group">
              <div className="w-12 h-12 rounded-xl bg-secondary/15 border border-secondary/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Heart className="h-6 w-6 text-secondary-foreground" />
              </div>
              <h3 className="text-xl font-bold font-heading text-foreground mb-4">
                Valores
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Inovacao constante, compromisso com resultados, proximidade com o
                cliente e paixao pela tecnologia. Acreditamos que a transparencia
                e a etica sao a base de qualquer parceria duradoura.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========== ESTATISTICAS ========== */}
      <section className="py-16 px-6 bg-card border-t border-border">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-muted border border-border rounded-2xl p-6 text-center hover:border-primary/30 transition-all duration-300 group"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <stat.icon className="h-5 w-5 text-primary" />
                </div>
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== CLIENTES QUE CONFIAM ========== */}
      <section className="py-20 px-6 bg-background border-t border-border">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold font-heading text-foreground mb-3 text-balance">
              Clientes que Confiam em Nos
            </h2>
            <p className="text-muted-foreground">
              Empresas de grande porte que escolheram a WebNetSystem
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
            {clients.map((client) => (
              <div
                key={client}
                className="bg-card border border-border rounded-xl px-5 py-2.5 text-sm font-medium text-muted-foreground hover:text-foreground hover:border-primary/30 hover:bg-primary/5 transition-all duration-300 cursor-default"
              >
                {client}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== POR QUE CRIAMOS O TALENT INOVA ========== */}
      <section className="py-20 px-6 bg-card border-t border-border">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-14">
            <h2 className="text-2xl md:text-3xl font-bold font-heading text-foreground mb-4 text-balance">
              Por que criamos o Talent Inova?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              A historia por tras da plataforma que esta revolucionando a gestao
              empresarial no Brasil
            </p>
          </div>

          <div className="space-y-6">
            <div className="bg-muted border border-border rounded-2xl p-8 hover:border-primary/20 transition-all duration-300">
              <div className="flex items-start gap-5">
                <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 mt-0.5">
                  <Search className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-bold font-heading text-foreground mb-2">
                    O problema que identificamos
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Depois de 20 anos atendendo empresas de todos os tamanhos,
                    percebemos que a maioria utilizava dezenas de sistemas
                    diferentes que nao se comunicavam entre si. Isso gerava
                    retrabalho, perda de dados, falta de visao integrada e custos
                    desnecessarios.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-muted border border-border rounded-2xl p-8 hover:border-accent/20 transition-all duration-300">
              <div className="flex items-start gap-5">
                <div className="w-11 h-11 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0 mt-0.5">
                  <Lightbulb className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <h3 className="text-lg font-bold font-heading text-foreground mb-2">
                    A solucao que construimos
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Criamos o Talent Inova para ser a plataforma unica que toda
                    empresa brasileira precisava: um ERP completo com gestao de
                    pessoas, produtividade com IA, controle financeiro,
                    recrutamento inteligente e muito mais. Tudo integrado,
                    seguro e acessivel.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-muted border border-border rounded-2xl p-8 hover:border-secondary/20 transition-all duration-300">
              <div className="flex items-start gap-5">
                <div className="w-11 h-11 rounded-xl bg-secondary/15 border border-secondary/20 flex items-center justify-center shrink-0 mt-0.5">
                  <Gem className="h-5 w-5 text-secondary-foreground" />
                </div>
                <div>
                  <h3 className="text-lg font-bold font-heading text-foreground mb-2">
                    O diferencial da nossa experiencia
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Diferente de startups que criam produtos sem vivencia real, o
                    Talent Inova foi construido por quem vive o mercado ha duas
                    decadas. Cada funcionalidade nasceu de uma necessidade real
                    de um cliente real. Essa experiencia se traduz em um produto
                    maduro, confiavel e que realmente resolve problemas.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== TESTEMUNHOS ========== */}
      <section className="py-20 px-6 bg-background border-t border-border">
        <div className="container mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-2xl md:text-3xl font-bold font-heading text-foreground mb-3 text-balance">
              O que nossos clientes dizem
            </h2>
            <p className="text-muted-foreground">
              Depoimentos reais de quem confia na WebNetSystem
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="bg-card border border-border rounded-2xl p-8 hover:border-primary/30 transition-all duration-300 relative group"
              >
                <Quote className="h-8 w-8 text-primary/10 absolute top-6 right-6 group-hover:text-primary/20 transition-colors" />
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-primary text-primary"
                    />
                  ))}
                </div>
                <p className="text-muted-foreground leading-relaxed mb-6 text-sm">
                  {`"${t.text}"`}
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-border">
                  <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
                    <span className="text-sm font-bold text-primary">
                      {t.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")
                        .slice(0, 2)}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      {t.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {t.role} - {t.company}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== CTA BANNER ========== */}
      <section className="py-16 px-6 bg-primary">
        <div className="container mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Rocket className="h-8 w-8 text-primary-foreground" />
          </div>
          <h2 className="text-2xl md:text-3xl font-bold font-heading text-primary-foreground mb-3 text-balance">
            Conheca o Talent Inova
          </h2>
          <p className="text-primary-foreground/80 max-w-xl mx-auto mb-8 text-pretty">
            Nossa mais recente inovacao: uma plataforma completa de gestao
            empresarial com IA integrada, desenvolvida por quem entende o mercado
            brasileiro ha mais de 20 anos.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-background text-foreground font-semibold px-8 py-3 rounded-xl hover:bg-background/90 transition-colors"
          >
            Acessar a Plataforma
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* ========== FOOTER ========== */}
      <footer className="py-8 px-6 bg-card border-t border-border">
        <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <TalentInovaLogo variant="minimal" size="sm" />
          <p className="text-sm text-muted-foreground">
            WebNetSystem - Tecnologia e Inovacao desde 2005
          </p>
          <p className="text-xs text-muted-foreground">
            contato@webnetsystem.com.br
          </p>
        </div>
      </footer>
    </div>
  )
}
