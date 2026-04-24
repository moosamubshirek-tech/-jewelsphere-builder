import { Layout } from "@/components/layout/Layout";
import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { formatINR } from "@/lib/format";
import { Truck, ShieldCheck, RotateCw, ShoppingBag, Heart, Zap } from "lucide-react";
import { ProductCard, ProductCardProps } from "@/components/ProductCard";
import { useCart } from "@/hooks/useCart";
import { useWishlist } from "@/hooks/useWishlist";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

type Product = {
  id: string; slug: string; name: string; description: string; short_description: string;
  price: number; compare_price: number | null; sku: string; metal: string; stone: string;
  weight_grams: number; purity: string; stock: number; images: string[]; category_id: string;
};

const ProductDetail = () => {
  const { slug } = useParams();
  const nav = useNavigate();
  const { addItem } = useCart();
  const { isWished, toggle } = useWishlist();
  const [product, setProduct] = useState<Product | null>(null);
  const [activeImg, setActiveImg] = useState(0);
  const [related, setRelated] = useState<ProductCardProps[]>([]);
  const [adding, setAdding] = useState(false);

  const handleAddToCart = async () => {
    if (!product) return;
    setAdding(true);
    await addItem(product.id, 1);
    setAdding(false);
    toast.success("Added to cart");
  };

  const handleBuyNow = async () => {
    if (!product) return;
    await addItem(product.id, 1);
    nav("/checkout");
  };

  useEffect(() => {
    if (!slug) return;
    (async () => {
      const { data } = await supabase.from("products").select("*").eq("slug", slug).maybeSingle();
      setProduct(data as any);
      if (data?.category_id) {
        const { data: rel } = await supabase.from("products").select("id,slug,name,price,compare_price,images,metal,is_new_arrival,is_bestseller").eq("category_id", data.category_id).neq("id", data.id).limit(4);
        setRelated((rel as any) || []);
      }
    })();
  }, [slug]);

  if (!product) return <Layout><div className="container py-20 text-center text-muted-foreground">Loading...</div></Layout>;

  const discount = product.compare_price && product.compare_price > product.price
    ? Math.round((1 - product.price / product.compare_price) * 100) : 0;

  return (
    <Layout>
      <div className="container py-10">
        <nav className="text-xs text-muted-foreground mb-6">
          <Link to="/" className="hover:text-primary">Home</Link> / <Link to="/shop" className="hover:text-primary">Shop</Link> / <span className="text-foreground">{product.name}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-10">
          <div>
            <div className="aspect-square bg-secondary overflow-hidden mb-4">
              <img src={product.images?.[activeImg] || "/placeholder.svg"} alt={product.name} className="w-full h-full object-cover" />
            </div>
            {product.images?.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((img, i) => (
                  <button key={i} onClick={() => setActiveImg(i)} className={`w-20 h-20 bg-secondary overflow-hidden border-2 ${i === activeImg ? "border-primary" : "border-transparent"}`}>
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div>
            <p className="text-xs tracking-luxe uppercase text-primary mb-2">{product.metal}</p>
            <h1 className="font-display text-4xl mb-3">{product.name}</h1>
            <div className="flex items-center gap-3 mb-6">
              <span className="text-3xl font-medium">{formatINR(product.price)}</span>
              {product.compare_price && product.compare_price > product.price && (
                <>
                  <span className="text-muted-foreground line-through">{formatINR(product.compare_price)}</span>
                  <span className="bg-primary/10 text-primary text-xs px-2 py-1 tracking-wider">SAVE {discount}%</span>
                </>
              )}
            </div>
            <p className="text-muted-foreground leading-relaxed mb-6">{product.description}</p>

            <dl className="grid grid-cols-2 gap-3 text-sm mb-8 pb-8 border-b border-border">
              {product.metal && <><dt className="text-muted-foreground">Metal</dt><dd>{product.metal}</dd></>}
              {product.purity && <><dt className="text-muted-foreground">Purity</dt><dd>{product.purity}</dd></>}
              {product.stone && <><dt className="text-muted-foreground">Stone</dt><dd>{product.stone}</dd></>}
              {product.weight_grams && <><dt className="text-muted-foreground">Weight</dt><dd>{product.weight_grams} g</dd></>}
              {product.sku && <><dt className="text-muted-foreground">SKU</dt><dd>{product.sku}</dd></>}
            </dl>

            <div className="grid grid-cols-2 gap-3 mb-3">
              <Button size="lg" variant="outline" className="tracking-luxe uppercase" disabled={adding || product.stock === 0} onClick={handleAddToCart}>
                <ShoppingBag className="h-4 w-4 mr-2" /> Add to Cart
              </Button>
              <Button size="lg" className="tracking-luxe uppercase" disabled={product.stock === 0} onClick={handleBuyNow}>
                <Zap className="h-4 w-4 mr-2" /> Buy Now
              </Button>
            </div>
            <Button variant="ghost" className="w-full tracking-luxe uppercase mb-6" onClick={() => toggle(product.id)}>
              <Heart className={cn("h-4 w-4 mr-2", isWished(product.id) && "fill-primary text-primary")} />
              {isWished(product.id) ? "In Wishlist" : "Add to Wishlist"}
            </Button>
            {product.stock === 0 && <p className="text-destructive text-sm text-center mb-4">Currently sold out</p>}

            <div className="space-y-3 text-sm">
              {[
                { icon: Truck, t: "Free shipping across India" },
                { icon: ShieldCheck, t: "BIS hallmarked & certified" },
                { icon: RotateCw, t: "15-day easy returns" },
              ].map((b, i) => (
                <div key={i} className="flex items-center gap-3"><b.icon className="h-4 w-4 text-primary" /><span>{b.t}</span></div>
              ))}
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <section className="mt-20">
            <h2 className="font-display text-3xl mb-8 text-center">You May Also Love</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-10 md:gap-x-6">
              {related.map(p => <ProductCard key={p.id} {...p} />)}
            </div>
          </section>
        )}
      </div>
    </Layout>
  );
};

export default ProductDetail;
