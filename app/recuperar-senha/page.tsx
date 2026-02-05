"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { ArrowLeft, Mail, CheckCircle, AlertCircle, Key, Eye, EyeOff } from "lucide-react"
import Link from "next/link"

export default function RecuperarSenhaPage() {
  const [step, setStep] = useState<"email" | "token" | "newPassword" | "success">("email")
  const [email, setEmail] = useState("")
  const [token, setToken] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [generatedToken, setGeneratedToken] = useState("")
  const router = useRouter()

  const handleSendToken = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    try {
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Verificar se email existe no sistema
      const validEmails = [
        "admin@talentinova.com",
        "gerente@talentinova.com",
        "supervisor@talentinova.com",
        "funcionario@talentinova.com",
        "rh@talentinova.com",
        "financeiro@talentinova.com",
        "prestador@talentinova.com",
      ]

      if (!validEmails.includes(email)) {
        throw new Error("Email nao encontrado no sistema")
      }

      // In production, generate a cryptographically secure random token
      // and send via email. For demo, we generate a 6-digit code.
      const generatedToken = String(Math.floor(100000 + Math.random() * 900000))
      setGeneratedToken(generatedToken)
      setSuccess(`Token de recuperacao enviado! (Demo: ${generatedToken})`)
      setStep("token")
    } catch (error) {
      setError("Email não encontrado no sistema")
    } finally {
      setIsLoading(false)
    }
  }

  const handleVerifyToken = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500))

      if (token !== generatedToken) {
        throw new Error("Token invalido")
      }

      setStep("newPassword")
    } catch (error) {
      setError("Token inválido ou expirado")
    } finally {
      setIsLoading(false)
    }
  }

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    try {
      if (newPassword !== confirmPassword) {
        throw new Error("Senhas não coincidem")
      }

      if (newPassword.length < 8) {
        throw new Error("Senha deve ter pelo menos 8 caracteres")
      }

      await new Promise((resolve) => setTimeout(resolve, 2000))

      setStep("success")
    } catch (error: any) {
      setError(error.message)
    } finally {
      setIsLoading(false)
    }
  }

  const getPasswordStrength = (password: string) => {
    let strength = 0
    if (password.length >= 8) strength += 25
    if (/[A-Z]/.test(password)) strength += 25
    if (/[0-9]/.test(password)) strength += 25
    if (/[^A-Za-z0-9]/.test(password)) strength += 25
    return strength
  }

  const passwordStrength = getPasswordStrength(newPassword)

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-primary rounded-lg flex items-center justify-center mx-auto mb-4">
            <Key className="h-8 w-8 text-primary-foreground" />
          </div>
          <h1 className="text-2xl font-bold">Recuperar Senha</h1>
          <p className="text-muted-foreground">Redefina sua senha de acesso ao sistema</p>
        </div>

        {/* Step 1: Email */}
        {step === "email" && (
          <Card>
            <CardHeader>
              <CardTitle>Digite seu email</CardTitle>
              <CardDescription>Enviaremos um código de verificação para seu email cadastrado</CardDescription>
            </CardHeader>
            <CardContent>
              {error && (
                <Alert variant="destructive" className="mb-4">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <form onSubmit={handleSendToken} className="space-y-4">
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="seu@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    disabled={isLoading}
                  />
                </div>

                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Enviando...
                    </div>
                  ) : (
                    <>
                      <Mail className="w-4 h-4 mr-2" />
                      Enviar Código
                    </>
                  )}
                </Button>
              </form>

              <div className="mt-4 text-center">
                <Link
                  href="/login"
                  className="text-sm text-primary hover:underline flex items-center justify-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Voltar ao Login
                </Link>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 2: Token Verification */}
        {step === "token" && (
          <Card>
            <CardHeader>
              <CardTitle>Verificar Código</CardTitle>
              <CardDescription>Digite o código de 6 dígitos enviado para {email}</CardDescription>
            </CardHeader>
            <CardContent>
              {success && (
                <Alert className="mb-4 border-green-200 bg-green-50">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <AlertDescription className="text-green-800">{success}</AlertDescription>
                </Alert>
              )}

              {error && (
                <Alert variant="destructive" className="mb-4">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <form onSubmit={handleVerifyToken} className="space-y-4">
                <div>
                  <Label htmlFor="token">Código de Verificação</Label>
                  <Input
                    id="token"
                    type="text"
                    placeholder="123456"
                    value={token}
                    onChange={(e) => setToken(e.target.value)}
                    maxLength={6}
                    required
                    disabled={isLoading}
                    className="text-center text-lg tracking-widest"
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Para demonstração, use o código: <strong>123456</strong>
                  </p>
                </div>

                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Verificando...
                    </div>
                  ) : (
                    "Verificar Código"
                  )}
                </Button>
              </form>

              <div className="mt-4 text-center">
                <button type="button" onClick={() => setStep("email")} className="text-sm text-primary hover:underline">
                  Não recebeu o código? Tentar novamente
                </button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 3: New Password */}
        {step === "newPassword" && (
          <Card>
            <CardHeader>
              <CardTitle>Nova Senha</CardTitle>
              <CardDescription>Crie uma senha forte para proteger sua conta</CardDescription>
            </CardHeader>
            <CardContent>
              {error && (
                <Alert variant="destructive" className="mb-4">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <form onSubmit={handleResetPassword} className="space-y-4">
                <div>
                  <Label htmlFor="newPassword">Nova Senha</Label>
                  <div className="relative">
                    <Input
                      id="newPassword"
                      type={showPassword ? "text" : "password"}
                      placeholder="Digite sua nova senha"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      required
                      disabled={isLoading}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </Button>
                  </div>

                  {/* Password Strength Indicator */}
                  {newPassword && (
                    <div className="mt-2">
                      <div className="flex justify-between text-xs mb-1">
                        <span>Força da senha</span>
                        <span>{passwordStrength}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full transition-all ${
                            passwordStrength < 50
                              ? "bg-red-500"
                              : passwordStrength < 75
                                ? "bg-yellow-500"
                                : "bg-green-500"
                          }`}
                          style={{ width: `${passwordStrength}%` }}
                        />
                      </div>
                      <div className="text-xs text-muted-foreground mt-1">
                        Use pelo menos 8 caracteres com letras maiúsculas, números e símbolos
                      </div>
                    </div>
                  )}
                </div>

                <div>
                  <Label htmlFor="confirmPassword">Confirmar Senha</Label>
                  <div className="relative">
                    <Input
                      id="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="Confirme sua nova senha"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required
                      disabled={isLoading}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    >
                      {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </Button>
                  </div>
                </div>

                <Button type="submit" className="w-full" disabled={isLoading || passwordStrength < 50}>
                  {isLoading ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Alterando...
                    </div>
                  ) : (
                    "Alterar Senha"
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Step 4: Success */}
        {step === "success" && (
          <Card>
            <CardContent className="text-center py-8">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Senha Alterada com Sucesso!</h3>
              <p className="text-muted-foreground mb-6">
                Sua senha foi redefinida. Agora você pode fazer login com sua nova senha.
              </p>
              <Button onClick={() => router.push("/login")} className="w-full">
                Fazer Login
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
