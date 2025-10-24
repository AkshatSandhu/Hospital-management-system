"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, Search, Edit2, Trash2 } from "lucide-react"
import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface Doctor {
  id: string
  name: string
  specialization: string
  phone: string
  email: string
  availability: "Available" | "Busy" | "Off-duty"
  experience: number
  licenseNumber?: string
  department?: string
  schedule?: string
}

const mockDoctors: Doctor[] = [
  {
    id: "1",
    name: "Dr. Robert Brown",
    specialization: "Cardiology",
    phone: "555-0201",
    email: "robert@hospital.com",
    availability: "Available",
    experience: 15,
    licenseNumber: "MD-001234",
    department: "Cardiology",
    schedule: "Mon-Fri 9AM-5PM",
  },
  {
    id: "2",
    name: "Dr. Emily Davis",
    specialization: "Neurology",
    phone: "555-0202",
    email: "emily@hospital.com",
    availability: "Busy",
    experience: 12,
    licenseNumber: "MD-001235",
    department: "Neurology",
    schedule: "Mon-Thu 10AM-6PM",
  },
  {
    id: "3",
    name: "Dr. James Wilson",
    specialization: "Orthopedics",
    phone: "555-0203",
    email: "james@hospital.com",
    availability: "Available",
    experience: 18,
    licenseNumber: "MD-001236",
    department: "Orthopedics",
    schedule: "Tue-Sat 8AM-4PM",
  },
  {
    id: "4",
    name: "Dr. Lisa Anderson",
    specialization: "Pediatrics",
    phone: "555-0204",
    email: "lisa@hospital.com",
    availability: "Off-duty",
    experience: 10,
    licenseNumber: "MD-001237",
    department: "Pediatrics",
    schedule: "Wed-Sun 11AM-7PM",
  },
]

const specializations = [
  "Cardiology",
  "Neurology",
  "Orthopedics",
  "Pediatrics",
  "General Practice",
  "Surgery",
  "Dermatology",
  "Psychiatry",
]

export function DoctorManagement() {
  const [doctors, setDoctors] = useState<Doctor[]>(mockDoctors)
  const [searchTerm, setSearchTerm] = useState("")
  const [availabilityFilter, setAvailabilityFilter] = useState<string>("all")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingDoctor, setEditingDoctor] = useState<Doctor | null>(null)
  const [formData, setFormData] = useState<Partial<Doctor>>({})

  const filteredDoctors = doctors.filter((d) => {
    const matchesSearch =
      d.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      d.specialization.toLowerCase().includes(searchTerm.toLowerCase()) ||
      d.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesAvailability = availabilityFilter === "all" || d.availability === availabilityFilter
    return matchesSearch && matchesAvailability
  })

  const getAvailabilityColor = (availability: string) => {
    switch (availability) {
      case "Available":
        return "bg-green-100 text-green-800"
      case "Busy":
        return "bg-yellow-100 text-yellow-800"
      case "Off-duty":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const handleAddDoctor = () => {
    setEditingDoctor(null)
    setFormData({})
    setIsDialogOpen(true)
  }

  const handleEditDoctor = (doctor: Doctor) => {
    setEditingDoctor(doctor)
    setFormData(doctor)
    setIsDialogOpen(true)
  }

  const handleSaveDoctor = () => {
    if (editingDoctor) {
      setDoctors(doctors.map((d) => (d.id === editingDoctor.id ? { ...editingDoctor, ...formData } : d)))
    } else {
      const newDoctor: Doctor = {
        id: Date.now().toString(),
        name: formData.name || "",
        specialization: formData.specialization || "General Practice",
        phone: formData.phone || "",
        email: formData.email || "",
        availability: (formData.availability as "Available" | "Busy" | "Off-duty") || "Available",
        experience: formData.experience || 0,
        licenseNumber: formData.licenseNumber || "",
        department: formData.department || "",
        schedule: formData.schedule || "",
      }
      setDoctors([...doctors, newDoctor])
    }
    setIsDialogOpen(false)
  }

  const handleDeleteDoctor = (id: string) => {
    setDoctors(doctors.filter((d) => d.id !== id))
  }

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground">Doctor & Staff Management</h2>
        <Button
          className="bg-primary text-primary-foreground hover:bg-primary/90 flex items-center gap-2"
          onClick={handleAddDoctor}
        >
          <Plus className="w-4 h-4" />
          Add Doctor
        </Button>
      </div>

      <Card className="p-6 bg-card border border-border">
        <div className="mb-6 flex items-center gap-4">
          <div className="flex-1 flex items-center gap-2 bg-input rounded-lg px-4 py-2">
            <Search className="w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search doctors by name, specialization, or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1 bg-transparent outline-none text-foreground placeholder-muted-foreground"
            />
          </div>
          <Select value={availabilityFilter} onValueChange={setAvailabilityFilter}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Filter by availability" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="Available">Available</SelectItem>
              <SelectItem value="Busy">Busy</SelectItem>
              <SelectItem value="Off-duty">Off-duty</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 font-semibold text-foreground">Name</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Specialization</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Experience</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Phone</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Email</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Availability</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredDoctors.map((doctor) => (
                <tr key={doctor.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                  <td className="py-3 px-4 text-foreground">{doctor.name}</td>
                  <td className="py-3 px-4 text-foreground">{doctor.specialization}</td>
                  <td className="py-3 px-4 text-foreground">{doctor.experience} years</td>
                  <td className="py-3 px-4 text-foreground">{doctor.phone}</td>
                  <td className="py-3 px-4 text-foreground">{doctor.email}</td>
                  <td className="py-3 px-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${getAvailabilityColor(doctor.availability)}`}
                    >
                      {doctor.availability}
                    </span>
                  </td>
                  <td className="py-3 px-4 flex gap-2">
                    <button
                      className="p-2 hover:bg-muted rounded-lg transition-colors"
                      onClick={() => handleEditDoctor(doctor)}
                    >
                      <Edit2 className="w-4 h-4 text-primary" />
                    </button>
                    <button
                      className="p-2 hover:bg-muted rounded-lg transition-colors"
                      onClick={() => handleDeleteDoctor(doctor.id)}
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
            <DialogTitle>{editingDoctor ? "Edit Doctor" : "Add New Doctor"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                value={formData.name || ""}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter doctor name"
              />
            </div>
            <div>
              <Label htmlFor="specialization">Specialization</Label>
              <Select
                value={formData.specialization || "General Practice"}
                onValueChange={(value) => setFormData({ ...formData, specialization: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {specializations.map((spec) => (
                    <SelectItem key={spec} value={spec}>
                      {spec}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="experience">Experience (years)</Label>
                <Input
                  id="experience"
                  type="number"
                  value={formData.experience || ""}
                  onChange={(e) => setFormData({ ...formData, experience: Number.parseInt(e.target.value) })}
                  placeholder="Years"
                />
              </div>
              <div>
                <Label htmlFor="availability">Availability</Label>
                <Select
                  value={formData.availability || "Available"}
                  onValueChange={(value) => setFormData({ ...formData, availability: value as any })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Available">Available</SelectItem>
                    <SelectItem value="Busy">Busy</SelectItem>
                    <SelectItem value="Off-duty">Off-duty</SelectItem>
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
              <Label htmlFor="license">License Number</Label>
              <Input
                id="license"
                value={formData.licenseNumber || ""}
                onChange={(e) => setFormData({ ...formData, licenseNumber: e.target.value })}
                placeholder="Enter license number"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSaveDoctor} className="bg-primary text-primary-foreground hover:bg-primary/90">
              {editingDoctor ? "Update" : "Add"} Doctor
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
