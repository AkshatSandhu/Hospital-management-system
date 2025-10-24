"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, Search, Download, Eye, Trash2, FileText } from "lucide-react"
import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

interface MedicalRecord {
  id: string
  patientName: string
  patientId: string
  recordType: string
  date: string
  doctor: string
  status: "Active" | "Archived"
  diagnosis?: string
  treatment?: string
  notes?: string
  fileUrl?: string
}

const mockRecords: MedicalRecord[] = [
  {
    id: "1",
    patientName: "John Doe",
    patientId: "1",
    recordType: "Lab Report",
    date: "2024-10-20",
    doctor: "Dr. Robert Brown",
    status: "Active",
    diagnosis: "Hypertension",
    treatment: "Medication prescribed",
    notes: "Blood pressure elevated, monitor closely",
  },
  {
    id: "2",
    patientName: "Jane Smith",
    patientId: "2",
    recordType: "X-Ray",
    date: "2024-10-19",
    doctor: "Dr. Emily Davis",
    status: "Active",
    diagnosis: "Migraine",
    treatment: "Pain management",
    notes: "No abnormalities detected",
  },
  {
    id: "3",
    patientName: "Mike Johnson",
    patientId: "3",
    recordType: "Prescription",
    date: "2024-10-18",
    doctor: "Dr. James Wilson",
    status: "Active",
    diagnosis: "Post-operative recovery",
    treatment: "Physical therapy",
    notes: "Recovery progressing well",
  },
  {
    id: "4",
    patientName: "Sarah Williams",
    patientId: "4",
    recordType: "Discharge Summary",
    date: "2024-10-15",
    doctor: "Dr. Lisa Anderson",
    status: "Archived",
    diagnosis: "Routine checkup",
    treatment: "Preventive care",
    notes: "Patient discharged in good condition",
  },
]

const recordTypes = [
  "Lab Report",
  "X-Ray",
  "CT Scan",
  "MRI",
  "Prescription",
  "Discharge Summary",
  "Consultation Notes",
  "Surgery Report",
]

const patients = [
  { id: "1", name: "John Doe" },
  { id: "2", name: "Jane Smith" },
  { id: "3", name: "Mike Johnson" },
  { id: "4", name: "Sarah Williams" },
]

const doctors = [
  { id: "1", name: "Dr. Robert Brown" },
  { id: "2", name: "Dr. Emily Davis" },
  { id: "3", name: "Dr. James Wilson" },
  { id: "4", name: "Dr. Lisa Anderson" },
]

