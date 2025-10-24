export function Header() {
  return (
    <header className="border-b border-border bg-card">
      <div className="flex items-center justify-between px-8 py-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Hospital Management System</h1>
          <p className="text-sm text-muted-foreground">Created by Akshat Sandhu</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold">
            AS
          </div>
        </div>
      </div>
    </header>
  )
}
