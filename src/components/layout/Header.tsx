import { Link, NavLink } from "react-router-dom";
import { Search, Menu, X, ShieldCheck, ShoppingBag, Heart } from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useCart } from "@/hooks/useCart";
import { LogoText } from "@/components/Logo";
import { Button } from "@/components/ui/button";

const navItems = [
  { to: "/shop", label: "Shop All" },
  { to: "/shop?category=rings", label: "Rings" },
  { to: "/shop?category=necklaces", label: "Necklaces" },
  { to: "/shop?category=earrings", label: "Earrings" },
  { to: "/shop?category=bridal", label: "Bridal" },
];

export const Header = () => {
  const { isAdmin, user } = useAuth();
  const { count } = useCart();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-background/85 backdrop-blur-md border-b border-border">
      <div className="bg-primary text-primary-foreground text-xs text-center py-2 tracking-luxe uppercase">
        Free shipping across India · Hallmarked & certified
      </div>
      <div className="container flex items-center justify-between h-20">
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

        <Link to="/" className="flex-1 md:flex-none text-center md:text-left">
          <LogoText className="text-xl md:text-2xl" />
        </Link>

        <nav className="hidden md:flex items-center gap-8 mx-8">
          {navItems.map(n => (
            <NavLink key={n.to} to={n.to} className={({ isActive }) =>
              `text-sm tracking-wider uppercase transition-smooth hover:text-primary ${isActive ? "text-primary" : "text-foreground/80"}`
            }>{n.label}</NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-1 md:gap-2">
          <Link to="/shop" aria-label="Search"><Button variant="ghost" size="icon"><Search className="h-5 w-5" /></Button></Link>
          {user && (
            <Link to="/wishlist" aria-label="Wishlist"><Button variant="ghost" size="icon"><Heart className="h-5 w-5" /></Button></Link>
          )}
          <Link to="/cart" aria-label="Cart" className="relative">
            <Button variant="ghost" size="icon"><ShoppingBag className="h-5 w-5" /></Button>
            {count > 0 && (
              <span className="absolute top-0 right-0 bg-primary text-primary-foreground text-[10px] min-w-5 h-5 rounded-full flex items-center justify-center px-1 font-medium">{count}</span>
            )}
          </Link>
          {isAdmin && (
            <Link to="/admin" aria-label="Admin">
              <Button variant="ghost" size="icon"><ShieldCheck className="h-5 w-5" /></Button>
            </Link>
          )}
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-border bg-background animate-fade-in">
          <nav className="container py-4 flex flex-col gap-3">
            {navItems.map(n => (
              <NavLink key={n.to} to={n.to} onClick={() => setOpen(false)} className="text-sm uppercase tracking-wider py-2">{n.label}</NavLink>
            ))}
            {isAdmin && <NavLink to="/admin" onClick={() => setOpen(false)} className="text-sm uppercase tracking-wider py-2 text-primary">Admin</NavLink>}
          </nav>
        </div>
      )}
    </header>
  );
};
