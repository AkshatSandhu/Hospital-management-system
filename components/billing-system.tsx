"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, Search, FileText, Edit2, Trash2, Download } from "lucide-react"
import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

interface Invoice {
  id: string
  patientName: string
  patientId: string
  amount: number
  date: string
  dueDate: string
  status: "Paid" | "Pending" | "Overdue"
  description: string
  items?: InvoiceItem[]
  notes?: string
}

interface InvoiceItem {
  description: string
  quantity: number
  unitPrice: number
}

const mockInvoices: Invoice[] = [
  {
    id: "1",
    patientName: "John Doe",
    patientId: "1",
    amount: 2500,
    date: "2024-10-20",
    dueDate: "2024-11-20",
    status: "Paid",
    description: "Cardiology Consultation",
    items: [{ description: "Consultation Fee", quantity: 1, unitPrice: 2500 }],
    notes: "Payment received on 2024-10-25",
  },
  {
    id: "2",
    patientName: "Jane Smith",
    patientId: "2",
    amount: 3200,
    date: "2024-10-19",
    dueDate: "2024-11-19",
    status: "Pending",
    description: "Neurology Tests",
    items: [
      { description: "MRI Scan", quantity: 1, unitPrice: 2000 },
      { description: "Lab Tests", quantity: 1, unitPrice: 1200 },
    ],
    notes: "Awaiting payment",
  },
  {
    id: "3",
    patientName: "Mike Johnson",
    patientId: "3",
    amount: 1800,
    date: "2024-10-18",
    dueDate: "2024-11-18",
    status: "Paid",
    description: "Orthopedic Surgery",
    items: [{ description: "Surgery Fee", quantity: 1, unitPrice: 1800 }],
    notes: "Payment received on 2024-10-22",
  },
  {
    id: "4",
    patientName: "Sarah Williams",
    patientId: "4",
    amount: 4500,
    date: "2024-10-15",
    dueDate: "2024-11-15",
    status: "Overdue",
    description: "Hospital Stay (5 days)",
    items: [
      { description: "Room Charges", quantity: 5, unitPrice: 800 },
      { description: "Medication", quantity: 1, unitPrice: 1500 },
      { description: "Nursing Care", quantity: 5, unitPrice: 300 },
    ],
    notes: "Payment overdue - follow up required",
  },
]

const patients = [
  { id: "1", name: "John Doe" },
  { id: "2", name: "Jane Smith" },
  { id: "3", name: "Mike Johnson" },
  { id: "4", name: "Sarah Williams" },
]

