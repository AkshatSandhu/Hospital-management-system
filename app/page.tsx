"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Sidebar } from "@/components/sidebar"
import { Dashboard } from "@/components/dashboard"
import { PatientManagement } from "@/components/patient-management"
import { DoctorManagement } from "@/components/doctor-management"
import { AppointmentScheduling } from "@/components/appointment-scheduling"
import { MedicalRecords } from "@/components/medical-records"
import { BillingSystem } from "@/components/billing-system"

export default function Home() {
  const [activeTab, setActiveTab] = useState("dashboard")

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <Dashboard />
      case "patients":
        return <PatientManagement />
      case "doctors":
        return <DoctorManagement />
      case "appointments":
        return <AppointmentScheduling />
      case "records":
        return <MedicalRecords />
      case "billing":
        return <BillingSystem />
      default:
        return <Dashboard />
    }
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-auto">{renderContent()}</main>
      </div>
    </div>
  )
}
