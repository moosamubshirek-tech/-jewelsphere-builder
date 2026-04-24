import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { formatINR } from "@/lib/format";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { toast } from "sonner";

const statuses = ["pending","paid","processing","shipped","delivered","cancelled","refunded"];

const AdminOrders = () => {
  const [orders, setOrders] = useState<any[]>([]);
  const [selected, setSelected] = useState<any>(null);
  const [items, setItems] = useState<any[]>([]);

  const load = async () => {
    const { data } = await supabase.from("orders").select("*").order("created_at", { ascending: false });
    setOrders(data || []);
  };

  useEffect(() => { load(); }, []);

  const updateStatus = async (id: string, status: string) => {
    const { error } = await supabase.from("orders").update({ status }).eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Updated"); load();
  };

  const openOrder = async (o: any) => {
    setSelected(o);
    const { data } = await supabase.from("order_items").select("*").eq("order_id", o.id);
    setItems(data || []);
  };

  return (
    <div>
      <h1 className="font-display text-3xl mb-6">Orders</h1>
      <div className="bg-card border border-border overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-secondary/50 text-xs uppercase tracking-wider">
            <tr>
              <th className="text-left p-3">Order #</th><th className="text-left p-3">Date</th>
              <th className="text-left p-3">Customer</th><th className="text-right p-3">Total</th>
              <th className="text-left p-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(o => (
              <tr key={o.id} className="border-t border-border hover:bg-secondary/20 cursor-pointer">
                <td className="p-3 text-primary hover:underline" onClick={() => openOrder(o)}>{o.order_number}</td>
                <td className="p-3 text-muted-foreground" onClick={() => openOrder(o)}>{new Date(o.created_at).toLocaleDateString()}</td>
                <td className="p-3" onClick={() => openOrder(o)}>{o.customer_email}</td>
                <td className="p-3 text-right" onClick={() => openOrder(o)}>{formatINR(o.total)}</td>
                <td className="p-3">
                  <Select value={o.status} onValueChange={(v) => updateStatus(o.id, v)}>
                    <SelectTrigger className="w-36 h-8"><SelectValue /></SelectTrigger>
                    <SelectContent>{statuses.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
                  </Select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Dialog open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader><DialogTitle>Order {selected?.order_number}</DialogTitle></DialogHeader>
          {selected && (
            <div className="space-y-4 text-sm">
              <div>
                <h3 className="text-xs uppercase tracking-luxe mb-2">Items</h3>
                {items.map(i => (
                  <div key={i.id} className="flex justify-between py-2 border-b border-border">
                    <span>{i.product_name} × {i.quantity}</span><span>{formatINR(i.subtotal)}</span>
                  </div>
                ))}
                <div className="flex justify-between font-medium pt-2"><span>Total</span><span>{formatINR(selected.total)}</span></div>
              </div>
              <div>
                <h3 className="text-xs uppercase tracking-luxe mb-2">Shipping Address</h3>
                <p>{selected.shipping_address.full_name}<br />
                  {selected.shipping_address.line1}, {selected.shipping_address.city}, {selected.shipping_address.state} {selected.shipping_address.pincode}<br />
                  {selected.shipping_address.phone}
                </p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminOrders;
