"use client"

import { ModulePage } from "@/components/module-page"
import { Truck } from "lucide-react"

export default function WmsPage() {
  return <ModulePage title="WMS - Warehouse Management" description="Sistema de gestao de armazens e estoques" icon={Truck} permission="wms" status="development" />
}
