import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

const AdminCustomers = () => {
  const [orders, setOrders] = useState<any[]>([]);
  useEffect(() => {
    supabase.from("orders").select("user_id,customer_email,customer_phone,total,created_at").order("created_at", { ascending: false }).then(({ data }) => {
      const map = new Map();
      (data || []).forEach((o: any) => {
        const key = o.user_id || o.customer_email;
        if (!map.has(key)) map.set(key, { email: o.customer_email, phone: o.customer_phone, orders: 0, spent: 0, last: o.created_at });
        const m = map.get(key); m.orders++; m.spent += Number(o.total);
      });
      setOrders(Array.from(map.values()));
    });
  }, []);

  return (
    <div>
      <h1 className="font-display text-3xl mb-6">Customers</h1>
      <div className="bg-card border border-border">
        <table className="w-full text-sm">
          <thead className="bg-secondary/50 text-xs uppercase tracking-wider">
            <tr><th className="text-left p-3">Email</th><th className="text-left p-3">Phone</th><th className="text-right p-3">Orders</th><th className="text-right p-3">Spent</th><th className="text-left p-3">Last Order</th></tr>
          </thead>
          <tbody>
            {orders.map((c, i) => (
              <tr key={i} className="border-t border-border">
                <td className="p-3">{c.email}</td><td className="p-3 text-muted-foreground">{c.phone || "—"}</td>
                <td className="p-3 text-right">{c.orders}</td>
                <td className="p-3 text-right font-medium">₹{c.spent.toLocaleString("en-IN")}</td>
                <td className="p-3 text-muted-foreground">{new Date(c.last).toLocaleDateString()}</td>
              </tr>
            ))}
            {orders.length === 0 && <tr><td colSpan={5} className="p-8 text-center text-muted-foreground">No customers yet</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminCustomers;
