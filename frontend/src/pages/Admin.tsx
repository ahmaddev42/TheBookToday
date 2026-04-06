import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LayoutDashboard, Users, BookOpen, Building2, Handshake, CreditCard, Tag, HelpCircle, LogOut, Menu, X, TrendingUp, UserPlus } from "lucide-react";
import { getCurrentUser, clearCurrentUser } from "@/utils/auth";

const sidebarItems = [
  { icon: LayoutDashboard, label: "Dashboard", id: "dashboard" },
  { icon: Users, label: "Users", id: "users" },
  { icon: BookOpen, label: "Bookings", id: "bookings" },
  { icon: Building2, label: "Properties", id: "properties" },
  { icon: Handshake, label: "Partners", id: "partners" },
  { icon: CreditCard, label: "Payments", id: "payments" },
  { icon: Tag, label: "Deals & Offers", id: "deals" },
  { icon: HelpCircle, label: "Support Requests", id: "support" },
];

const mockUsers = [
  { id: 1, name: "John Doe", email: "john@example.com", phone: "+1 555 1234", status: "Active", joined: "2026-01-15" },
  { id: 2, name: "Sarah Smith", email: "sarah@example.com", phone: "+1 555 5678", status: "Active", joined: "2026-02-20" },
  { id: 3, name: "Mike Johnson", email: "mike@example.com", phone: "+1 555 9012", status: "Inactive", joined: "2025-11-05" },
];

const mockBookings = [
  { id: "BK001", user: "John Doe", service: "Hotel", amount: 490, status: "Confirmed" },
  { id: "BK002", user: "Sarah Smith", service: "Flight", amount: 450, status: "Confirmed" },
  { id: "BK003", user: "Mike Johnson", service: "Car", amount: 190, status: "Cancelled" },
];

const mockProperties = [
  { id: 1, name: "Sunset Villa", owner: "Ahmad Ali", location: "Dubai", status: "Pending" },
  { id: 2, name: "Paris Loft", owner: "Marie Claire", location: "Paris", status: "Approved" },
];

const mockSupport = [
  { id: 1, name: "John Doe", issue: "Booking cancellation request", status: "Open" },
  { id: 2, name: "Sarah Smith", issue: "Payment not reflected", status: "In Progress" },
];

