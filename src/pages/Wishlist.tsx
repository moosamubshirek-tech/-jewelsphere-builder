import { Layout } from "@/components/layout/Layout";
import { useEffect, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useWishlist } from "@/hooks/useWishlist";
import { useCart } from "@/hooks/useCart";
import { supabase } from "@/integrations/supabase/client";
import { Link, Navigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { formatINR } from "@/lib/format";
import { Heart, Trash2 } from "lucide-react";

const Wishlist = () => {
  const { user, loading: authLoading } = useAuth();
  const { ids, toggle } = useWishlist();
  const { addItem } = useCart();
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    const arr = Array.from(ids);
    if (!arr.length) { setProducts([]); setLoading(false); return; }
    supabase.from("products").select("id,slug,name,price,images,metal,stock").in("id", arr).then(({ data }) => {
      setProducts(data || []);
      setLoading(false);
    });
  }, [ids, user]);

  if (authLoading) return null;
  if (!user) return <Navigate to="/auth" replace />;

  return (
    <Layout>
      <div className="container py-10">
        <h1 className="font-display text-3xl md:text-4xl mb-8">My Wishlist</h1>
        {loading ? <p className="text-muted-foreground">Loading...</p> :
          products.length === 0 ? (
            <div className="text-center py-16">
              <Heart className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground mb-4">Your wishlist is empty.</p>
              <Link to="/shop"><Button>Discover Pieces</Button></Link>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map(p => (
                <div key={p.id} className="border border-border bg-card overflow-hidden">
                  <Link to={`/product/${p.slug}`}>
                    <img src={p.images?.[0] || "/placeholder.svg"} alt={p.name} className="w-full aspect-square object-cover" />
                  </Link>
                  <div className="p-4">
                    <Link to={`/product/${p.slug}`} className="font-display text-lg hover:text-primary">{p.name}</Link>
                    <p className="text-sm font-medium mt-1">{formatINR(p.price)}</p>
                    <div className="flex gap-2 mt-3">
                      <Button size="sm" className="flex-1 tracking-luxe uppercase text-xs" onClick={() => addItem(p.id)}>Add to Cart</Button>
                      <Button size="sm" variant="outline" onClick={() => toggle(p.id)} aria-label="Remove"><Trash2 className="h-4 w-4" /></Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
      </div>
    </Layout>
  );
};

export default Wishlist;
