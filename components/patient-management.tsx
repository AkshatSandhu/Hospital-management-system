"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, Search, Edit2, Trash2 } from "lucide-react"
import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface Patient {
  id: string
  name: string
  age: number
  gender: string
  phone: string
  email: string
  status: "Active" | "Discharged" | "Admitted"
  dateOfBirth?: string
  address?: string
  medicalHistory?: string
}

const mockPatients: Patient[] = [
  {
    id: "1",
    name: "John Doe",
    age: 45,
    gender: "Male",
    phone: "555-0101",
    email: "john@example.com",
    status: "Active",
    dateOfBirth: "1979-05-15",
    address: "123 Main St, City, State",
    medicalHistory: "Hypertension, Diabetes",
  },
  {
    id: "2",
    name: "Jane Smith",
    age: 38,
    gender: "Female",
    phone: "555-0102",
    email: "jane@example.com",
    status: "Admitted",
    dateOfBirth: "1986-08-22",
    address: "456 Oak Ave, City, State",
    medicalHistory: "Asthma",
  },
  {
    id: "3",
    name: "Mike Johnson",
    age: 52,
    gender: "Male",
    phone: "555-0103",
    email: "mike@example.com",
    status: "Active",
    dateOfBirth: "1972-03-10",
    address: "789 Pine Rd, City, State",
    medicalHistory: "Heart Disease",
  },
  {
    id: "4",
    name: "Sarah Williams",
    age: 29,
    gender: "Female",
    phone: "555-0104",
    email: "sarah@example.com",
    status: "Discharged",
    dateOfBirth: "1995-11-30",
    address: "321 Elm St, City, State",
    medicalHistory: "None",
  },
]

export function PatientManagement() {
  const [patients, setPatients] = useState<Patient[]>(mockPatients)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingPatient, setEditingPatient] = useState<Patient | null>(null)
  const [formData, setFormData] = useState<Partial<Patient>>({})

  const filteredPatients = patients.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.phone.includes(searchTerm)
    const matchesStatus = statusFilter === "all" || p.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        return "bg-green-100 text-green-800"
      case "Admitted":
        return "bg-blue-100 text-blue-800"
      case "Discharged":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const handleAddPatient = () => {
    setEditingPatient(null)
    setFormData({})
    setIsDialogOpen(true)
  }

  const handleEditPatient = (patient: Patient) => {
    setEditingPatient(patient)
    setFormData(patient)
    setIsDialogOpen(true)
  }

  const handleSavePatient = () => {
    if (editingPatient) {
      setPatients(patients.map((p) => (p.id === editingPatient.id ? { ...editingPatient, ...formData } : p)))
    } else {
      const newPatient: Patient = {
        id: Date.now().toString(),
        name: formData.name || "",
        age: formData.age || 0,
        gender: formData.gender || "Male",
        phone: formData.phone || "",
        email: formData.email || "",
        status: (formData.status as "Active" | "Discharged" | "Admitted") || "Active",
        dateOfBirth: formData.dateOfBirth || "",
        address: formData.address || "",
        medicalHistory: formData.medicalHistory || "",
      }
      setPatients([...patients, newPatient])
    }
    setIsDialogOpen(false)
  }

  const handleDeletePatient = (id: string) => {
    setPatients(patients.filter((p) => p.id !== id))
  }

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground">Patient Management</h2>
        <Button
          className="bg-primary text-primary-foreground hover:bg-primary/90 flex items-center gap-2"
          onClick={handleAddPatient}
        >
          <Plus className="w-4 h-4" />
          Add Patient
        </Button>
      </div>

      <Card className="p-6 bg-card border border-border">
        <div className="mb-6 flex items-center gap-4">
          <div className="flex-1 flex items-center gap-2 bg-input rounded-lg px-4 py-2">
            <Search className="w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search patients by name, email, or phone..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1 bg-transparent outline-none text-foreground placeholder-muted-foreground"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="Active">Active</SelectItem>
              <SelectItem value="Admitted">Admitted</SelectItem>
              <SelectItem value="Discharged">Discharged</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 font-semibold text-foreground">Name</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Age</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Gender</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Phone</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Email</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Status</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredPatients.map((patient) => (
                <tr key={patient.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                  <td className="py-3 px-4 text-foreground">{patient.name}</td>
                  <td className="py-3 px-4 text-foreground">{patient.age}</td>
                  <td className="py-3 px-4 text-foreground">{patient.gender}</td>
                  <td className="py-3 px-4 text-foreground">{patient.phone}</td>
                  <td className="py-3 px-4 text-foreground">{patient.email}</td>
                  <td className="py-3 px-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(patient.status)}`}>
                      {patient.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 flex gap-2">
                    <button
                      className="p-2 hover:bg-muted rounded-lg transition-colors"
                      onClick={() => handleEditPatient(patient)}
                    >
                      <Edit2 className="w-4 h-4 text-primary" />
                    </button>
                    <button
                      className="p-2 hover:bg-muted rounded-lg transition-colors"
                      onClick={() => handleDeletePatient(patient.id)}
                    >
                      <Trash2 className="w-4 h-4 text-destructive" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{editingPatient ? "Edit Patient" : "Add New Patient"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                value={formData.name || ""}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter patient name"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="age">Age</Label>
                <Input
                  id="age"
                  type="number"
                  value={formData.age || ""}
                  onChange={(e) => setFormData({ ...formData, age: Number.parseInt(e.target.value) })}
                  placeholder="Age"
                />
              </div>
              <div>
                <Label htmlFor="gender">Gender</Label>
                <Select
                  value={formData.gender || "Male"}
                  onValueChange={(value) => setFormData({ ...formData, gender: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Male">Male</SelectItem>
                    <SelectItem value="Female">Female</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={formData.email || ""}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="Enter email"
              />
            </div>
            <div>
              <Label htmlFor="phone">Phone</Label>
              <Input
                id="phone"
                value={formData.phone || ""}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="Enter phone number"
              />
            </div>
            <div>
              <Label htmlFor="status">Status</Label>
              <Select
                value={formData.status || "Active"}
                onValueChange={(value) => setFormData({ ...formData, status: value as any })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Admitted">Admitted</SelectItem>
                  <SelectItem value="Discharged">Discharged</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSavePatient} className="bg-primary text-primary-foreground hover:bg-primary/90">
              {editingPatient ? "Update" : "Add"} Patient
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
