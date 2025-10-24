"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, Search, Clock, User, Stethoscope, Edit2, Trash2, Calendar } from "lucide-react"
import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface Appointment {
  id: string
  patientName: string
  patientId: string
  doctorName: string
  doctorId: string
  date: string
  time: string
  status: "Scheduled" | "Completed" | "Cancelled"
  reason?: string
  notes?: string
}

const mockAppointments: Appointment[] = [
  {
    id: "1",
    patientName: "John Doe",
    patientId: "1",
    doctorName: "Dr. Robert Brown",
    doctorId: "1",
    date: "2024-10-25",
    time: "09:00 AM",
    status: "Scheduled",
    reason: "Routine Checkup",
    notes: "Follow-up on blood pressure",
  },
  {
    id: "2",
    patientName: "Jane Smith",
    patientId: "2",
    doctorName: "Dr. Emily Davis",
    doctorId: "2",
    date: "2024-10-25",
    time: "10:30 AM",
    status: "Scheduled",
    reason: "Consultation",
    notes: "Neurological assessment",
  },
  {
    id: "3",
    patientName: "Mike Johnson",
    patientId: "3",
    doctorName: "Dr. James Wilson",
    doctorId: "3",
    date: "2024-10-24",
    time: "02:00 PM",
    status: "Completed",
    reason: "Surgery Follow-up",
    notes: "Post-operative check",
  },
  {
    id: "4",
    patientName: "Sarah Williams",
    patientId: "4",
    doctorName: "Dr. Lisa Anderson",
    doctorId: "4",
    date: "2024-10-23",
    time: "11:00 AM",
    status: "Cancelled",
    reason: "Pediatric Exam",
    notes: "Rescheduled to next week",
  },
]

const doctors = [
  { id: "1", name: "Dr. Robert Brown" },
  { id: "2", name: "Dr. Emily Davis" },
  { id: "3", name: "Dr. James Wilson" },
  { id: "4", name: "Dr. Lisa Anderson" },
]

const patients = [
  { id: "1", name: "John Doe" },
  { id: "2", name: "Jane Smith" },
  { id: "3", name: "Mike Johnson" },
  { id: "4", name: "Sarah Williams" },
]

const timeSlots = [
  "08:00 AM",
  "09:00 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "01:00 PM",
  "02:00 PM",
  "03:00 PM",
  "04:00 PM",
  "05:00 PM",
]