const Admin = () => {
  const [activeSection, setActiveSection] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const currentUser = getCurrentUser();

  const handleLogout = () => {
    clearCurrentUser();
    navigate("/auth");
  };

  const handleSectionChange = (sectionId: string) => {
    setActiveSection(sectionId);
    setSidebarOpen(false);
    // Scroll to top smoothly when section changes
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 bg-primary h-14 flex items-center px-4">
        <button className="lg:hidden mr-3 text-primary-foreground" onClick={() => setSidebarOpen(!sidebarOpen)}>
          {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
        <span className="font-display font-bold text-lg text-primary-foreground">Admin Panel</span>
        <div className="ml-auto flex items-center gap-2">
          <span className="text-sm text-primary-foreground/70 hidden sm:block">{currentUser?.name || "Admin"}</span>
          <Button variant="ghost" size="sm" className="text-primary-foreground hover:bg-primary-foreground/10" asChild><Link to="/">Home</Link></Button>
        </div>
      </header>

      <div className="flex flex-1">
        <aside className={`${sidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0 fixed lg:static inset-y-14 left-0 z-40 w-60 bg-card border-r border-border p-4 transition-transform`}>
          <nav className="space-y-1">
            {sidebarItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleSectionChange(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${activeSection === item.id ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-secondary"}`}
              >
                <item.icon className="w-4 h-4" />{item.label}
              </button>
            ))}
            <hr className="my-3 border-border" />
            <Button variant="ghost" className="w-full justify-start text-muted-foreground" onClick={handleLogout}>
              <LogOut className="w-4 h-4 mr-2" />Logout
            </Button>
          </nav>
        </aside>

        <main className="flex-1 p-4 md:p-6 lg:p-8 overflow-auto">
          {activeSection === "dashboard" && (
            <div className="space-y-6 animate-fade-in">
              <h1 className="font-display font-bold text-2xl text-foreground">Admin Dashboard</h1>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { label: "Total Users", value: "1,234", icon: Users, color: "text-blue-500" },
                  { label: "Total Bookings", value: "856", icon: BookOpen, color: "text-green-500" },
                  { label: "Total Revenue", value: "$124,500", icon: TrendingUp, color: "text-accent" },
                ].map((s) => (
                  <div key={s.label} className="bg-card rounded-xl p-5 card-shadow">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-muted-foreground">{s.label}</span>
                      <s.icon className={`w-5 h-5 ${s.color}`} />
                    </div>
                    <p className="text-2xl font-bold text-foreground">{s.value}</p>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-card rounded-xl p-5 card-shadow">
                  <h3 className="font-display font-semibold text-foreground mb-3">Recent Bookings</h3>
                  <div className="space-y-3">
                    {mockBookings.map((b) => (
                      <div key={b.id} className="flex items-center justify-between text-sm">
                        <div><p className="font-medium text-foreground">{b.user}</p><p className="text-muted-foreground">{b.service}</p></div>
                        <span className={`text-xs px-2 py-0.5 rounded-full ${b.status === "Confirmed" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>{b.status}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-card rounded-xl p-5 card-shadow">
                  <h3 className="font-display font-semibold text-foreground mb-3">Recent Users</h3>
                  <div className="space-y-3">
                    {mockUsers.slice(0, 3).map((u) => (
                      <div key={u.id} className="flex items-center justify-between text-sm">
                        <div><p className="font-medium text-foreground">{u.name}</p><p className="text-muted-foreground">{u.email}</p></div>
                        <span className="text-xs text-muted-foreground">{u.joined}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeSection === "users" && (
            <div className="space-y-4 animate-fade-in">
              <h2 className="font-display font-bold text-xl text-foreground">Users Management</h2>
              <div className="bg-card rounded-xl card-shadow overflow-x-auto">
                <table className="w-full text-sm">
                  <thead><tr className="text-left text-muted-foreground border-b border-border">
                    <th className="p-4">Name</th><th className="p-4">Email</th><th className="p-4">Phone</th><th className="p-4">Status</th><th className="p-4">Action</th>
                  </tr></thead>
                  <tbody>
                    {mockUsers.map((u) => (
                      <tr key={u.id} className="border-b border-border last:border-0">
                        <td className="p-4 font-medium text-foreground">{u.name}</td>
                        <td className="p-4 text-muted-foreground">{u.email}</td>
                        <td className="p-4 text-muted-foreground">{u.phone}</td>
                        <td className="p-4"><span className={`text-xs px-2 py-0.5 rounded-full ${u.status === "Active" ? "bg-green-100 text-green-700" : "bg-muted text-muted-foreground"}`}>{u.status}</span></td>
                        <td className="p-4"><Button variant="ghost" size="sm">View</Button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeSection === "bookings" && (
            <div className="space-y-4 animate-fade-in">
              <h2 className="font-display font-bold text-xl text-foreground">Bookings Management</h2>
              <div className="bg-card rounded-xl card-shadow overflow-x-auto">
                <table className="w-full text-sm">
                  <thead><tr className="text-left text-muted-foreground border-b border-border">
                    <th className="p-4">ID</th><th className="p-4">User</th><th className="p-4">Service</th><th className="p-4">Amount</th><th className="p-4">Status</th><th className="p-4">Action</th>
                  </tr></thead>
                  <tbody>
                    {mockBookings.map((b) => (
                      <tr key={b.id} className="border-b border-border last:border-0">
                        <td className="p-4 font-medium text-foreground">{b.id}</td>
                        <td className="p-4 text-muted-foreground">{b.user}</td>
                        <td className="p-4 text-muted-foreground">{b.service}</td>
                        <td className="p-4 font-bold text-foreground">${b.amount}</td>
                        <td className="p-4"><span className={`text-xs px-2 py-0.5 rounded-full ${b.status === "Confirmed" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>{b.status}</span></td>
                        <td className="p-4"><Button variant="ghost" size="sm">View</Button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeSection === "properties" && (
            <div className="space-y-4 animate-fade-in">
              <h2 className="font-display font-bold text-xl text-foreground">Property Requests</h2>
              <div className="bg-card rounded-xl card-shadow overflow-x-auto">
                <table className="w-full text-sm">
                  <thead><tr className="text-left text-muted-foreground border-b border-border">
                    <th className="p-4">Property</th><th className="p-4">Owner</th><th className="p-4">Location</th><th className="p-4">Status</th><th className="p-4">Action</th>
                  </tr></thead>
                  <tbody>
                    {mockProperties.map((p) => (
                      <tr key={p.id} className="border-b border-border last:border-0">
                        <td className="p-4 font-medium text-foreground">{p.name}</td>
                        <td className="p-4 text-muted-foreground">{p.owner}</td>
                        <td className="p-4 text-muted-foreground">{p.location}</td>
                        <td className="p-4"><span className={`text-xs px-2 py-0.5 rounded-full ${p.status === "Approved" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>{p.status}</span></td>
                        <td className="p-4 flex gap-2">
                          {p.status === "Pending" && <><Button size="sm" variant="default">Approve</Button><Button size="sm" variant="outline">Reject</Button></>}
                          {p.status === "Approved" && <Button size="sm" variant="ghost">View</Button>}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeSection === "partners" && (
            <div className="space-y-4 animate-fade-in">
              <h2 className="font-display font-bold text-xl text-foreground">Partner Management</h2>
              <div className="bg-card rounded-xl card-shadow overflow-x-auto">
                <table className="w-full text-sm">
                  <thead><tr className="text-left text-muted-foreground border-b border-border">
                    <th className="p-4">Name</th><th className="p-4">Business</th><th className="p-4">Contact</th><th className="p-4">Status</th>
                  </tr></thead>
                  <tbody>
                    <tr className="border-b border-border"><td className="p-4 font-medium text-foreground">Ahmad Ali</td><td className="p-4 text-muted-foreground">Sunset Hotels</td><td className="p-4 text-muted-foreground">ahmad@hotels.com</td><td className="p-4"><span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">Active</span></td></tr>
                    <tr><td className="p-4 font-medium text-foreground">Marie Claire</td><td className="p-4 text-muted-foreground">Paris Stays</td><td className="p-4 text-muted-foreground">marie@stays.com</td><td className="p-4"><span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">Active</span></td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeSection === "payments" && (
            <div className="space-y-4 animate-fade-in">
              <h2 className="font-display font-bold text-xl text-foreground">Transactions</h2>
              <div className="bg-card rounded-xl card-shadow overflow-x-auto">
                <table className="w-full text-sm">
                  <thead><tr className="text-left text-muted-foreground border-b border-border">
                    <th className="p-4">Booking</th><th className="p-4">User</th><th className="p-4">Amount</th><th className="p-4">Status</th>
                  </tr></thead>
                  <tbody>
                    {mockBookings.map((b) => (
                      <tr key={b.id} className="border-b border-border last:border-0">
                        <td className="p-4 font-medium text-foreground">{b.id}</td>
                        <td className="p-4 text-muted-foreground">{b.user}</td>
                        <td className="p-4 font-bold text-foreground">${b.amount}</td>
                        <td className="p-4"><span className={`text-xs px-2 py-0.5 rounded-full ${b.status === "Confirmed" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>{b.status === "Confirmed" ? "Paid" : "Refunded"}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeSection === "deals" && (
            <div className="space-y-4 animate-fade-in max-w-lg">
              <h2 className="font-display font-bold text-xl text-foreground">Create New Deal</h2>
              <div className="bg-card rounded-xl p-6 card-shadow space-y-4">
                <Input placeholder="Deal Title" />
                <Input placeholder="Discount (%)" type="number" />
                <Input type="date" />
                <Button className="w-full">Create Deal</Button>
              </div>
            </div>
          )}

          {activeSection === "support" && (
            <div className="space-y-4 animate-fade-in">
              <h2 className="font-display font-bold text-xl text-foreground">Customer Queries</h2>
              <div className="bg-card rounded-xl card-shadow overflow-x-auto">
                <table className="w-full text-sm">
                  <thead><tr className="text-left text-muted-foreground border-b border-border">
                    <th className="p-4">Name</th><th className="p-4">Issue</th><th className="p-4">Status</th><th className="p-4">Action</th>
                  </tr></thead>
                  <tbody>
                    {mockSupport.map((s) => (
                      <tr key={s.id} className="border-b border-border last:border-0">
                        <td className="p-4 font-medium text-foreground">{s.name}</td>
                        <td className="p-4 text-muted-foreground">{s.issue}</td>
                        <td className="p-4"><span className={`text-xs px-2 py-0.5 rounded-full ${s.status === "Open" ? "bg-yellow-100 text-yellow-700" : "bg-blue-100 text-blue-700"}`}>{s.status}</span></td>
                        <td className="p-4"><Button size="sm" variant="outline">Reply</Button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Admin;
