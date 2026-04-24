import { Layout } from "@/components/layout/Layout";
import { useCart } from "@/hooks/useCart";
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "react-router-dom";
import { formatINR } from "@/lib/format";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";

const Cart = () => {
  const { items, subtotal, count, updateQty, removeItem, loading } = useCart();
  const nav = useNavigate();

  if (loading) return <Layout><div className="container py-20 text-center text-muted-foreground">Loading cart...</div></Layout>;

  if (count === 0) return (
    <Layout>
      <div className="container py-20 max-w-md text-center">
        <ShoppingBag className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
        <h1 className="font-display text-3xl mb-3">Your cart is empty</h1>
        <p className="text-muted-foreground mb-6">Discover our latest pieces and add them here.</p>
        <Link to="/shop"><Button className="tracking-luxe uppercase">Shop Now</Button></Link>
      </div>
    </Layout>
  );

  return (
    <Layout>
      <div className="container py-10">
        <h1 className="font-display text-3xl md:text-4xl mb-8">Your Cart ({count})</h1>
        <div className="grid lg:grid-cols-[1fr_360px] gap-8">
          <div className="space-y-4">
            {items.map(it => (
              <div key={it.product_id} className="flex gap-4 p-4 border border-border bg-card">
                <Link to={`/product/${it.slug}`} className="shrink-0">
                  <img src={it.image || "/placeholder.svg"} alt={it.name} className="w-24 h-24 md:w-28 md:h-28 object-cover bg-secondary" />
                </Link>
                <div className="flex-1 min-w-0">
                  <Link to={`/product/${it.slug}`} className="font-display text-lg hover:text-primary line-clamp-2">{it.name}</Link>
                  <p className="text-sm font-medium mt-1">{formatINR(it.price || 0)}</p>
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center border border-border">
                      <button onClick={() => updateQty(it.product_id, it.quantity - 1)} className="w-9 h-9 flex items-center justify-center hover:bg-secondary" aria-label="Decrease"><Minus className="h-3 w-3" /></button>
                      <span className="w-10 text-center text-sm">{it.quantity}</span>
                      <button onClick={() => updateQty(it.product_id, it.quantity + 1)} className="w-9 h-9 flex items-center justify-center hover:bg-secondary" aria-label="Increase"><Plus className="h-3 w-3" /></button>
                    </div>
                    <button onClick={() => removeItem(it.product_id)} className="text-muted-foreground hover:text-destructive p-2" aria-label="Remove"><Trash2 className="h-4 w-4" /></button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:sticky lg:top-24 self-start bg-card border border-border p-6 space-y-4">
            <h2 className="font-display text-xl">Order Summary</h2>
            <div className="flex justify-between text-sm"><span className="text-muted-foreground">Subtotal</span><span>{formatINR(subtotal)}</span></div>
            <div className="flex justify-between text-sm"><span className="text-muted-foreground">Shipping</span><span>{subtotal >= 999 ? "Free" : formatINR(99)}</span></div>
            <div className="border-t border-border pt-4 flex justify-between font-medium"><span>Total</span><span>{formatINR(subtotal + (subtotal >= 999 ? 0 : 99))}</span></div>
            <Button className="w-full tracking-luxe uppercase" size="lg" onClick={() => nav("/checkout")}>Proceed to Checkout</Button>
            <Link to="/shop" className="block text-center text-xs text-muted-foreground hover:text-primary">Continue shopping</Link>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Cart;
