import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  LayoutDashboard,
  BookOpen,
  Heart,
  CreditCard,
  User,
  LogOut,
  Search,
  CalendarDays,
  Plane,
  Hotel,
  Star,
  Menu,
  X,
  Car,
} from "lucide-react";
import { getCurrentUser, clearCurrentUser } from "@/utils/auth";

const sidebarItems = [
  { icon: LayoutDashboard, label: "Dashboard", id: "dashboard" },
  { icon: BookOpen, label: "My Bookings", id: "bookings" },
  { icon: Heart, label: "Saved Trips", id: "saved" },
  { icon: CreditCard, label: "Payments", id: "payments" },
  { icon: User, label: "Profile Settings", id: "profile" },
];

const mockBookings = [
  {
    id: "BK001",
    type: "Hotel",
    name: "Le Grand Paris",
    date: "2026-05-15",
    status: "Confirmed",
    amount: 490,
  },
  {
    id: "BK002",
    type: "Flight",
    name: "Emirates DXB→LHR",
    date: "2026-06-01",
    status: "Confirmed",
    amount: 450,
  },
  {
    id: "BK003",
    type: "Car",
    name: "BMW X5 Rental",
    date: "2026-04-20",
    status: "Cancelled",
    amount: 190,
  },
];

const Dashboard = () => {
  const [activeSection, setActiveSection] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [bookingFilter, setBookingFilter] = useState("All");
  const navigate = useNavigate();
  const currentUser = getCurrentUser();

  const handleLogout = () => {
    clearCurrentUser();
    navigate("/auth");
  };

  const handleSectionChange = (sectionId: string) => {
    setActiveSection(sectionId);
    setSidebarOpen(false);
    // Scroll to top instantly when section changes
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card border-b border-border h-14 flex items-center px-4">
        <button
          className="lg:hidden mr-3"
          onClick={() => setSidebarOpen(!sidebarOpen)}
        >
          {sidebarOpen ? (
            <X className="w-5 h-5" />
          ) : (
            <Menu className="w-5 h-5" />
          )}
        </button>
        <Link to="/" className="font-display font-bold text-lg text-foreground">
          The Book Today
        </Link>
        <div className="ml-auto flex items-center gap-2">
          <span className="text-sm text-muted-foreground hidden sm:block">
            Welcome, {currentUser?.name || "User"}
          </span>
          <Button variant="ghost" size="sm" asChild>
            <Link to="/">Home</Link>
          </Button>
        </div>
      </header>

      <div className="flex flex-1">
        {/* Sidebar */}
        <aside
          className={`${sidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0 fixed lg:static inset-y-14 left-0 z-40 w-60 bg-card border-r border-border p-4 transition-transform`}
        >
          <nav className="space-y-1">
            {sidebarItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleSectionChange(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${activeSection === item.id ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-secondary"}`}
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </button>
            ))}
            <hr className="my-3 border-border" />
            <Button
              variant="ghost"
              className="w-full justify-start text-muted-foreground"
              onClick={handleLogout}
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-4 md:p-6 lg:p-8 overflow-auto bg-gradient-to-br from-primary/5 to-secondary/5 min-h-screen">
          {activeSection === "dashboard" && (
            <div className="space-y-8 animate-fade-in">
              {/* Welcome Banner */}
              <div className="bg-gradient-to-r from-primary to-primary/80 rounded-2xl p-6 md:p-8 text-primary-foreground">
                <h1 className="font-display font-bold text-3xl md:text-4xl mb-2">
                  Welcome back, {currentUser?.name || "User"}! 👋
                </h1>
                <p className="text-primary-foreground/90 text-lg mb-4">
                  Ready to plan your next adventure? Check out your upcoming
                  trips and recent activity.
                </p>
                <Button variant="secondary" size="lg" asChild>
                  <Link to="/destinations">Explore Destinations</Link>
                </Button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {[
                  {
                    label: "Total Bookings",
                    value: "12",
                    icon: BookOpen,
                    color: "text-blue-500",
                  },
                  {
                    label: "Upcoming Trips",
                    value: "3",
                    icon: CalendarDays,
                    color: "text-green-500",
                  },
                  {
                    label: "Saved Hotels",
                    value: "8",
                    icon: Heart,
                    color: "text-red-500",
                  },
                ].map((s) => (
                  <div
                    key={s.label}
                    className="bg-card rounded-xl p-6 card-shadow hover:card-hover-shadow transition-shadow"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm text-muted-foreground font-medium">
                        {s.label}
                      </span>
                      <s.icon className={`w-6 h-6 ${s.color}`} />
                    </div>
                    <p className="text-3xl font-bold text-foreground">
                      {s.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-card rounded-xl p-6 card-shadow">
                  <h3 className="font-display font-semibold text-lg text-foreground mb-4 flex items-center gap-2">
                    <CalendarDays className="w-5 h-5 text-accent" />
                    Upcoming Bookings
                  </h3>
                  <div className="space-y-3">
                    {mockBookings.slice(0, 2).map((b) => (
                      <div
                        key={b.id}
                        className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg"
                      >
                        <div>
                          <p className="font-medium text-foreground">
                            {b.name}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {b.date}
                          </p>
                        </div>
                        <div className="text-right">
                          <span
                            className={`text-xs px-2 py-1 rounded-full ${b.status === "Confirmed" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}
                          >
                            {b.status}
                          </span>
                          <p className="text-sm font-semibold text-foreground mt-1">
                            ${b.amount}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <Button variant="outline" className="w-full mt-4" asChild>
                    <Link to="/bookings">View All Bookings</Link>
                  </Button>
                </div>

                <div className="bg-card rounded-xl p-6 card-shadow">
                  <h3 className="font-display font-semibold text-lg text-foreground mb-4 flex items-center gap-2">
                    <Search className="w-5 h-5 text-accent" />
                    Recent Searches
                  </h3>
                  <div className="space-y-2">
                    {["Dubai", "Flights to Paris", "Hotels in London"].map(
                      (s) => (
                        <div
                          key={s}
                          className="flex items-center gap-3 p-3 bg-secondary/50 rounded-lg hover:bg-secondary transition-colors cursor-pointer"
                        >
                          <Search className="w-4 h-4 text-muted-foreground" />
                          <span className="text-sm text-foreground">{s}</span>
                        </div>
                      ),
                    )}
                  </div>
                  <Button variant="outline" className="w-full mt-4" asChild>
                    <Link to="/">Search Again</Link>
                  </Button>
                </div>
              </div>
            </div>
          )}

          {activeSection === "bookings" && (
            <div className="space-y-6 animate-fade-in">
              <div className="bg-card rounded-xl p-6 card-shadow">
                <h2 className="font-display font-bold text-2xl text-foreground mb-4">
                  My Bookings
                </h2>
                <div className="flex flex-wrap gap-2 mb-6">
                  {["All", "Flights", "Hotels", "Cars"].map((f) => (
                    <Button
                      key={f}
                      variant={bookingFilter === f ? "default" : "outline"}
                      size="sm"
                      className="hover:bg-primary hover:text-primary-foreground transition-colors"
                      onClick={() => setBookingFilter(f)}
                    >
                      {f}
                    </Button>
                  ))}
                </div>
                <div className="space-y-4">
                  {mockBookings
                    .filter(
                      (b) =>
                        bookingFilter === "All" ||
                        b.type.toLowerCase() ===
                          bookingFilter.toLowerCase().slice(0, -1),
                    )
                    .map((b) => (
                      <div
                        key={b.id}
                        className="bg-secondary/50 rounded-xl p-5 hover:bg-secondary transition-colors"
                      >
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                              {b.type === "Hotel" ? (
                                <Hotel className="w-6 h-6 text-primary" />
                              ) : b.type === "Flight" ? (
                                <Plane className="w-6 h-6 text-primary" />
                              ) : (
                                <Car className="w-6 h-6 text-primary" />
                              )}
                            </div>
                            <div>
                              <p className="font-semibold text-foreground text-lg">
                                {b.name}
                              </p>
                              <p className="text-sm text-muted-foreground">
                                {b.id} · {b.type} · {b.date}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <span
                              className={`text-sm px-3 py-1 rounded-full font-medium ${b.status === "Confirmed" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}
                            >
                              {b.status}
                            </span>
                            <p className="font-bold text-foreground text-lg">
                              ${b.amount}
                            </p>
                            <Button
                              variant="outline"
                              size="sm"
                              className="hover:bg-primary hover:text-primary-foreground"
                            >
                              View Details
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          )}

          {activeSection === "saved" && (
            <div className="space-y-6 animate-fade-in">
              <div className="bg-card rounded-xl p-6 card-shadow">
                <h2 className="font-display font-bold text-2xl text-foreground mb-6">
                  Saved Trips
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {["Le Grand Paris, France", "Dubai Marina Resort"].map(
                    (name, index) => (
                      <div
                        key={name}
                        className="bg-secondary/50 rounded-xl p-5 hover:bg-secondary transition-colors cursor-pointer"
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center">
                            <Hotel className="w-8 h-8 text-primary" />
                          </div>
                          <div className="flex-1">
                            <p className="font-semibold text-foreground text-lg">
                              {name}
                            </p>
                            <div className="flex items-center gap-1 mt-1">
                              <Star className="w-4 h-4 text-accent fill-accent" />
                              <span className="text-sm text-muted-foreground">
                                4.{8 - index} • Saved recently
                              </span>
                            </div>
                          </div>
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full mt-4 hover:bg-primary hover:text-primary-foreground"
                        >
                          View Details
                        </Button>
                      </div>
                    ),
                  )}
                </div>
              </div>
            </div>
          )}

          {activeSection === "payments" && (
            <div className="space-y-4 animate-fade-in">
              <h2 className="font-display font-bold text-xl text-foreground">
                Payment History
              </h2>
              <div className="bg-card rounded-xl card-shadow overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-muted-foreground border-b border-border">
                      <th className="p-4">Date</th>
                      <th className="p-4">Booking</th>
                      <th className="p-4">Amount</th>
                      <th className="p-4">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockBookings.map((b) => (
                      <tr
                        key={b.id}
                        className="border-b border-border last:border-0"
                      >
                        <td className="p-4 text-muted-foreground">{b.date}</td>
                        <td className="p-4 font-medium text-foreground">
                          {b.name}
                        </td>
                        <td className="p-4 font-bold text-foreground">
                          ${b.amount}
                        </td>
                        <td className="p-4">
                          <span
                            className={`text-xs px-2 py-0.5 rounded-full ${b.status === "Confirmed" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}
                          >
                            {b.status === "Confirmed" ? "Paid" : "Refunded"}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeSection === "profile" && (
            <div className="space-y-8 animate-fade-in">
              <div className="bg-card rounded-xl p-6 card-shadow">
                <h2 className="font-display font-bold text-2xl text-foreground mb-6">
                  Profile Settings
                </h2>

                {/* Profile Picture Section */}
                <div className="flex items-center gap-6 mb-8">
                  <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
                    <User className="w-10 h-10 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">John Doe</h3>
                    <p className="text-sm text-muted-foreground">
                      john@example.com
                    </p>
                    <Button variant="outline" size="sm" className="mt-2">
                      Change Photo
                    </Button>
                  </div>
                </div>

                {/* Personal Information */}
                <div className="space-y-6">
                  <h3 className="font-semibold text-lg text-foreground">
                    Personal Information
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input placeholder="First Name" defaultValue="John" />
                    <Input placeholder="Last Name" defaultValue="Doe" />
                    <Input
                      type="email"
                      placeholder="Email"
                      defaultValue="john@example.com"
                    />
                    <Input
                      type="tel"
                      placeholder="Phone"
                      defaultValue="+1 555 123 4567"
                    />
                    <Input placeholder="Country" defaultValue="United States" />
                    <Input placeholder="City" defaultValue="New York" />
                  </div>
                </div>

                {/* Security */}
                <div className="space-y-6 mt-8">
                  <h3 className="font-semibold text-lg text-foreground">
                    Security
                  </h3>
                  <div className="space-y-4">
                    <Input type="password" placeholder="Current Password" />
                    <Input type="password" placeholder="New Password" />
                    <Input type="password" placeholder="Confirm New Password" />
                  </div>
                </div>

                {/* Preferences */}
                <div className="space-y-6 mt-8">
                  <h3 className="font-semibold text-lg text-foreground">
                    Preferences
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-foreground">
                        Email Notifications
                      </span>
                      <input
                        type="checkbox"
                        defaultChecked
                        className="rounded"
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-foreground">
                        SMS Updates
                      </span>
                      <input type="checkbox" className="rounded" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-foreground">
                        Newsletter
                      </span>
                      <input
                        type="checkbox"
                        defaultChecked
                        className="rounded"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex gap-4 mt-8">
                  <Button className="flex-1">Save Changes</Button>
                  <Button variant="outline" className="flex-1">
                    Cancel
                  </Button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
