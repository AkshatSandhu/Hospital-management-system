import { Card } from "@/components/ui/card"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"

const patientData = [
  { month: "Jan", patients: 240, admitted: 120 },
  { month: "Feb", patients: 280, admitted: 140 },
  { month: "Mar", patients: 320, admitted: 160 },
  { month: "Apr", patients: 290, admitted: 145 },
  { month: "May", patients: 350, admitted: 175 },
  { month: "Jun", patients: 380, admitted: 190 },
]

const departmentData = [
  { name: "Cardiology", value: 35 },
  { name: "Neurology", value: 25 },
  { name: "Orthopedics", value: 20 },
  { name: "Pediatrics", value: 20 },
]

const COLORS = ["#3b82f6", "#06b6d4", "#10b981", "#f59e0b"]

export function Dashboard() {
  return (
    <div className="p-8 space-y-8">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="p-6 bg-card border border-border">
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground">Total Patients</p>
            <p className="text-3xl font-bold text-foreground">2,847</p>
            <p className="text-xs text-accent">+12% from last month</p>
          </div>
        </Card>
        <Card className="p-6 bg-card border border-border">
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground">Admitted Today</p>
            <p className="text-3xl font-bold text-foreground">156</p>
            <p className="text-xs text-accent">+8% from yesterday</p>
          </div>
        </Card>
        <Card className="p-6 bg-card border border-border">
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground">Available Doctors</p>
            <p className="text-3xl font-bold text-foreground">48</p>
            <p className="text-xs text-accent">12 on duty</p>
          </div>
        </Card>
        <Card className="p-6 bg-card border border-border">
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground">Appointments Today</p>
            <p className="text-3xl font-bold text-foreground">89</p>
            <p className="text-xs text-accent">45 completed</p>
          </div>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 p-6 bg-card border border-border">
          <h3 className="text-lg font-semibold text-foreground mb-4">Patient Trends</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={patientData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis stroke="var(--muted-foreground)" />
              <YAxis stroke="var(--muted-foreground)" />
              <Tooltip />
              <Legend />
              <Bar dataKey="patients" fill="var(--chart-1)" />
              <Bar dataKey="admitted" fill="var(--chart-2)" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-6 bg-card border border-border">
          <h3 className="text-lg font-semibold text-foreground mb-4">Department Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={departmentData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {departmentData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card className="p-6 bg-card border border-border">
        <h3 className="text-lg font-semibold text-foreground mb-4">Recent Activity</h3>
        <div className="space-y-3">
          {[
            { action: "Patient admitted", patient: "John Doe", time: "2 hours ago" },
            { action: "Doctor assigned", patient: "Jane Smith", time: "1 hour ago" },
            { action: "Appointment scheduled", patient: "Mike Johnson", time: "30 minutes ago" },
            { action: "Medical record updated", patient: "Sarah Williams", time: "15 minutes ago" },
          ].map((item, idx) => (
            <div key={idx} className="flex items-center justify-between py-2 border-b border-border last:border-0">
              <div>
                <p className="font-medium text-foreground">{item.action}</p>
                <p className="text-sm text-muted-foreground">{item.patient}</p>
              </div>
              <p className="text-xs text-muted-foreground">{item.time}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
