import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LayoutDashboard, BookOpen, Heart, CreditCard, User, LogOut, Search, CalendarDays, Plane, Hotel, Star, Menu, X } from "lucide-react";

const sidebarItems = [
  { icon: LayoutDashboard, label: "Dashboard", id: "dashboard" },
  { icon: BookOpen, label: "My Bookings", id: "bookings" },
  { icon: Heart, label: "Saved Trips", id: "saved" },
  { icon: CreditCard, label: "Payments", id: "payments" },
  { icon: User, label: "Profile Settings", id: "profile" },
];

const mockBookings = [
  { id: "BK001", type: "Hotel", name: "Le Grand Paris", date: "2026-05-15", status: "Confirmed", amount: 490 },
  { id: "BK002", type: "Flight", name: "Emirates DXB→LHR", date: "2026-06-01", status: "Confirmed", amount: 450 },
  { id: "BK003", type: "Car", name: "BMW X5 Rental", date: "2026-04-20", status: "Cancelled", amount: 190 },
];

const Dashboard = () => {
  const [activeSection, setActiveSection] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card border-b border-border h-14 flex items-center px-4">
        <button className="lg:hidden mr-3" onClick={() => setSidebarOpen(!sidebarOpen)}>
          {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
        <Link to="/" className="font-display font-bold text-lg text-foreground">The Book Today</Link>
        <div className="ml-auto flex items-center gap-2">
          <span className="text-sm text-muted-foreground hidden sm:block">Welcome, John</span>
          <Button variant="ghost" size="sm" asChild><Link to="/">Home</Link></Button>
        </div>
      </header>

      <div className="flex flex-1">
        {/* Sidebar */}
        <aside className={`${sidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0 fixed lg:static inset-y-14 left-0 z-40 w-60 bg-card border-r border-border p-4 transition-transform`}>
          <nav className="space-y-1">
            {sidebarItems.map((item) => (
              <button
                key={item.id}
                onClick={() => { setActiveSection(item.id); setSidebarOpen(false); }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${activeSection === item.id ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-secondary"}`}
              >
                <item.icon className="w-4 h-4" />{item.label}
              </button>
            ))}
            <hr className="my-3 border-border" />
            <Button variant="ghost" className="w-full justify-start text-muted-foreground" asChild>
              <Link to="/"><LogOut className="w-4 h-4 mr-2" />Logout</Link>
            </Button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-4 md:p-6 lg:p-8 overflow-auto">
          {activeSection === "dashboard" && (
            <div className="space-y-6 animate-fade-in">
              <h1 className="font-display font-bold text-2xl text-foreground">Welcome, John 👋</h1>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { label: "Total Bookings", value: "12", icon: BookOpen },
                  { label: "Upcoming Trips", value: "3", icon: CalendarDays },
                  { label: "Saved Hotels", value: "8", icon: Heart },
                ].map((s) => (
                  <div key={s.label} className="bg-card rounded-xl p-5 card-shadow">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-muted-foreground">{s.label}</span>
                      <s.icon className="w-5 h-5 text-accent" />
                    </div>
                    <p className="text-2xl font-bold text-foreground">{s.value}</p>
                  </div>
                ))}
              </div>
              <div className="bg-card rounded-xl p-5 card-shadow">
                <h3 className="font-display font-semibold text-foreground mb-4">Upcoming Bookings</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead><tr className="text-left text-muted-foreground border-b border-border">
                      <th className="pb-2 pr-4">Booking</th><th className="pb-2 pr-4">Date</th><th className="pb-2 pr-4">Status</th><th className="pb-2">Action</th>
                    </tr></thead>
                    <tbody>
                      {mockBookings.slice(0, 2).map((b) => (
                        <tr key={b.id} className="border-b border-border last:border-0">
                          <td className="py-3 pr-4 font-medium text-foreground">{b.name}</td>
                          <td className="py-3 pr-4 text-muted-foreground">{b.date}</td>
                          <td className="py-3 pr-4"><span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">{b.status}</span></td>
                          <td className="py-3"><Button variant="ghost" size="sm">View</Button></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="bg-card rounded-xl p-5 card-shadow">
                <h3 className="font-display font-semibold text-foreground mb-3">Recent Searches</h3>
                <div className="flex flex-wrap gap-2">
                  {["Dubai", "Flights to Paris", "Hotels in London"].map((s) => (
                    <span key={s} className="bg-secondary text-secondary-foreground text-sm px-3 py-1.5 rounded-lg flex items-center gap-1"><Search className="w-3.5 h-3.5" />{s}</span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeSection === "bookings" && (
            <div className="space-y-4 animate-fade-in">
              <h2 className="font-display font-bold text-xl text-foreground">My Bookings</h2>
              <div className="flex gap-2 mb-4">
                {["All", "Flights", "Hotels", "Cars"].map((f) => (
                  <Button key={f} variant="outline" size="sm">{f}</Button>
                ))}
              </div>
              {mockBookings.map((b) => (
                <div key={b.id} className="bg-card rounded-xl p-5 card-shadow flex flex-col md:flex-row md:items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold text-foreground">{b.name}</p>
                    <p className="text-sm text-muted-foreground">{b.id} · {b.type} · {b.date}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`text-xs px-2 py-0.5 rounded-full ${b.status === "Confirmed" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>{b.status}</span>
                    <p className="font-bold text-foreground">${b.amount}</p>
                    <Button variant="outline" size="sm">View Details</Button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeSection === "saved" && (
            <div className="space-y-4 animate-fade-in">
              <h2 className="font-display font-bold text-xl text-foreground">Saved Trips</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {["Le Grand Paris, France", "Dubai Marina Resort"].map((name) => (
                  <div key={name} className="bg-card rounded-xl p-5 card-shadow">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center"><Hotel className="w-6 h-6 text-primary" /></div>
                      <div>
                        <p className="font-semibold text-foreground">{name}</p>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground"><Star className="w-3.5 h-3.5 text-accent fill-accent" />4.8</div>
                      </div>
                    </div>
                    <Button variant="outline" size="sm" className="mt-3 w-full">View Details</Button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeSection === "payments" && (
            <div className="space-y-4 animate-fade-in">
              <h2 className="font-display font-bold text-xl text-foreground">Payment History</h2>
              <div className="bg-card rounded-xl card-shadow overflow-x-auto">
                <table className="w-full text-sm">
                  <thead><tr className="text-left text-muted-foreground border-b border-border">
                    <th className="p-4">Date</th><th className="p-4">Booking</th><th className="p-4">Amount</th><th className="p-4">Status</th>
                  </tr></thead>
                  <tbody>
                    {mockBookings.map((b) => (
                      <tr key={b.id} className="border-b border-border last:border-0">
                        <td className="p-4 text-muted-foreground">{b.date}</td>
                        <td className="p-4 font-medium text-foreground">{b.name}</td>
                        <td className="p-4 font-bold text-foreground">${b.amount}</td>
                        <td className="p-4"><span className={`text-xs px-2 py-0.5 rounded-full ${b.status === "Confirmed" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>{b.status === "Confirmed" ? "Paid" : "Refunded"}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeSection === "profile" && (
            <div className="space-y-4 animate-fade-in max-w-lg">
              <h2 className="font-display font-bold text-xl text-foreground">Profile Settings</h2>
              <div className="bg-card rounded-xl p-6 card-shadow space-y-4">
                <Input placeholder="Full Name" defaultValue="John Doe" />
                <Input type="email" placeholder="Email" defaultValue="john@example.com" />
                <Input type="tel" placeholder="Phone" defaultValue="+1 555 123 4567" />
                <Input type="password" placeholder="New Password" />
                <Button className="w-full">Update Profile</Button>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