export function BillingSystem() {
  const [invoices, setInvoices] = useState<Invoice[]>(mockInvoices)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [viewingInvoice, setViewingInvoice] = useState<Invoice | null>(null)
  const [editingInvoice, setEditingInvoice] = useState<Invoice | null>(null)
  const [formData, setFormData] = useState<Partial<Invoice>>({})

  const filteredInvoices = invoices.filter((i) => {
    const matchesSearch =
      i.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      i.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || i.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Paid":
        return "bg-green-100 text-green-800"
      case "Pending":
        return "bg-yellow-100 text-yellow-800"
      case "Overdue":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const totalRevenue = invoices.reduce((sum, inv) => sum + inv.amount, 0)
  const paidAmount = invoices.filter((inv) => inv.status === "Paid").reduce((sum, inv) => sum + inv.amount, 0)
  const pendingAmount = invoices
    .filter((inv) => inv.status === "Pending" || inv.status === "Overdue")
    .reduce((sum, inv) => sum + inv.amount, 0)

  const handleAddInvoice = () => {
    setEditingInvoice(null)
    setViewingInvoice(null)
    setFormData({ items: [] })
    setIsDialogOpen(true)
  }

  const handleEditInvoice = (invoice: Invoice) => {
    setEditingInvoice(invoice)
    setViewingInvoice(null)
    setFormData(invoice)
    setIsDialogOpen(true)
  }

  const handleViewInvoice = (invoice: Invoice) => {
    setViewingInvoice(invoice)
    setEditingInvoice(null)
  }

  const handleSaveInvoice = () => {
    if (editingInvoice) {
      setInvoices(invoices.map((i) => (i.id === editingInvoice.id ? { ...editingInvoice, ...formData } : i)))
    } else {
      const selectedPatient = patients.find((p) => p.id === formData.patientId)
      const newInvoice: Invoice = {
        id: Date.now().toString(),
        patientName: selectedPatient?.name || "",
        patientId: formData.patientId || "",
        amount: formData.amount || 0,
        date: formData.date || new Date().toISOString().split("T")[0],
        dueDate: formData.dueDate || "",
        status: (formData.status as "Paid" | "Pending" | "Overdue") || "Pending",
        description: formData.description || "",
        items: formData.items || [],
        notes: formData.notes || "",
      }
      setInvoices([...invoices, newInvoice])
    }
    setIsDialogOpen(false)
  }

  const handleDeleteInvoice = (id: string) => {
    setInvoices(invoices.filter((i) => i.id !== id))
  }

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground">Billing & Payments</h2>
        <Button
          className="bg-primary text-primary-foreground hover:bg-primary/90 flex items-center gap-2"
          onClick={handleAddInvoice}
        >
          <Plus className="w-4 h-4" />
          Create Invoice
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6 bg-card border border-border">
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground">Total Revenue</p>
            <p className="text-3xl font-bold text-foreground">${totalRevenue.toLocaleString()}</p>
            <p className="text-xs text-accent">All invoices</p>
          </div>
        </Card>
        <Card className="p-6 bg-card border border-border">
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground">Paid Amount</p>
            <p className="text-3xl font-bold text-green-600">${paidAmount.toLocaleString()}</p>
            <p className="text-xs text-accent">Completed payments</p>
          </div>
        </Card>
        <Card className="p-6 bg-card border border-border">
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground">Pending Amount</p>
            <p className="text-3xl font-bold text-orange-600">${pendingAmount.toLocaleString()}</p>
            <p className="text-xs text-accent">Outstanding balance</p>
          </div>
        </Card>
      </div>

      <Card className="p-6 bg-card border border-border">
        <div className="mb-6 flex items-center gap-4">
          <div className="flex-1 flex items-center gap-2 bg-input rounded-lg px-4 py-2">
            <Search className="w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search invoices by patient or description..."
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
              <SelectItem value="Paid">Paid</SelectItem>
              <SelectItem value="Pending">Pending</SelectItem>
              <SelectItem value="Overdue">Overdue</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 font-semibold text-foreground">Patient Name</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Description</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Amount</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Date</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Due Date</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Status</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredInvoices.map((invoice) => (
                <tr key={invoice.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                  <td className="py-3 px-4 text-foreground">{invoice.patientName}</td>
                  <td className="py-3 px-4 text-foreground">{invoice.description}</td>
                  <td className="py-3 px-4 text-foreground font-semibold">${invoice.amount.toLocaleString()}</td>
                  <td className="py-3 px-4 text-foreground">{invoice.date}</td>
                  <td className="py-3 px-4 text-foreground">{invoice.dueDate}</td>
                  <td className="py-3 px-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(invoice.status)}`}>
                      {invoice.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 flex gap-2">
                    <button
                      className="p-2 hover:bg-muted rounded-lg transition-colors"
                      onClick={() => handleViewInvoice(invoice)}
                    >
                      <FileText className="w-4 h-4 text-primary" />
                    </button>
                    <button
                      className="p-2 hover:bg-muted rounded-lg transition-colors"
                      onClick={() => handleEditInvoice(invoice)}
                    >
                      <Edit2 className="w-4 h-4 text-accent" />
                    </button>
                    <button
                      className="p-2 hover:bg-muted rounded-lg transition-colors"
                      onClick={() => handleDeleteInvoice(invoice.id)}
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

      {/* View Invoice Dialog */}
      <Dialog open={!!viewingInvoice} onOpenChange={() => setViewingInvoice(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Invoice Details</DialogTitle>
          </DialogHeader>
          {viewingInvoice && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-muted-foreground">Patient Name</Label>
                  <p className="text-foreground font-medium">{viewingInvoice.patientName}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Invoice ID</Label>
                  <p className="text-foreground font-medium">INV-{viewingInvoice.id}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Date</Label>
                  <p className="text-foreground font-medium">{viewingInvoice.date}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Due Date</Label>
                  <p className="text-foreground font-medium">{viewingInvoice.dueDate}</p>
                </div>
              </div>
              <div>
                <Label className="text-muted-foreground">Description</Label>
                <p className="text-foreground">{viewingInvoice.description}</p>
              </div>
              {viewingInvoice.items && viewingInvoice.items.length > 0 && (
                <div>
                  <Label className="text-muted-foreground">Invoice Items</Label>
                  <div className="space-y-2 mt-2">
                    {viewingInvoice.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between text-sm text-foreground">
                        <span>{item.description}</span>
                        <span>
                          {item.quantity} x ${item.unitPrice.toLocaleString()} = $
                          {(item.quantity * item.unitPrice).toLocaleString()}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              <div className="border-t border-border pt-4">
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-foreground">Total Amount:</span>
                  <span className="text-2xl font-bold text-primary">${viewingInvoice.amount.toLocaleString()}</span>
                </div>
              </div>
              {viewingInvoice.notes && (
                <div>
                  <Label className="text-muted-foreground">Notes</Label>
                  <p className="text-foreground text-sm">{viewingInvoice.notes}</p>
                </div>
              )}
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setViewingInvoice(null)}>
              Close
            </Button>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 flex items-center gap-2">
              <Download className="w-4 h-4" />
              Download PDF
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add/Edit Invoice Dialog */}
      <Dialog open={isDialogOpen && !viewingInvoice} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{editingInvoice ? "Edit Invoice" : "Create New Invoice"}</DialogTitle>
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
              <Label htmlFor="description">Description</Label>
              <Input
                id="description"
                value={formData.description || ""}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="e.g., Cardiology Consultation"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="amount">Amount ($)</Label>
                <Input
                  id="amount"
                  type="number"
                  value={formData.amount || ""}
                  onChange={(e) => setFormData({ ...formData, amount: Number.parseFloat(e.target.value) })}
                  placeholder="0.00"
                />
              </div>
              <div>
                <Label htmlFor="status">Status</Label>
                <Select
                  value={formData.status || "Pending"}
                  onValueChange={(value) => setFormData({ ...formData, status: value as any })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Paid">Paid</SelectItem>
                    <SelectItem value="Pending">Pending</SelectItem>
                    <SelectItem value="Overdue">Overdue</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="date">Invoice Date</Label>
                <Input
                  id="date"
                  type="date"
                  value={formData.date || ""}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="dueDate">Due Date</Label>
                <Input
                  id="dueDate"
                  type="date"
                  value={formData.dueDate || ""}
                  onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                />
              </div>
            </div>
            <div>
              <Label htmlFor="notes">Notes</Label>
              <Textarea
                id="notes"
                value={formData.notes || ""}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="Additional notes"
                className="min-h-20"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSaveInvoice} className="bg-primary text-primary-foreground hover:bg-primary/90">
              {editingInvoice ? "Update" : "Create"} Invoice
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
