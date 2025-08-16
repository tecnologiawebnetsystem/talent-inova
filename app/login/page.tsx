import { LoginForm } from "@/components/login-form"
import { CompanyInfo } from "@/components/company-info"

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header with Logo */}
      <header className="w-full py-6 px-8 border-b border-border">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-xl">ERP</span>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-foreground">ServiçosPro</h1>
            <p className="text-sm text-muted-foreground">Sistema de Gestão Empresarial</p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex">
        <div className="flex-1 flex">
          {/* Company Info Section */}
          <div className="flex-1 p-8 flex flex-col justify-center">
            <CompanyInfo />
          </div>

          {/* Login Form Section */}
          <div className="w-96 p-8 flex flex-col justify-center bg-card border-l border-border">
            <LoginForm />
          </div>
        </div>
      </main>
    </div>
  )
}
