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
          <div className="bg-white rounded-2xl max-w-6xl max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="sticky top-0 bg-white border-b border-orange-100 p-6 flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-700">📚 Manual Completo - Talent Inova ERP</h2>
              <button onClick={() => setShowWiki(false)} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <X className="h-6 w-6 text-gray-500" />
              </button>
            </div>
            <div className="p-8 space-y-12">
              <section>
                <h3 className="text-2xl font-bold text-gray-700 mb-6 border-b-2 border-orange-200 pb-2">
                  🎯 Visão Geral do Sistema
                </h3>
                <div className="bg-gradient-to-r from-orange-50 to-orange-25 p-6 rounded-xl mb-6">
                  <p className="text-gray-700 text-lg leading-relaxed mb-4">
                    O Talent Inova é um sistema ERP empresarial completo que integra gestão de pessoas, produtividade,
                    inteligência artificial e automação de processos em uma única plataforma robusta e escalável.
                  </p>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-bold text-gray-700 mb-3">🚀 Benefícios Quantificáveis:</h4>
                      <ul className="space-y-2 text-gray-600">
                        <li>• Aumento de produtividade: 35-45%</li>
                        <li>• Redução de custos operacionais: 25-30%</li>
                        <li>• Economia de tempo em processos: 60%</li>
                        <li>• ROI médio em 6-8 meses</li>
                        <li>• Redução de erros humanos: 80%</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-700 mb-3">🎯 Público-Alvo:</h4>
                      <ul className="space-y-2 text-gray-600">
                        <li>• Empresas de 10 a 5000+ funcionários</li>
                        <li>• Prestadores de serviços</li>
                        <li>• Consultorias e agências</li>
                        <li>• Empresas de tecnologia</li>
                        <li>• Organizações que valorizam produtividade</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </section>

              <section>
                <h3 className="text-2xl font-bold text-gray-700 mb-6 border-b-2 border-orange-200 pb-2">
                  👥 Perfis e Hierarquia de Usuários
                </h3>

                <div className="space-y-6">
                  <div className="border-l-4 border-red-500 bg-red-50 p-6 rounded-r-xl">
                    <h4 className="text-xl font-bold text-red-700 mb-4">🔴 ADMINISTRADOR - Controle Total</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <h5 className="font-semibold text-gray-700 mb-2">Permissões Exclusivas:</h5>
                        <ul className="text-sm text-gray-600 space-y-1">
                          <li>• Configuração completa do sistema</li>
                          <li>• Gestão de usuários e permissões</li>
                          <li>• Backup e restauração de dados</li>
                          <li>• Configurações de segurança avançadas</li>
                          <li>• Relatórios executivos globais</li>
                          <li>• Integração com sistemas externos</li>
                        </ul>
                      </div>
                      <div>
                        <h5 className="font-semibold text-gray-700 mb-2">Regras de Negócio:</h5>
                        <ul className="text-sm text-gray-600 space-y-1">
                          <li>• Único perfil com acesso total irrestrito</li>
                          <li>• Pode criar/editar/excluir qualquer usuário</li>
                          <li>• Acesso a logs de auditoria completos</li>
                          <li>• Configuração de políticas empresariais</li>
                          <li>• Aprovação de configurações críticas</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="border-l-4 border-blue-500 bg-blue-50 p-6 rounded-r-xl">
                    <h4 className="text-xl font-bold text-blue-700 mb-4">🔵 GERENTE - Gestão Departamental</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <h5 className="font-semibold text-gray-700 mb-2">Permissões Departamentais:</h5>
                        <ul className="text-sm text-gray-600 space-y-1">
                          <li>• Gestão da equipe direta</li>
                          <li>• Aprovação de solicitações (férias, horas)</li>
                          <li>• Relatórios de produtividade da equipe</li>
                          <li>• Configuração de metas departamentais</li>
                          <li>• Avaliação de desempenho</li>
                          <li>• Gestão de projetos da área</li>
                        </ul>
                      </div>
                      <div>
                        <h5 className="font-semibold text-gray-700 mb-2">Regras de Negócio:</h5>
                        <ul className="text-sm text-gray-600 space-y-1">
                          <li>• Acesso limitado à sua equipe/departamento</li>
                          <li>• Não pode alterar configurações globais</li>
                          <li>• Workflow de aprovações obrigatório</li>
                          <li>• Relatórios limitados ao escopo gerencial</li>
                          <li>• Pode delegar tarefas e definir prioridades</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="border-l-4 border-emerald-500 bg-emerald-50 p-6 rounded-r-xl">
                    <h4 className="text-xl font-bold text-emerald-700 mb-4">🟢 FUNCIONÁRIO - Operacional</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <h5 className="font-semibold text-gray-700 mb-2">Funcionalidades Principais:</h5>
                        <ul className="text-sm text-gray-600 space-y-1">
                          <li>• Registro de ponto eletrônico</li>
                          <li>• Controle de produtividade pessoal</li>
                          <li>• Solicitações (férias, atestados)</li>
                          <li>• Acesso ao chat IA personalizado</li>
                          <li>• Visualização de tarefas e projetos</li>
                          <li>• Relatórios pessoais de desempenho</li>
                        </ul>
                      </div>
                      <div>
                        <h5 className="font-semibold text-gray-700 mb-2">Regras de Negócio:</h5>
                        <ul className="text-sm text-gray-600 space-y-1">
                          <li>• Acesso apenas aos próprios dados</li>
                          <li>• Não pode aprovar solicitações</li>
                          <li>• Monitoramento de produtividade ativo</li>
                          <li>• Workflow de aprovações para solicitações</li>
                          <li>• Acesso limitado a relatórios gerenciais</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="border-l-4 border-orange-500 bg-orange-50 p-6 rounded-r-xl">
                    <h4 className="text-xl font-bold text-orange-700 mb-4">
                      🟠 PRESTADOR DE SERVIÇOS - Controle de Projetos
                    </h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <h5 className="font-semibold text-gray-700 mb-2">Funcionalidades Específicas:</h5>
                        <ul className="text-sm text-gray-600 space-y-1">
                          <li>• Controle de horas por projeto</li>
                          <li>• Gestão de contratos e pagamentos</li>
                          <li>• Relatórios de faturamento</li>
                          <li>• Aprovação de horas trabalhadas</li>
                          <li>• Gestão de múltiplos clientes</li>
                          <li>• Controle de entregas e milestones</li>
                        </ul>
                      </div>
                      <div>
                        <h5 className="font-semibold text-gray-700 mb-2">Regras de Negócio:</h5>
                        <ul className="text-sm text-gray-600 space-y-1">
                          <li>• Horas devem ser aprovadas pelo gestor</li>
                          <li>• Faturamento baseado em horas aprovadas</li>
                          <li>• Controle de SLA por projeto</li>
                          <li>• Relatórios mensais obrigatórios</li>
                          <li>• Integração com sistema de pagamentos</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="border-l-4 border-purple-500 bg-purple-50 p-6 rounded-r-xl">
                    <h4 className="text-xl font-bold text-purple-700 mb-4">🟣 RECURSOS HUMANOS - Gestão de Pessoas</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <h5 className="font-semibold text-gray-700 mb-2">Módulos Específicos:</h5>
                        <ul className="text-sm text-gray-600 space-y-1">
                          <li>• Recrutamento e seleção</li>
                          <li>• Onboarding de funcionários</li>
                          <li>• Gestão de benefícios</li>
                          <li>• Treinamentos e desenvolvimento</li>
                          <li>• Avaliações de desempenho</li>
                          <li>• Controle de documentos pessoais</li>
                        </ul>
                      </div>
                      <div>
                        <h5 className="font-semibold text-gray-700 mb-2">Regras de Negócio:</h5>
                        <ul className="text-sm text-gray-600 space-y-1">
                          <li>• Acesso a dados pessoais de todos funcionários</li>
                          <li>• Workflow de aprovações para benefícios</li>
                          <li>• Compliance com LGPD obrigatório</li>
                          <li>• Relatórios de turnover e satisfação</li>
                          <li>• Integração com folha de pagamento</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="border-l-4 border-teal-500 bg-teal-50 p-6 rounded-r-xl">
                    <h4 className="text-xl font-bold text-teal-700 mb-4">
                      🔷 FINANCEIRO - Controle Fiscal e Financeiro
                    </h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <h5 className="font-semibold text-gray-700 mb-2">Módulos Financeiros:</h5>
                        <ul className="text-sm text-gray-600 space-y-1">
                          <li>• Contas a pagar e receber</li>
                          <li>• Fluxo de caixa e projeções</li>
                          <li>• Controle de orçamentos</li>
                          <li>• Conciliação bancária</li>
                          <li>• Relatórios fiscais e contábeis</li>
                          <li>• Gestão de impostos e tributos</li>
                        </ul>
                      </div>
                      <div>
                        <h5 className="font-semibold text-gray-700 mb-2">Regras de Negócio:</h5>
                        <ul className="text-sm text-gray-600 space-y-1">
                          <li>• Aprovação obrigatória para pagamentos</li>
                          <li>• Segregação de funções (4 olhos)</li>
                          <li>• Auditoria completa de transações</li>
                          <li>• Compliance fiscal automatizado</li>
                          <li>• Relatórios gerenciais em tempo real</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              <section>
                <h3 className="text-2xl font-bold text-gray-700 mb-6 border-b-2 border-orange-200 pb-2">
                  ⚙️ Regras de Negócio Detalhadas
                </h3>

                <div className="space-y-8">
                  <div className="bg-gradient-to-r from-emerald-50 to-emerald-25 p-6 rounded-xl">
                    <h4 className="text-xl font-bold text-emerald-700 mb-4">
                      📊 ProdutivERP - Sistema de Produtividade
                    </h4>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h5 className="font-semibold text-gray-700 mb-3">Funcionamento:</h5>
                        <ul className="text-sm text-gray-600 space-y-2">
                          <li>
                            • <strong>Captura automática:</strong> Screenshots a cada 10 minutos durante horário de
                            trabalho
                          </li>
                          <li>
                            • <strong>Análise de atividade:</strong> Detecção de mouse/teclado para classificar
                            produtividade
                          </li>
                          <li>
                            • <strong>Categorização IA:</strong> Classificação automática de atividades
                            (produtiva/improdutiva)
                          </li>
                          <li>
                            • <strong>Relatórios em tempo real:</strong> Dashboard com métricas atualizadas
                            instantaneamente
                          </li>
                          <li>
                            • <strong>Alertas inteligentes:</strong> Notificações para períodos de inatividade
                          </li>
                        </ul>
                      </div>
                      <div>
                        <h5 className="font-semibold text-gray-700 mb-3">Regras de Compliance:</h5>
                        <ul className="text-sm text-gray-600 space-y-2">
                          <li>
                            • <strong>LGPD:</strong> Consentimento explícito obrigatório do funcionário
                          </li>
                          <li>
                            • <strong>Privacidade:</strong> Screenshots não capturam dados pessoais/senhas
                          </li>
                          <li>
                            • <strong>Horário de trabalho:</strong> Monitoramento apenas durante expediente
                          </li>
                          <li>
                            • <strong>Transparência:</strong> Funcionário visualiza próprios dados de produtividade
                          </li>
                          <li>
                            • <strong>Retenção:</strong> Dados mantidos por 12 meses, depois automaticamente excluídos
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-blue-50 to-blue-25 p-6 rounded-xl">
                    <h4 className="text-xl font-bold text-blue-700 mb-4">🤖 Assistente IA - Automação Inteligente</h4>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h5 className="font-semibold text-gray-700 mb-3">Capacidades da IA:</h5>
                        <ul className="text-sm text-gray-600 space-y-2">
                          <li>
                            • <strong>Análise preditiva:</strong> Previsão de tendências e gargalos
                          </li>
                          <li>
                            • <strong>Automação de processos:</strong> Workflows inteligentes baseados em padrões
                          </li>
                          <li>
                            • <strong>Assistente personalizado:</strong> Respostas contextuais por perfil de usuário
                          </li>
                          <li>
                            • <strong>Otimização de recursos:</strong> Sugestões para melhoria de eficiência
                          </li>
                          <li>
                            • <strong>Detecção de anomalias:</strong> Identificação automática de irregularidades
                          </li>
                        </ul>
                      </div>
                      <div>
                        <h5 className="font-semibold text-gray-700 mb-3">Regras de Operação:</h5>
                        <ul className="text-sm text-gray-600 space-y-2">
                          <li>
                            • <strong>Aprendizado contínuo:</strong> IA evolui com uso e feedback dos usuários
                          </li>
                          <li>
                            • <strong>Segurança de dados:</strong> Processamento local, dados não saem da empresa
                          </li>
                          <li>
                            • <strong>Aprovação humana:</strong> Decisões críticas sempre requerem validação
                          </li>
                          <li>
                            • <strong>Auditoria completa:</strong> Log de todas ações e sugestões da IA
                          </li>
                          <li>
                            • <strong>Personalização:</strong> Configuração específica por departamento/função
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-purple-50 to-purple-25 p-6 rounded-xl">
                    <h4 className="text-xl font-bold text-purple-700 mb-4">👥 Gestão de RH - Ciclo Completo</h4>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h5 className="font-semibold text-gray-700 mb-3">Processos Automatizados:</h5>
                        <ul className="text-sm text-gray-600 space-y-2">
                          <li>
                            • <strong>Recrutamento:</strong> Triagem automática de currículos com IA
                          </li>
                          <li>
                            • <strong>Onboarding:</strong> Checklist digital e assinatura eletrônica
                          </li>
                          <li>
                            • <strong>Avaliações:</strong> Ciclos automáticos de feedback 360°
                          </li>
                          <li>
                            • <strong>Treinamentos:</strong> Plataforma LMS integrada com certificações
                          </li>
                          <li>
                            • <strong>Benefícios:</strong> Portal self-service para funcionários
                          </li>
                        </ul>
                      </div>
                      <div>
                        <h5 className="font-semibold text-gray-700 mb-3">Compliance e Governança:</h5>
                        <ul className="text-sm text-gray-600 space-y-2">
                          <li>
                            • <strong>LGPD:</strong> Controle total de dados pessoais e consentimentos
                          </li>
                          <li>
                            • <strong>Trabalhista:</strong> Compliance automático com CLT e convenções
                          </li>
                          <li>
                            • <strong>Auditoria:</strong> Trilha completa de alterações em dados pessoais
                          </li>
                          <li>
                            • <strong>Relatórios legais:</strong> RAIS, CAGED, eSocial automatizados
                          </li>
                          <li>
                            • <strong>Segurança:</strong> Criptografia end-to-end para dados sensíveis
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-teal-50 to-teal-25 p-6 rounded-xl">
                    <h4 className="text-xl font-bold text-teal-700 mb-4">💰 Controle Financeiro - Gestão Fiscal</h4>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h5 className="font-semibold text-gray-700 mb-3">Automação Financeira:</h5>
                        <ul className="text-sm text-gray-600 space-y-2">
                          <li>
                            • <strong>Conciliação bancária:</strong> Importação automática de extratos (OFX/API)
                          </li>
                          <li>
                            • <strong>Fluxo de caixa:</strong> Projeções inteligentes baseadas em histórico
                          </li>
                          <li>
                            • <strong>Cobrança automática:</strong> Envio de boletos e lembretes por email/WhatsApp
                          </li>
                          <li>
                            • <strong>Impostos:</strong> Cálculo automático de tributos (ICMS, ISS, PIS, COFINS)
                          </li>
                          <li>
                            • <strong>DRE em tempo real:</strong> Demonstrativo atualizado automaticamente
                          </li>
                        </ul>
                      </div>
                      <div>
                        <h5 className="font-semibold text-gray-700 mb-3">Controles e Aprovações:</h5>
                        <ul className="text-sm text-gray-600 space-y-2">
                          <li>
                            • <strong>Alçadas de aprovação:</strong> Workflow baseado em valores e categorias
                          </li>
                          <li>
                            • <strong>Segregação de funções:</strong> Quem lança não pode aprovar
                          </li>
                          <li>
                            • <strong>Auditoria fiscal:</strong> Rastro completo de todas transações
                          </li>
                          <li>
                            • <strong>Backup automático:</strong> Dados replicados em tempo real
                          </li>
                          <li>
                            • <strong>Relatórios gerenciais:</strong> Dashboards executivos atualizados
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              <section>
                <h3 className="text-2xl font-bold text-gray-700 mb-6 border-b-2 border-orange-200 pb-2">
                  🔒 Segurança e Compliance
                </h3>
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="bg-red-50 p-6 rounded-xl">
                    <h4 className="text-lg font-bold text-red-700 mb-4">🛡️ Segurança de Dados</h4>
                    <ul className="text-sm text-gray-600 space-y-2">
                      <li>
                        • <strong>Criptografia AES-256:</strong> Dados em repouso e em trânsito
                      </li>
                      <li>
                        • <strong>Autenticação 2FA:</strong> Obrigatória para perfis administrativos
                      </li>
                      <li>
                        • <strong>Backup automático:</strong> 3 cópias (local, nuvem, offsite)
                      </li>
                      <li>
                        • <strong>Logs de auditoria:</strong> Rastreamento completo de ações
                      </li>
                      <li>
                        • <strong>Controle de acesso:</strong> Permissões granulares por funcionalidade
                      </li>
                      <li>
                        • <strong>Sessões seguras:</strong> Timeout automático e controle de IP
                      </li>
                    </ul>
                  </div>
                  <div className="bg-blue-50 p-6 rounded-xl">
                    <h4 className="text-lg font-bold text-blue-700 mb-4">📋 Compliance Regulatório</h4>
                    <ul className="text-sm text-gray-600 space-y-2">
                      <li>
                        • <strong>LGPD:</strong> Controle total de dados pessoais e consentimentos
                      </li>
                      <li>
                        • <strong>SOX:</strong> Controles internos para empresas de capital aberto
                      </li>
                      <li>
                        • <strong>ISO 27001:</strong> Gestão de segurança da informação
                      </li>
                      <li>
                        • <strong>GDPR:</strong> Compliance para operações internacionais
                      </li>
                      <li>
                        • <strong>Trabalhista:</strong> CLT, convenções coletivas, eSocial
                      </li>
                      <li>
                        • <strong>Fiscal:</strong> SPED, NFe, CTe, MDFe automatizados
                      </li>
                    </ul>
                  </div>
                </div>
              </section>

              <section>
                <h3 className="text-2xl font-bold text-gray-700 mb-6 border-b-2 border-orange-200 pb-2">
                  📞 Suporte e Treinamento
                </h3>
                <div className="bg-gradient-to-r from-gray-50 to-gray-25 p-6 rounded-xl">
                  <div className="grid md:grid-cols-3 gap-6">
                    <div>
                      <h4 className="font-bold text-gray-700 mb-3">🎯 Suporte Técnico</h4>
                      <ul className="text-sm text-gray-600 space-y-1">
                        <li>
                          • <strong>24/7:</strong> Suporte crítico
                        </li>
                        <li>
                          • <strong>SLA:</strong> 4h para crítico, 24h para normal
                        </li>
                        <li>
                          • <strong>Canais:</strong> Chat, email, telefone, WhatsApp
                        </li>
                        <li>
                          • <strong>Níveis:</strong> N1, N2, N3 especializados
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-700 mb-3">📚 Treinamento</h4>
                      <ul className="text-sm text-gray-600 space-y-1">
                        <li>
                          • <strong>Onboarding:</strong> 40h de treinamento inicial
                        </li>
                        <li>
                          • <strong>EAD:</strong> Plataforma com 200+ cursos
                        </li>
                        <li>
                          • <strong>Certificação:</strong> Programa oficial Talent Inova
                        </li>
                        <li>
                          • <strong>Webinars:</strong> Semanais sobre novidades
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-700 mb-3">🔧 Implementação</h4>
                      <ul className="text-sm text-gray-600 space-y-1">
                        <li>
                          • <strong>Consultoria:</strong> Especialista dedicado
                        </li>
                        <li>
                          • <strong>Migração:</strong> Dados de sistemas legados
                        </li>
                        <li>
                          • <strong>Customização:</strong> Adaptação aos processos
                        </li>
                        <li>
                          • <strong>Go-live:</strong> Acompanhamento 30 dias
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <p className="text-gray-600 text-center">
                      <strong>Contato:</strong> contato@talentinova.com | <strong>Telefone:</strong> +55 (11) 9999-9999
                      |<strong>Horário:</strong> Segunda a Sexta, 8h às 18h
                    </p>
                  </div>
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
