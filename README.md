# Talent Inova - Sistema Inteligente de Gestão Empresarial

*Sistema ERP completo desenvolvido com Next.js 15 e v0.app*

[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?style=for-the-badge&logo=vercel)](https://vercel.com/webnetsystems-projects/v0-project-servicos)
[![Built with v0](https://img.shields.io/badge/Built%20with-v0.app-black?style=for-the-badge)](https://v0.app/chat/projects/xOfP9ouDG4q)

## 📋 Visão Geral

O **Talent Inova** é um sistema completo de gestão empresarial que oferece soluções integradas para diferentes tipos de usuários e necessidades corporativas. Desenvolvido com tecnologias modernas, o sistema suporta múltiplos perfis de usuário com funcionalidades específicas e personalizadas.

## 🚀 Funcionalidades Principais

### 🎯 **ProdutivERP** - Sistema de Monitoramento de Produtividade
- Captura automática de tela em intervalos configuráveis
- Rastreamento de tempo com detecção de atividade
- Sistema anti-burla com múltiplas camadas de verificação
- Relatórios detalhados de produtividade
- Controle de horas para prestadores de serviço

### 🤖 **Assistente IA Integrado**
- Chat inteligente adaptado por perfil de usuário
- Suporte contextual para diferentes departamentos
- Análise de dados e geração de insights

### 📊 **Dashboards Personalizados**
- KPIs em tempo real por departamento
- Gráficos interativos e relatórios avançados
- Métricas de performance personalizáveis

### 👥 **Gestão Completa de Pessoas**
- Sistema de RH com recrutamento e seleção
- Controle de benefícios e treinamentos
- Medicina e segurança do trabalho

### 💰 **Módulo Financeiro Robusto**
- Controle de contas a pagar/receber
- Fluxo de caixa com projeções de IA
- Compliance fiscal e relatórios contábeis

## 👤 Perfis de Usuário

### 🔴 **Administrador** (`admin@servicospro.com`)
- Acesso completo ao sistema
- Gestão de usuários e permissões
- Configurações globais e backup

### 🔵 **Gerente** (`manager@servicospro.com`)
- Dashboard gerencial
- Central de aprovações
- Gestão de equipe e projetos

### 🟢 **Funcionário** (`employee@servicospro.com`)
- Ponto eletrônico
- Holerite e benefícios
- Portal do funcionário

### 🟠 **Prestador de Serviço** (`prestador@servicospro.com`)
- ProdutivERP com controle de horas
- Sistema de aprovação e faturamento
- Gestão de notas fiscais

### 🟣 **RH** (`rh@servicospro.com`)
- Gestão completa de pessoas
- Recrutamento e seleção
- Benefícios e treinamentos

### 🟢 **Financeiro** (`financeiro@servicospro.com`)
- Controle financeiro completo
- Pagamentos e compliance
- Relatórios fiscais

## 🛠️ Tecnologias Utilizadas

- **Framework**: Next.js 15 (App Router)
- **Linguagem**: TypeScript
- **Estilização**: Tailwind CSS v4
- **Componentes**: shadcn/ui
- **Autenticação**: Sistema próprio com múltiplos perfis
- **Deploy**: Vercel
- **Desenvolvimento**: v0.app

## 🚀 Como Executar

### Pré-requisitos
- Node.js 18+ 
- npm ou yarn

### Instalação
\`\`\`bash
# Clone o repositório
git clone https://github.com/webnetsystems-projects/v0-project-servicos.git

# Instale as dependências
npm install

# Execute em modo de desenvolvimento
npm run dev
\`\`\`

### Acesso ao Sistema
Acesse `http://localhost:3000` e use uma das credenciais de teste:

| Perfil | Email | Senha | Cor do Tema |
|--------|-------|-------|-------------|
| Admin | `admin@servicospro.com` | `admin123` | 🔴 Vermelho |
| Gerente | `manager@servicospro.com` | `manager123` | 🔵 Azul |
| Funcionário | `employee@servicospro.com` | `employee123` | 🟢 Verde |
| Prestador | `prestador@servicospro.com` | `prestador123` | 🟠 Laranja |
| RH | `rh@servicospro.com` | `rh123` | 🟣 Roxo |
| Financeiro | `financeiro@servicospro.com` | `financeiro123` | 🟢 Teal |

## 📁 Estrutura do Projeto

\`\`\`
├── app/                    # Páginas do Next.js (App Router)
│   ├── admin/             # Páginas administrativas
│   ├── produtiv-erp/      # Sistema de produtividade
│   ├── login/             # Autenticação
│   └── ...                # Outras páginas
├── components/            # Componentes reutilizáveis
│   ├── ui/               # Componentes base (shadcn/ui)
│   └── ...               # Componentes específicos
├── lib/                  # Utilitários e contextos
│   ├── auth-context.tsx  # Contexto de autenticação
│   └── utils.ts          # Funções utilitárias
└── hooks/                # Custom hooks
\`\`\`

## 🎨 Sistema de Cores Dinâmicas

O sistema implementa cores dinâmicas baseadas no perfil do usuário logado:
- Cada perfil possui sua identidade visual única
- Cores aplicadas automaticamente no login
- Consistência visual em todo o sistema

## 📈 Métricas do Sistema

- **260+ páginas funcionais**
- **6 perfis de usuário distintos**
- **Sistema de permissões granular**
- **Mais de 50 componentes reutilizáveis**
- **Interface responsiva e acessível**

## 🔧 Deploy

O projeto está configurado para deploy automático na Vercel:

**[https://vercel.com/webnetsystems-projects/v0-project-servicos](https://vercel.com/webnetsystems-projects/v0-project-servicos)**

## 🤝 Desenvolvimento Contínuo

Continue desenvolvendo o projeto em:

**[https://v0.app/chat/projects/xOfP9ouDG4q](https://v0.app/chat/projects/xOfP9ouDG4q)**

## 📄 Licença

Este projeto foi desenvolvido como uma solução empresarial completa, demonstrando as capacidades do v0.app na criação de sistemas complexos e funcionais.

---

*Desenvolvido com ❤️ usando v0.app - A nova era do desenvolvimento web*
