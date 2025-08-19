"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Download, Eye, Send } from "lucide-react"

interface InvoiceData {
  id: string
  client: {
    name: string
    email: string
    address: string
    document: string
  }
  service: {
    name: string
    description: string
    quantity: number
    unitPrice: number
  }
  issueDate: string
  dueDate: string
  status: "draft" | "sent" | "paid" | "overdue"
}

interface InvoiceGeneratorProps {
  invoice: InvoiceData
  onSend?: (invoiceId: string) => void
  onDownload?: (invoiceId: string) => void
}

export function InvoiceGenerator({ invoice, onSend, onDownload }: InvoiceGeneratorProps) {
  const subtotal = invoice.service.quantity * invoice.service.unitPrice
  const tax = subtotal * 0.1 // 10% tax example
  const total = subtotal + tax

  const getStatusColor = (status: string) => {
    switch (status) {
      case "paid":
        return "bg-green-100 text-green-800"
      case "sent":
        return "bg-blue-100 text-blue-800"
      case "overdue":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case "paid":
        return "Pago"
      case "sent":
        return "Enviado"
      case "overdue":
        return "Vencido"
      default:
        return "Rascunho"
    }
  }

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Fatura {invoice.id}</CardTitle>
          <Badge className={getStatusColor(invoice.status)}>{getStatusText(invoice.status)}</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Company Info */}
        <div className="grid grid-cols-2 gap-6">
          <div>
            <h3 className="font-medium mb-2">De:</h3>
            <div className="text-sm space-y-1">
              <p className="font-medium">Empresa de Serviços Ltda</p>
              <p>Av. Paulista, 1000 - São Paulo, SP</p>
              <p>CNPJ: 12.345.678/0001-90</p>
              <p>contato@empresa.com</p>
            </div>
          </div>
          <div>
            <h3 className="font-medium mb-2">Para:</h3>
            <div className="text-sm space-y-1">
              <p className="font-medium">{invoice.client.name}</p>
              <p>{invoice.client.address}</p>
              <p>{invoice.client.document}</p>
              <p>{invoice.client.email}</p>
            </div>
          </div>
        </div>

        <Separator />

        {/* Invoice Details */}
        <div className="grid grid-cols-2 gap-6 text-sm">
          <div>
            <p className="text-muted-foreground">Data de Emissão</p>
            <p className="font-medium">{new Date(invoice.issueDate).toLocaleDateString("pt-BR")}</p>
          </div>
          <div>
            <p className="text-muted-foreground">Data de Vencimento</p>
            <p className="font-medium">{new Date(invoice.dueDate).toLocaleDateString("pt-BR")}</p>
          </div>
        </div>

        <Separator />

        {/* Service Details */}
        <div>
          <h3 className="font-medium mb-4">Serviços</h3>
          <div className="border rounded-lg overflow-hidden">
            <div className="bg-muted p-3 grid grid-cols-4 gap-4 text-sm font-medium">
              <span>Descrição</span>
              <span className="text-center">Qtd</span>
              <span className="text-center">Valor Unit.</span>
              <span className="text-right">Total</span>
            </div>
            <div className="p-3 grid grid-cols-4 gap-4 text-sm">
              <div>
                <p className="font-medium">{invoice.service.name}</p>
                <p className="text-muted-foreground text-xs">{invoice.service.description}</p>
              </div>
              <span className="text-center">{invoice.service.quantity}</span>
              <span className="text-center">R$ {invoice.service.unitPrice.toFixed(2)}</span>
              <span className="text-right font-medium">R$ {subtotal.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Totals */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Subtotal</span>
            <span>R$ {subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span>Impostos (10%)</span>
            <span>R$ {tax.toFixed(2)}</span>
          </div>
          <Separator />
          <div className="flex justify-between font-medium text-lg">
            <span>Total</span>
            <span>R$ {total.toFixed(2)}</span>
          </div>
        </div>

        <Separator />

        {/* Payment Instructions */}
        <div className="text-sm">
          <h4 className="font-medium mb-2">Instruções de Pagamento</h4>
          <p className="text-muted-foreground">
            O pagamento pode ser realizado via PIX, cartão de crédito ou transferência bancária. Após o pagamento, você
            receberá uma confirmação por email.
          </p>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => onDownload?.(invoice.id)}>
            <Download className="h-4 w-4 mr-2" />
            Download PDF
          </Button>
          <Button variant="outline" onClick={() => onSend?.(invoice.id)}>
            <Send className="h-4 w-4 mr-2" />
            Enviar por Email
          </Button>
          <Button>
            <Eye className="h-4 w-4 mr-2" />
            Visualizar
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
