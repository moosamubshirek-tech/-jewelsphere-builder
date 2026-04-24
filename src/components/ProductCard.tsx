import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { formatINR } from "@/lib/format";
import { useWishlist } from "@/hooks/useWishlist";
import { cn } from "@/lib/utils";

export type ProductCardProps = {
  id: string;
  slug: string;
  name: string;
  price: number;
  compare_price?: number | null;
  images: string[];
  metal?: string | null;
  is_new_arrival?: boolean;
  is_bestseller?: boolean;
};

export const ProductCard = (p: ProductCardProps) => {
  const img = p.images?.[0] || "/placeholder.svg";
  const discount = p.compare_price && p.compare_price > p.price
    ? Math.round((1 - p.price / p.compare_price) * 100) : 0;
  const { isWished, toggle } = useWishlist();
  const wished = isWished(p.id);

  return (
    <div className="group">
      <Link to={`/product/${p.slug}`} className="block relative overflow-hidden bg-secondary aspect-square">
        <img src={img} alt={p.name} loading="lazy" className="w-full h-full object-cover transition-smooth group-hover:scale-105" />
        {discount > 0 && (
          <span className="absolute top-3 left-3 bg-primary text-primary-foreground text-[10px] tracking-luxe uppercase px-2 py-1">−{discount}%</span>
        )}
        {p.is_new_arrival && !discount && (
          <span className="absolute top-3 left-3 bg-foreground text-background text-[10px] tracking-luxe uppercase px-2 py-1">New</span>
        )}
        <button
          onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggle(p.id); }}
          aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
          className="absolute top-3 right-3 bg-background/90 p-2 md:opacity-0 md:group-hover:opacity-100 transition-smooth hover:bg-background"
        >
          <Heart className={cn("h-4 w-4", wished && "fill-primary text-primary")} />
        </button>
      </Link>
      <div className="pt-4 text-center">
        {p.metal && <p className="text-[10px] uppercase tracking-luxe text-muted-foreground mb-1">{p.metal}</p>}
        <Link to={`/product/${p.slug}`} className="font-display text-lg hover:text-primary transition-smooth">{p.name}</Link>
        <div className="mt-1 flex items-center justify-center gap-2 text-sm">
          <span className="font-medium">{formatINR(p.price)}</span>
          {p.compare_price && p.compare_price > p.price && (
            <span className="text-muted-foreground line-through text-xs">{formatINR(p.compare_price)}</span>
          )}
        </div>
      </div>
    </div>
  );
};
