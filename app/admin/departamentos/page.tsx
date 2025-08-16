"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Building2, Users, Plus, Edit, Trash2, Mail, Phone, MapPin } from "lucide-react"

interface Department {
  id: string
  name: string
  description: string
  email: string
  phone: string
  manager: string
  location: string
  active: boolean
  employeeCount: number
  createdAt: string
}

interface UserProfile {
  id: string
  name: string
  email: string
  role: string
  department: string
  permissions: string[]
  active: boolean
  lastLogin: string
}

export default function DepartamentosPage() {
  const [departments, setDepartments] = useState<Department[]>([
    {
      id: "1",
      name: "Tecnologia da Informação",
      description: "Responsável por toda infraestrutura tecnológica da empresa",
      email: "ti@servicospro.com",
      phone: "(11) 99999-0001",
      manager: "Carlos Silva",
      location: "Sala 201 - 2º Andar",
      active: true,
      employeeCount: 12,
      createdAt: "2024-01-15",
    },
    {
      id: "2",
      name: "Recursos Humanos",
      description: "Gestão de pessoas, recrutamento e desenvolvimento",
      email: "rh@servicospro.com",
      phone: "(11) 99999-0002",
      manager: "Ana Santos",
      location: "Sala 105 - 1º Andar",
      active: true,
      employeeCount: 8,
      createdAt: "2024-01-15",
    },
    {
      id: "3",
      name: "Financeiro",
      description: "Controle financeiro, contas e orçamentos",
      email: "financeiro@servicospro.com",
      phone: "(11) 99999-0003",
      manager: "Roberto Lima",
      location: "Sala 301 - 3º Andar",
      active: true,
      employeeCount: 6,
      createdAt: "2024-01-15",
    },
    {
      id: "4",
      name: "Comercial",
      description: "Vendas, relacionamento com clientes e parcerias",
      email: "comercial@servicospro.com",
      phone: "(11) 99999-0004",
      manager: "Mariana Costa",
      location: "Sala 102 - 1º Andar",
      active: true,
      employeeCount: 15,
      createdAt: "2024-01-15",
    },
  ])

  const [profiles, setProfiles] = useState<UserProfile[]>([
    {
      id: "1",
      name: "João Silva",
      email: "joao@servicospro.com",
      role: "Funcionário",
      department: "Tecnologia da Informação",
      permissions: ["chamados", "ponto", "holerite", "treinamentos"],
      active: true,
      lastLogin: "2024-12-15 14:30",
    },
    {
      id: "2",
      name: "Maria Santos",
      email: "maria@servicospro.com",
      role: "Gerente",
      department: "Recursos Humanos",
      permissions: ["chamados", "gestao_equipe", "relatorios", "aprovacoes"],
      active: true,
      lastLogin: "2024-12-15 09:15",
    },
  ])

  const [selectedDepartment, setSelectedDepartment] = useState<Department | null>(null)
  const [selectedProfile, setSelectedProfile] = useState<UserProfile | null>(null)
  const [isEditingDept, setIsEditingDept] = useState(false)
  const [isEditingProfile, setIsEditingProfile] = useState(false)

  const handleSaveDepartment = (dept: Department) => {
    if (isEditingDept && selectedDepartment) {
      setDepartments(departments.map((d) => (d.id === selectedDepartment.id ? dept : d)))
    } else {
      setDepartments([
        ...departments,
        { ...dept, id: Date.now().toString(), createdAt: new Date().toISOString().split("T")[0] },
      ])
    }
    setSelectedDepartment(null)
    setIsEditingDept(false)
  }

  const handleSaveProfile = (profile: UserProfile) => {
    if (isEditingProfile && selectedProfile) {
      setProfiles(profiles.map((p) => (p.id === selectedProfile.id ? profile : p)))
    } else {
      setProfiles([...profiles, { ...profile, id: Date.now().toString(), lastLogin: "Nunca" }])
    }
    setSelectedProfile(null)
    setIsEditingProfile(false)
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Gestão de Departamentos e Perfis</h1>
          <p className="text-gray-600 mt-2">Configure departamentos, usuários e permissões do sistema</p>
        </div>
      </div>

      <Tabs defaultValue="departamentos" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="departamentos" className="flex items-center gap-2">
            <Building2 className="h-4 w-4" />
            Departamentos
          </TabsTrigger>
          <TabsTrigger value="perfis" className="flex items-center gap-2">
            <Users className="h-4 w-4" />
            Perfis de Usuário
          </TabsTrigger>
        </TabsList>

        <TabsContent value="departamentos" className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold">Departamentos Cadastrados</h2>
            <Dialog>
              <DialogTrigger asChild>
                <Button
                  onClick={() => {
                    setSelectedDepartment(null)
                    setIsEditingDept(false)
                  }}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Novo Departamento
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>{isEditingDept ? "Editar" : "Novo"} Departamento</DialogTitle>
                  <DialogDescription>Configure as informações do departamento</DialogDescription>
                </DialogHeader>
                <DepartmentForm
                  department={selectedDepartment}
                  onSave={handleSaveDepartment}
                  isEditing={isEditingDept}
                />
              </DialogContent>
            </Dialog>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {departments.map((dept) => (
              <Card key={dept.id} className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2">
                      <Building2 className="h-5 w-5 text-emerald-600" />
                      <CardTitle className="text-lg">{dept.name}</CardTitle>
                    </div>
                    <Badge variant={dept.active ? "default" : "secondary"}>{dept.active ? "Ativo" : "Inativo"}</Badge>
                  </div>
                  <CardDescription className="text-sm">{dept.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Mail className="h-4 w-4" />
                    {dept.email}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Phone className="h-4 w-4" />
                    {dept.phone}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <MapPin className="h-4 w-4" />
                    {dept.location}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Users className="h-4 w-4" />
                    {dept.employeeCount} funcionários
                  </div>
                  <div className="flex gap-2 pt-2">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setSelectedDepartment(dept)
                            setIsEditingDept(true)
                          }}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl">
                        <DialogHeader>
                          <DialogTitle>Editar Departamento</DialogTitle>
                          <DialogDescription>Atualize as informações do departamento</DialogDescription>
                        </DialogHeader>
                        <DepartmentForm
                          department={selectedDepartment}
                          onSave={handleSaveDepartment}
                          isEditing={isEditingDept}
                        />
                      </DialogContent>
                    </Dialog>
                    <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700 bg-transparent">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="perfis" className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold">Perfis de Usuário</h2>
            <Dialog>
              <DialogTrigger asChild>
                <Button
                  onClick={() => {
                    setSelectedProfile(null)
                    setIsEditingProfile(false)
                  }}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Novo Perfil
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>{isEditingProfile ? "Editar" : "Novo"} Perfil</DialogTitle>
                  <DialogDescription>Configure o perfil e permissões do usuário</DialogDescription>
                </DialogHeader>
                <ProfileForm
                  profile={selectedProfile}
                  departments={departments}
                  onSave={handleSaveProfile}
                  isEditing={isEditingProfile}
                />
              </DialogContent>
            </Dialog>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {profiles.map((profile) => (
              <Card key={profile.id}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                        <Users className="h-6 w-6 text-emerald-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">{profile.name}</h3>
                        <p className="text-gray-600">{profile.email}</p>
                        <div className="flex items-center gap-4 mt-1">
                          <Badge variant="outline">{profile.role}</Badge>
                          <span className="text-sm text-gray-500">{profile.department}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={profile.active ? "default" : "secondary"}>
                        {profile.active ? "Ativo" : "Inativo"}
                      </Badge>
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              setSelectedProfile(profile)
                              setIsEditingProfile(true)
                            }}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl">
                          <DialogHeader>
                            <DialogTitle>Editar Perfil</DialogTitle>
                            <DialogDescription>Atualize o perfil e permissões do usuário</DialogDescription>
                          </DialogHeader>
                          <ProfileForm
                            profile={selectedProfile}
                            departments={departments}
                            onSave={handleSaveProfile}
                            isEditing={isEditingProfile}
                          />
                        </DialogContent>
                      </Dialog>
                    </div>
                  </div>
                  <div className="mt-4">
                    <p className="text-sm text-gray-600 mb-2">Permissões:</p>
                    <div className="flex flex-wrap gap-2">
                      {profile.permissions.map((permission) => (
                        <Badge key={permission} variant="secondary" className="text-xs">
                          {permission}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

function DepartmentForm({
  department,
  onSave,
  isEditing,
}: {
  department: Department | null
  onSave: (dept: Department) => void
  isEditing: boolean
}) {
  const [formData, setFormData] = useState<Department>(
    department || {
      id: "",
      name: "",
      description: "",
      email: "",
      phone: "",
      manager: "",
      location: "",
      active: true,
      employeeCount: 0,
      createdAt: "",
    },
  )

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave(formData)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="name">Nome do Departamento</Label>
          <Input
            id="name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
        </div>
        <div>
          <Label htmlFor="manager">Gerente Responsável</Label>
          <Input
            id="manager"
            value={formData.manager}
            onChange={(e) => setFormData({ ...formData, manager: e.target.value })}
            required
          />
        </div>
      </div>

      <div>
        <Label htmlFor="description">Descrição</Label>
        <Textarea
          id="description"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          rows={3}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="email">Email do Departamento</Label>
          <Input
            id="email"
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
          />
        </div>
        <div>
          <Label htmlFor="phone">Telefone</Label>
          <Input
            id="phone"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          />
        </div>
      </div>

      <div>
        <Label htmlFor="location">Localização</Label>
        <Input
          id="location"
          value={formData.location}
          onChange={(e) => setFormData({ ...formData, location: e.target.value })}
          placeholder="Ex: Sala 201 - 2º Andar"
        />
      </div>

      <div className="flex items-center space-x-2">
        <Switch
          id="active"
          checked={formData.active}
          onCheckedChange={(checked) => setFormData({ ...formData, active: checked })}
        />
        <Label htmlFor="active">Departamento Ativo</Label>
      </div>

      <DialogFooter>
        <Button type="submit">{isEditing ? "Atualizar" : "Criar"} Departamento</Button>
      </DialogFooter>
    </form>
  )
}

function ProfileForm({
  profile,
  departments,
  onSave,
  isEditing,
}: {
  profile: UserProfile | null
  departments: Department[]
  onSave: (profile: UserProfile) => void
  isEditing: boolean
}) {
  const [formData, setFormData] = useState<UserProfile>(
    profile || {
      id: "",
      name: "",
      email: "",
      role: "",
      department: "",
      permissions: [],
      active: true,
      lastLogin: "",
    },
  )

  const availablePermissions = [
    "chamados",
    "ponto",
    "holerite",
    "treinamentos",
    "gestao_equipe",
    "relatorios",
    "aprovacoes",
    "financeiro",
    "crm",
    "projetos",
  ]

  const handlePermissionChange = (permission: string, checked: boolean) => {
    if (checked) {
      setFormData({ ...formData, permissions: [...formData.permissions, permission] })
    } else {
      setFormData({ ...formData, permissions: formData.permissions.filter((p) => p !== permission) })
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave(formData)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="name">Nome Completo</Label>
          <Input
            id="name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
        </div>
        <div>
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="role">Cargo/Função</Label>
          <Select value={formData.role} onValueChange={(value) => setFormData({ ...formData, role: value })}>
            <SelectTrigger>
              <SelectValue placeholder="Selecione o cargo" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Administrador">Administrador</SelectItem>
              <SelectItem value="Gerente">Gerente</SelectItem>
              <SelectItem value="Supervisor">Supervisor</SelectItem>
              <SelectItem value="Funcionário">Funcionário</SelectItem>
              <SelectItem value="Terceirizado">Terceirizado</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="department">Departamento</Label>
          <Select
            value={formData.department}
            onValueChange={(value) => setFormData({ ...formData, department: value })}
          >
            <SelectTrigger>
              <SelectValue placeholder="Selecione o departamento" />
            </SelectTrigger>
            <SelectContent>
              {departments.map((dept) => (
                <SelectItem key={dept.id} value={dept.name}>
                  {dept.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div>
        <Label>Permissões do Sistema</Label>
        <div className="grid grid-cols-2 gap-2 mt-2">
          {availablePermissions.map((permission) => (
            <div key={permission} className="flex items-center space-x-2">
              <Switch
                id={permission}
                checked={formData.permissions.includes(permission)}
                onCheckedChange={(checked) => handlePermissionChange(permission, checked)}
              />
              <Label htmlFor={permission} className="text-sm">
                {permission}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center space-x-2">
        <Switch
          id="active"
          checked={formData.active}
          onCheckedChange={(checked) => setFormData({ ...formData, active: checked })}
        />
        <Label htmlFor="active">Usuário Ativo</Label>
      </div>

      <DialogFooter>
        <Button type="submit">{isEditing ? "Atualizar" : "Criar"} Perfil</Button>
      </DialogFooter>
    </form>
  )
}
