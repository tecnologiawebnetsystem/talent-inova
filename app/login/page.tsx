import { LoginForm } from "@/components/login-form"
import { TalentInovaLogo } from "@/components/talent-inova-logo"

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <TalentInovaLogo variant="icon" size="lg" glow />
          </div>
          <h1 className="text-3xl font-bold font-heading text-foreground mb-2">Talent Inova</h1>
          <p className="text-muted-foreground">Sistema Inteligente de Gestao</p>
        </div>

        {/* Login Form */}
        <div className="bg-card backdrop-blur-md rounded-2xl p-8 border border-border">
          <LoginForm />
        </div>
      </div>
    </div>
  )
}
