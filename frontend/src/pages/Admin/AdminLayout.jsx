import { Link, NavLink, Outlet, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  MessageSquare,
  Settings,
  LogOut,
  ExternalLink,
} from "lucide-react";

const LINKS = [
  { to: "/admin", label: "Overview", icon: LayoutDashboard, end: true },
  { to: "/admin/products", label: "Products", icon: Package },
  { to: "/admin/orders", label: "Orders", icon: ShoppingBag },
  { to: "/admin/testimonials", label: "Testimonials", icon: MessageSquare },
  { to: "/admin/content", label: "Site Content", icon: Settings },
];

export default function AdminLayout() {
  const { user, loading, logout } = useAuth();
  const navigate = useNavigate();

  // Prevent flicker while checking auth
  if (loading) return null;

  // Block non-admin users
  if (!user || user.role !== "admin") {
    return <Navigate to="/admin/login" replace />;
  }

  const handleLogout = async () => {
    await logout();
    navigate("/admin/login");
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] min-h-screen bg-bg-site">
      <aside className="border-r border-border bg-card flex flex-col">
        <div className="p-6 border-b border-border">
          <h2 className="text-2xl font-display text-primary m-0">ProBites</h2>
          <p className="text-[10px] tracking-[0.3em] uppercase text-muted-fg mt-1">Admin Control</p>
        </div>

        <nav className="flex-1 p-4 flex flex-col gap-1">
          {LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-sm text-sm transition-colors duration-200 ${
                  isActive ? "bg-primary text-primary-fg" : "text-fg-site/70 hover:bg-secondary"
                }`
              }
            >
              <l.icon size={16} strokeWidth={1.5} />
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-border flex flex-col gap-2">
          <Link to="/" className="flex items-center gap-3 px-4 py-2 text-[11px] tracking-[0.2em] uppercase text-muted-fg hover:text-primary transition-colors w-full text-left">
            <ExternalLink size={14} strokeWidth={1.5} /> View site
          </Link>

          <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-2 text-[11px] tracking-[0.2em] uppercase text-muted-fg hover:text-destructive transition-colors w-full text-left">
            <LogOut size={14} strokeWidth={1.5} /> Sign out
          </button>
        </div>
      </aside>

      <main className="p-8 lg:p-12 overflow-x-hidden">
        <Outlet />
      </main>
    </div>
  );
}
