import { ReactNode } from "react";
import { Navigate, NavLink, Outlet } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { LogoText } from "@/components/Logo";
import { LayoutDashboard, Package, ShoppingCart, Tag, Image, Users, Ticket, ArrowLeft, Settings, Loader2 } from "lucide-react";

const links = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/admin/products", label: "Products", icon: Package },
  { to: "/admin/orders", label: "Orders", icon: ShoppingCart },
  { to: "/admin/categories", label: "Categories", icon: Tag },
  { to: "/admin/banners", label: "Banners", icon: Image },
  { to: "/admin/coupons", label: "Coupons", icon: Ticket },
  { to: "/admin/customers", label: "Customers", icon: Users },
  { to: "/admin/settings", label: "Settings", icon: Settings },
];

export const AdminLayout = ({ children }: { children?: ReactNode }) => {
  const { user, isAdmin, loading } = useAuth();
  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-secondary/30">
      <Loader2 className="h-8 w-8 animate-spin text-primary" />
    </div>
  );
  if (!user) return <Navigate to="/auth" replace />;
  if (!isAdmin) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="font-display text-3xl mb-3">Admin access required</h1>
        <p className="text-muted-foreground mb-4">Your account does not have admin privileges.</p>
        <NavLink to="/" className="text-primary hover:underline">← Back to store</NavLink>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-secondary/30">
      <aside className="w-60 bg-foreground text-background flex flex-col">
        <div className="p-5 border-b border-background/10">
          <LogoText className="text-background text-lg" />
          <p className="text-[10px] uppercase tracking-luxe text-primary-glow mt-1">Admin Panel</p>
        </div>
        <nav className="flex-1 p-3 space-y-1">
          {links.map(l => (
            <NavLink key={l.to} to={l.to} end={l.end} className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 text-sm rounded-sm transition-smooth ${isActive ? "bg-primary text-primary-foreground" : "text-background/80 hover:bg-background/10"}`
            }><l.icon className="h-4 w-4" />{l.label}</NavLink>
          ))}
        </nav>
        <NavLink to="/" className="p-4 text-xs text-background/60 hover:text-primary-glow flex items-center gap-2 border-t border-background/10">
          <ArrowLeft className="h-3 w-3" /> Back to Store
        </NavLink>
      </aside>
      <main className="flex-1 p-8 overflow-x-auto">{children || <Outlet />}</main>
    </div>
  );
};
