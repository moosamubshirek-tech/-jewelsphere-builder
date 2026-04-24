import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { formatINR } from "@/lib/format";
import { Package, ShoppingCart, IndianRupee, AlertTriangle } from "lucide-react";
import { Link } from "react-router-dom";

const Stat = ({ icon: Icon, label, value, color = "primary" }: any) => (
  <div className="bg-card border border-border p-5">
    <div className="flex items-center justify-between">
      <p className="text-xs uppercase tracking-wider text-muted-foreground">{label}</p>
      <Icon className={`h-4 w-4 text-${color}`} />
    </div>
    <p className="font-display text-3xl mt-3">{value}</p>
  </div>
);

const AdminDashboard = () => {
  const [stats, setStats] = useState({ orders: 0, revenue: 0, products: 0, lowStock: 0 });
  const [recentOrders, setRecentOrders] = useState<any[]>([]);
  const [lowStockProducts, setLowStockProducts] = useState<any[]>([]);

  useEffect(() => {
    (async () => {
      const [{ count: oCount }, { data: orders }, { count: pCount }, { data: lowStock }] = await Promise.all([
        supabase.from("orders").select("*", { count: "exact", head: true }),
        supabase.from("orders").select("id,order_number,total,status,created_at,customer_email").order("created_at", { ascending: false }).limit(5),
        supabase.from("products").select("*", { count: "exact", head: true }),
        supabase.from("products").select("id,name,stock,low_stock_threshold").lte("stock", 5).limit(5),
      ]);
      const { data: paidOrders } = await supabase.from("orders").select("total").in("status", ["paid","processing","shipped","delivered"]);
      const revenue = (paidOrders || []).reduce((s, o) => s + Number(o.total), 0);
      setStats({ orders: oCount || 0, revenue, products: pCount || 0, lowStock: lowStock?.length || 0 });
      setRecentOrders(orders || []);
      setLowStockProducts(lowStock || []);
    })();
  }, []);

  return (
    <div>
      <h1 className="font-display text-3xl mb-6">Dashboard</h1>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Stat icon={IndianRupee} label="Revenue" value={formatINR(stats.revenue)} />
        <Stat icon={ShoppingCart} label="Orders" value={stats.orders} />
        <Stat icon={Package} label="Products" value={stats.products} />
        <Stat icon={AlertTriangle} label="Low Stock" value={stats.lowStock} color="destructive" />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-card border border-border p-5">
          <h2 className="font-display text-xl mb-4">Recent Orders</h2>
          {recentOrders.length === 0 ? <p className="text-sm text-muted-foreground">No orders yet</p> : (
            <ul className="space-y-2 text-sm">
              {recentOrders.map(o => (
                <li key={o.id} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                  <Link to={`/admin/orders`} className="text-primary hover:underline">{o.order_number}</Link>
                  <span className="text-muted-foreground text-xs">{o.customer_email}</span>
                  <span className="font-medium">{formatINR(o.total)}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="bg-card border border-border p-5">
          <h2 className="font-display text-xl mb-4">Low Stock Alerts</h2>
          {lowStockProducts.length === 0 ? <p className="text-sm text-muted-foreground">All products well stocked</p> : (
            <ul className="space-y-2 text-sm">
              {lowStockProducts.map(p => (
                <li key={p.id} className="flex justify-between py-2 border-b border-border last:border-0">
                  <span>{p.name}</span>
                  <span className="text-destructive font-medium">{p.stock} left</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
