import { Building2, Users, Shield, Clock, Activity } from "lucide-react"

export function CompanyInfo() {
  return (
    <div className="max-w-2xl">
      <div className="mb-8">
        <h2 className="text-4xl font-bold text-foreground mb-4">Talent Inova - Transforme sua gestão empresarial</h2>
        <p className="text-lg text-muted-foreground leading-relaxed">
          Sistema ERP completo e elegante para serviços, com controle total de processos, gestão de pessoas e
          monitoramento de produtividade. Aumente a eficiência e performance da sua empresa com inovação e sofisticação.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-6 mb-8">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
            <Building2 className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Gestão Completa</h3>
            <p className="text-sm text-muted-foreground">Backoffice, CRM, Financeiro e muito mais</p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
            <Users className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Gestão de Pessoas</h3>
            <p className="text-sm text-muted-foreground">RH, Folha de Pagamento e Ponto Eletrônico</p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
            <Activity className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">ProdutivERP</h3>
            <p className="text-sm text-muted-foreground">Monitoramento inteligente de produtividade</p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
            <Shield className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Segurança</h3>
            <p className="text-sm text-muted-foreground">Controle de acesso e gestão de riscos</p>
          </div>
        </div>

        <div className="flex items-start gap-3 col-span-2 justify-center">
          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
            <Clock className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Ponto Online</h3>
            <p className="text-sm text-muted-foreground">Sistema integrado de controle de ponto</p>
          </div>
        </div>
      </div>

      <div className="relative">
        <img
          src="/modern-elegant-office.png"
          alt="Ambiente de trabalho moderno e elegante"
          className="rounded-lg shadow-lg w-full h-64 object-cover"
        />
      </div>
    </div>
  )
}