export function AppointmentScheduling() {
  const [appointments, setAppointments] = useState<Appointment[]>(mockAppointments)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingAppointment, setEditingAppointment] = useState<Appointment | null>(null)
  const [formData, setFormData] = useState<Partial<Appointment>>({})

  const filteredAppointments = appointments.filter((a) => {
    const matchesSearch =
      a.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.doctorName.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || a.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Scheduled":
        return "bg-blue-100 text-blue-800"
      case "Completed":
        return "bg-green-100 text-green-800"
      case "Cancelled":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const handleAddAppointment = () => {
    setEditingAppointment(null)
    setFormData({})
    setIsDialogOpen(true)
  }

  const handleEditAppointment = (appointment: Appointment) => {
    setEditingAppointment(appointment)
    setFormData(appointment)
    setIsDialogOpen(true)
  }

  const handleSaveAppointment = () => {
    if (editingAppointment) {
      setAppointments(
        appointments.map((a) => (a.id === editingAppointment.id ? { ...editingAppointment, ...formData } : a)),
      )
    } else {
      const selectedPatient = patients.find((p) => p.id === formData.patientId)
      const selectedDoctor = doctors.find((d) => d.id === formData.doctorId)
      const newAppointment: Appointment = {
        id: Date.now().toString(),
        patientName: selectedPatient?.name || "",
        patientId: formData.patientId || "",
        doctorName: selectedDoctor?.name || "",
        doctorId: formData.doctorId || "",
        date: formData.date || "",
        time: formData.time || "",
        status: (formData.status as "Scheduled" | "Completed" | "Cancelled") || "Scheduled",
        reason: formData.reason || "",
        notes: formData.notes || "",
      }
      setAppointments([...appointments, newAppointment])
    }
    setIsDialogOpen(false)
  }

  const handleDeleteAppointment = (id: string) => {
    setAppointments(appointments.filter((a) => a.id !== id))
  }

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground">Appointment Scheduling</h2>
        <Button
          className="bg-primary text-primary-foreground hover:bg-primary/90 flex items-center gap-2"
          onClick={handleAddAppointment}
        >
          <Plus className="w-4 h-4" />
          Schedule Appointment
        </Button>
      </div>

      <Card className="p-6 bg-card border border-border">
        <div className="mb-6 flex items-center gap-4">
          <div className="flex-1 flex items-center gap-2 bg-input rounded-lg px-4 py-2">
            <Search className="w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search appointments by patient or doctor..."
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
              <SelectItem value="Scheduled">Scheduled</SelectItem>
              <SelectItem value="Completed">Completed</SelectItem>
              <SelectItem value="Cancelled">Cancelled</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredAppointments.map((appointment) => (
            <Card
              key={appointment.id}
              className="p-4 bg-background border border-border hover:shadow-lg transition-shadow"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(appointment.status)}`}>
                    {appointment.status}
                  </span>
                  <div className="flex gap-1">
                    <button
                      className="p-1 hover:bg-muted rounded transition-colors"
                      onClick={() => handleEditAppointment(appointment)}
                    >
                      <Edit2 className="w-4 h-4 text-primary" />
                    </button>
                    <button
                      className="p-1 hover:bg-muted rounded transition-colors"
                      onClick={() => handleDeleteAppointment(appointment.id)}
                    >
                      <Trash2 className="w-4 h-4 text-destructive" />
                    </button>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-foreground">
                    <User className="w-4 h-4 text-primary" />
                    <span className="font-medium text-sm">{appointment.patientName}</span>
                  </div>
                  <div className="flex items-center gap-2 text-foreground">
                    <Stethoscope className="w-4 h-4 text-accent" />
                    <span className="text-sm">{appointment.doctorName}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    <span className="text-sm">{appointment.date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    <span className="text-sm">{appointment.time}</span>
                  </div>
                  {appointment.reason && (
                    <div className="text-xs text-muted-foreground pt-2 border-t border-border">
                      <p className="font-medium">Reason: {appointment.reason}</p>
                    </div>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Card>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{editingAppointment ? "Edit Appointment" : "Schedule New Appointment"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="patient">Patient</Label>
              <Select
                value={formData.patientId || ""}
                onValueChange={(value) => {
                  const patient = patients.find((p) => p.id === value)
                  setFormData({ ...formData, patientId: value, patientName: patient?.name })
                }}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select patient" />
                </SelectTrigger>
                <SelectContent>
                  {patients.map((patient) => (
                    <SelectItem key={patient.id} value={patient.id}>
                      {patient.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="doctor">Doctor</Label>
              <Select
                value={formData.doctorId || ""}
                onValueChange={(value) => {
                  const doctor = doctors.find((d) => d.id === value)
                  setFormData({ ...formData, doctorId: value, doctorName: doctor?.name })
                }}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select doctor" />
                </SelectTrigger>
                <SelectContent>
                  {doctors.map((doctor) => (
                    <SelectItem key={doctor.id} value={doctor.id}>
                      {doctor.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="date">Date</Label>
                <Input
                  id="date"
                  type="date"
                  value={formData.date || ""}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="time">Time</Label>
                <Select
                  value={formData.time || ""}
                  onValueChange={(value) => setFormData({ ...formData, time: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select time" />
                  </SelectTrigger>
                  <SelectContent>
                    {timeSlots.map((slot) => (
                      <SelectItem key={slot} value={slot}>
                        {slot}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div>
              <Label htmlFor="reason">Reason for Visit</Label>
              <Input
                id="reason"
                value={formData.reason || ""}
                onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                placeholder="e.g., Routine Checkup"
              />
            </div>
            <div>
              <Label htmlFor="status">Status</Label>
              <Select
                value={formData.status || "Scheduled"}
                onValueChange={(value) => setFormData({ ...formData, status: value as any })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Scheduled">Scheduled</SelectItem>
                  <SelectItem value="Completed">Completed</SelectItem>
                  <SelectItem value="Cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="notes">Notes</Label>
              <Input
                id="notes"
                value={formData.notes || ""}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="Additional notes"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSaveAppointment} className="bg-primary text-primary-foreground hover:bg-primary/90">
              {editingAppointment ? "Update" : "Schedule"} Appointment
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