export function MedicalRecords() {
  const [records, setRecords] = useState<MedicalRecord[]>(mockRecords)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [viewingRecord, setViewingRecord] = useState<MedicalRecord | null>(null)
  const [editingRecord, setEditingRecord] = useState<MedicalRecord | null>(null)
  const [formData, setFormData] = useState<Partial<MedicalRecord>>({})

  const filteredRecords = records.filter((r) => {
    const matchesSearch =
      r.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.recordType.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.doctor.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || r.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        return "bg-green-100 text-green-800"
      case "Archived":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const handleAddRecord = () => {
    setEditingRecord(null)
    setViewingRecord(null)
    setFormData({})
    setIsDialogOpen(true)
  }

  const handleEditRecord = (record: MedicalRecord) => {
    setEditingRecord(record)
    setViewingRecord(null)
    setFormData(record)
    setIsDialogOpen(true)
  }

  const handleViewRecord = (record: MedicalRecord) => {
    setViewingRecord(record)
    setEditingRecord(null)
  }

  const handleSaveRecord = () => {
    if (editingRecord) {
      setRecords(records.map((r) => (r.id === editingRecord.id ? { ...editingRecord, ...formData } : r)))
    } else {
      const selectedPatient = patients.find((p) => p.id === formData.patientId)
      const newRecord: MedicalRecord = {
        id: Date.now().toString(),
        patientName: selectedPatient?.name || "",
        patientId: formData.patientId || "",
        recordType: formData.recordType || "",
        date: formData.date || new Date().toISOString().split("T")[0],
        doctor: formData.doctor || "",
        status: (formData.status as "Active" | "Archived") || "Active",
        diagnosis: formData.diagnosis || "",
        treatment: formData.treatment || "",
        notes: formData.notes || "",
      }
      setRecords([...records, newRecord])
    }
    setIsDialogOpen(false)
  }

  const handleDeleteRecord = (id: string) => {
    setRecords(records.filter((r) => r.id !== id))
  }

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground">Medical Records</h2>
        <Button
          className="bg-primary text-primary-foreground hover:bg-primary/90 flex items-center gap-2"
          onClick={handleAddRecord}
        >
          <Plus className="w-4 h-4" />
          Upload Record
        </Button>
      </div>

      <Card className="p-6 bg-card border border-border">
        <div className="mb-6 flex items-center gap-4">
          <div className="flex-1 flex items-center gap-2 bg-input rounded-lg px-4 py-2">
            <Search className="w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search records by patient, type, or doctor..."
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
              <SelectItem value="Archived">Archived</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 font-semibold text-foreground">Patient Name</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Record Type</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Date</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Doctor</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Status</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredRecords.map((record) => (
                <tr key={record.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                  <td className="py-3 px-4 text-foreground">{record.patientName}</td>
                  <td className="py-3 px-4 text-foreground flex items-center gap-2">
                    <FileText className="w-4 h-4 text-muted-foreground" />
                    {record.recordType}
                  </td>
                  <td className="py-3 px-4 text-foreground">{record.date}</td>
                  <td className="py-3 px-4 text-foreground">{record.doctor}</td>
                  <td className="py-3 px-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(record.status)}`}>
                      {record.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 flex gap-2">
                    <button
                      className="p-2 hover:bg-muted rounded-lg transition-colors"
                      onClick={() => handleViewRecord(record)}
                    >
                      <Eye className="w-4 h-4 text-primary" />
                    </button>
                    <button
                      className="p-2 hover:bg-muted rounded-lg transition-colors"
                      onClick={() => handleEditRecord(record)}
                    >
                      <Download className="w-4 h-4 text-accent" />
                    </button>
                    <button
                      className="p-2 hover:bg-muted rounded-lg transition-colors"
                      onClick={() => handleDeleteRecord(record.id)}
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

      {/* View Record Dialog */}
      <Dialog open={!!viewingRecord} onOpenChange={() => setViewingRecord(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Medical Record Details</DialogTitle>
          </DialogHeader>
          {viewingRecord && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-muted-foreground">Patient Name</Label>
                  <p className="text-foreground font-medium">{viewingRecord.patientName}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Record Type</Label>
                  <p className="text-foreground font-medium">{viewingRecord.recordType}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Date</Label>
                  <p className="text-foreground font-medium">{viewingRecord.date}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Doctor</Label>
                  <p className="text-foreground font-medium">{viewingRecord.doctor}</p>
                </div>
              </div>
              <div>
                <Label className="text-muted-foreground">Diagnosis</Label>
                <p className="text-foreground">{viewingRecord.diagnosis || "N/A"}</p>
              </div>
              <div>
                <Label className="text-muted-foreground">Treatment</Label>
                <p className="text-foreground">{viewingRecord.treatment || "N/A"}</p>
              </div>
              <div>
                <Label className="text-muted-foreground">Notes</Label>
                <p className="text-foreground">{viewingRecord.notes || "N/A"}</p>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setViewingRecord(null)}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add/Edit Record Dialog */}
      <Dialog open={isDialogOpen && !viewingRecord} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{editingRecord ? "Edit Medical Record" : "Upload New Record"}</DialogTitle>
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
              <Label htmlFor="recordType">Record Type</Label>
              <Select
                value={formData.recordType || ""}
                onValueChange={(value) => setFormData({ ...formData, recordType: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select record type" />
                </SelectTrigger>
                <SelectContent>
                  {recordTypes.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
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
                <Label htmlFor="doctor">Doctor</Label>
                <Select
                  value={formData.doctor || ""}
                  onValueChange={(value) => setFormData({ ...formData, doctor: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select doctor" />
                  </SelectTrigger>
                  <SelectContent>
                    {doctors.map((doctor) => (
                      <SelectItem key={doctor.id} value={doctor.name}>
                        {doctor.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div>
              <Label htmlFor="diagnosis">Diagnosis</Label>
              <Input
                id="diagnosis"
                value={formData.diagnosis || ""}
                onChange={(e) => setFormData({ ...formData, diagnosis: e.target.value })}
                placeholder="Enter diagnosis"
              />
            </div>
            <div>
              <Label htmlFor="treatment">Treatment</Label>
              <Input
                id="treatment"
                value={formData.treatment || ""}
                onChange={(e) => setFormData({ ...formData, treatment: e.target.value })}
                placeholder="Enter treatment"
              />
            </div>
            <div>
              <Label htmlFor="notes">Notes</Label>
              <Textarea
                id="notes"
                value={formData.notes || ""}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="Additional notes"
                className="min-h-24"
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
                  <SelectItem value="Archived">Archived</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSaveRecord} className="bg-primary text-primary-foreground hover:bg-primary/90">
              {editingRecord ? "Update" : "Upload"} Record
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
