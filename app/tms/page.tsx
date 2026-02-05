"use client"

import { ModulePage } from "@/components/module-page"
import { Truck } from "lucide-react"

export default function TmsPage() {
  return <ModulePage title="TMS - Transport Management" description="Sistema de gestao de transportes" icon={Truck} permission="tms" status="development" />
}
