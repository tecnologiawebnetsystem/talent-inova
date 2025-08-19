"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { CreditCard, QrCode, Building, Shield, Lock } from "lucide-react"

interface PaymentFormProps {
  amount: number
  service: string
  onPaymentComplete?: (paymentData: any) => void
}

export function PaymentForm({ amount, service, onPaymentComplete }: PaymentFormProps) {
  const [selectedMethod, setSelectedMethod] = useState("credit_card")
  const [isProcessing, setIsProcessing] = useState(false)

  const paymentMethods = [
    {
      id: "credit_card",
      name: "Cartão de Crédito",
      icon: CreditCard,
      fee: amount * 0.0299,
      total: amount + amount * 0.0299,
    },
    {
      id: "pix",
      name: "PIX",
      icon: QrCode,
      fee: 0,
      total: amount,
    },
    {
      id: "bank_transfer",
      name: "Transferência Bancária",
      icon: Building,
      fee: 5,
      total: amount + 5,
    },
  ]

  const selectedPaymentMethod = paymentMethods.find((method) => method.id === selectedMethod)

  const handlePayment = async () => {
    setIsProcessing(true)

    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false)
      onPaymentComplete?.({
        method: selectedMethod,
        amount: selectedPaymentMethod?.total,
        service,
        status: "completed",
      })
    }, 3000)
  }

  return (
    <Card className="max-w-md mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Lock className="h-5 w-5" />
          Pagamento Seguro
        </CardTitle>
        <div className="text-sm text-muted-foreground">
          <p>{service}</p>
          <p className="font-medium text-lg text-foreground">R$ {amount.toFixed(2)}</p>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Payment Method Selection */}
        <div>
          <Label className="text-sm font-medium mb-3 block">Método de Pagamento</Label>
          <div className="space-y-2">
            {paymentMethods.map((method) => {
              const IconComponent = method.icon
              return (
                <div
                  key={method.id}
                  className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                    selectedMethod === method.id ? "border-blue-500 bg-blue-50" : "hover:bg-muted/50"
                  }`}
                  onClick={() => setSelectedMethod(method.id)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <IconComponent className="h-4 w-4" />
                      <span className="font-medium">{method.name}</span>
                    </div>
                    <div className="text-right text-sm">
                      <p className="font-medium">R$ {method.total.toFixed(2)}</p>
                      {method.fee > 0 && <p className="text-muted-foreground">Taxa: R$ {method.fee.toFixed(2)}</p>}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <Separator />

        {/* Payment Details Form */}
        {selectedMethod === "credit_card" && (
          <div className="space-y-4">
            <div>
              <Label htmlFor="card-number">Número do Cartão</Label>
              <Input id="card-number" placeholder="1234 5678 9012 3456" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="expiry">Validade</Label>
                <Input id="expiry" placeholder="MM/AA" />
              </div>
              <div>
                <Label htmlFor="cvv">CVV</Label>
                <Input id="cvv" placeholder="123" />
              </div>
            </div>
            <div>
              <Label htmlFor="cardholder">Nome no Cartão</Label>
              <Input id="cardholder" placeholder="Nome completo" />
            </div>
          </div>
        )}

        {selectedMethod === "pix" && (
          <div className="text-center space-y-4">
            <div className="w-48 h-48 bg-muted rounded-lg mx-auto flex items-center justify-center">
              <QrCode className="h-24 w-24 text-muted-foreground" />
            </div>
            <div>
              <p className="font-medium">Escaneie o QR Code</p>
              <p className="text-sm text-muted-foreground">Use o app do seu banco para pagar via PIX</p>
            </div>
            <div className="p-3 bg-muted rounded-lg">
              <p className="text-xs text-muted-foreground">Chave PIX (Copia e Cola)</p>
              <p className="font-mono text-sm break-all">
                00020126580014br.gov.bcb.pix013636c4b8b4-4c4c-4c4c-4c4c-4c4c4c4c4c4c5204000053039865802BR5925NOME DO
                RECEBEDOR6009SAO PAULO62070503***6304ABCD
              </p>
            </div>
          </div>
        )}

        {selectedMethod === "bank_transfer" && (
          <div className="space-y-4">
            <div className="p-4 bg-muted rounded-lg">
              <h4 className="font-medium mb-2">Dados Bancários</h4>
              <div className="space-y-1 text-sm">
                <p>
                  <strong>Banco:</strong> Banco do Brasil
                </p>
                <p>
                  <strong>Agência:</strong> 1234-5
                </p>
                <p>
                  <strong>Conta:</strong> 12345-6
                </p>
                <p>
                  <strong>CNPJ:</strong> 12.345.678/0001-90
                </p>
                <p>
                  <strong>Favorecido:</strong> Empresa de Serviços Ltda
                </p>
              </div>
            </div>
            <div className="text-sm text-muted-foreground">
              <p>Após realizar a transferência, envie o comprovante para confirmação do pagamento.</p>
            </div>
          </div>
        )}

        <Separator />

        {/* Payment Summary */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Subtotal</span>
            <span>R$ {amount.toFixed(2)}</span>
          </div>
          {selectedPaymentMethod && selectedPaymentMethod.fee > 0 && (
            <div className="flex justify-between text-sm">
              <span>Taxa de processamento</span>
              <span>R$ {selectedPaymentMethod.fee.toFixed(2)}</span>
            </div>
          )}
          <Separator />
          <div className="flex justify-between font-medium">
            <span>Total</span>
            <span>R$ {selectedPaymentMethod?.total.toFixed(2)}</span>
          </div>
        </div>

        {/* Security Badge */}
        <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
          <Shield className="h-4 w-4" />
          <span>Pagamento protegido por criptografia SSL</span>
        </div>

        {/* Payment Button */}
        <Button className="w-full" onClick={handlePayment} disabled={isProcessing}>
          {isProcessing ? "Processando..." : `Pagar R$ ${selectedPaymentMethod?.total.toFixed(2)}`}
        </Button>
      </CardContent>
    </Card>
  )
}
