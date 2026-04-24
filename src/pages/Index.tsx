import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { ProductCard, ProductCardProps } from "@/components/ProductCard";
import { ArrowRight, Truck, ShieldCheck, RotateCw, Sparkles } from "lucide-react";

type Banner = { id: string; title: string; subtitle: string | null; image_url: string; cta_label: string | null; cta_link: string | null };
type Category = { id: string; name: string; slug: string; image_url: string | null };

const Index = () => {
  const [banners, setBanners] = useState<Banner[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [featured, setFeatured] = useState<ProductCardProps[]>([]);
  const [newArrivals, setNewArrivals] = useState<ProductCardProps[]>([]);

  useEffect(() => {
    (async () => {
      const [b, c, f, n] = await Promise.all([
        supabase.from("homepage_banners").select("*").eq("is_active", true).order("display_order"),
        supabase.from("categories").select("id,name,slug,image_url").order("display_order"),
        supabase.from("products").select("id,slug,name,price,compare_price,images,metal,is_new_arrival,is_bestseller").eq("is_featured", true).limit(8),
        supabase.from("products").select("id,slug,name,price,compare_price,images,metal,is_new_arrival,is_bestseller").eq("is_new_arrival", true).limit(8),
      ]);
      setBanners((b.data as any) || []);
      setCategories((c.data as any) || []);
      setFeatured((f.data as any) || []);
      setNewArrivals((n.data as any) || []);
    })();
  }, []);

  const hero = banners[0];

  return (
    <Layout>
      <section className="relative h-[70vh] min-h-[500px] overflow-hidden">
        {hero && <img src={hero.image_url} alt={hero.title} className="absolute inset-0 w-full h-full object-cover" />}
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/30 via-foreground/20 to-foreground/60" />
        <div className="relative h-full container flex items-end pb-16 md:pb-24">
          <div className="max-w-2xl text-background animate-fade-in">
            <p className="text-xs tracking-luxe uppercase text-primary-glow mb-4">JewelSphere · New Edit</p>
            <h1 className="font-display text-5xl md:text-7xl leading-tight mb-6">{hero?.title || "Crafted for the Extraordinary"}</h1>
            <p className="text-base md:text-lg text-background/90 mb-8 max-w-md">{hero?.subtitle}</p>
            <Button asChild size="lg" className="bg-background text-foreground hover:bg-primary hover:text-primary-foreground tracking-luxe uppercase">
              <Link to={hero?.cta_link || "/shop"}>{hero?.cta_label || "Shop Collection"} <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-secondary/50">
        <div className="container grid grid-cols-2 md:grid-cols-4 gap-6 py-8 text-center">
          {[
            { icon: Truck, label: "Free Shipping", sub: "Pan-India delivery" },
            { icon: ShieldCheck, label: "Hallmarked", sub: "BIS certified" },
            { icon: RotateCw, label: "15-Day Returns", sub: "Easy & free" },
            { icon: Sparkles, label: "Lifetime Care", sub: "Cleaning & polishing" },
          ].map((t, i) => (
            <div key={i} className="flex flex-col items-center gap-1">
              <t.icon className="h-6 w-6 text-primary mb-1" />
              <p className="text-sm font-medium">{t.label}</p>
              <p className="text-xs text-muted-foreground">{t.sub}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container py-20">
        <div className="text-center mb-12">
          <p className="text-xs tracking-luxe uppercase text-primary mb-2">Shop by Category</p>
          <h2 className="font-display text-4xl md:text-5xl">Find Your Forever Piece</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-6">
          {categories.map(c => (
            <Link key={c.id} to={`/shop?category=${c.slug}`} className="group block text-center">
              <div className="aspect-square overflow-hidden bg-secondary mb-3">
                <img src={c.image_url || "/placeholder.svg"} alt={c.name} className="w-full h-full object-cover transition-smooth group-hover:scale-105" />
              </div>
              <h3 className="font-display text-lg group-hover:text-primary transition-smooth">{c.name}</h3>
            </Link>
          ))}
        </div>
      </section>

      <section className="container py-10">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-xs tracking-luxe uppercase text-primary mb-2">Curated Edit</p>
            <h2 className="font-display text-4xl md:text-5xl">Featured Pieces</h2>
          </div>
          <Link to="/shop" className="text-sm tracking-wider uppercase hover:text-primary hidden md:flex items-center gap-1">View All <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10 md:gap-x-6">
          {featured.map(p => <ProductCard key={p.id} {...p} />)}
        </div>
      </section>

      {banners[1] && (
        <section className="container py-20">
          <div className="grid md:grid-cols-2 items-center bg-gradient-luxe overflow-hidden">
            <div className="aspect-[4/3]"><img src={banners[1].image_url} alt={banners[1].title} className="w-full h-full object-cover" /></div>
            <div className="p-10 md:p-16">
              <h2 className="font-display text-4xl md:text-5xl mb-4">{banners[1].title}</h2>
              <p className="text-muted-foreground mb-6">{banners[1].subtitle}</p>
              <Button asChild className="tracking-luxe uppercase">
                <Link to={banners[1].cta_link || "/shop"}>{banners[1].cta_label || "Explore"}</Link>
              </Button>
            </div>
          </div>
        </section>
      )}

      <section className="container py-10">
        <div className="text-center mb-10">
          <p className="text-xs tracking-luxe uppercase text-primary mb-2">Just Landed</p>
          <h2 className="font-display text-4xl md:text-5xl">New Arrivals</h2>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10 md:gap-x-6">
          {newArrivals.map(p => <ProductCard key={p.id} {...p} />)}
        </div>
      </section>

      <section className="bg-secondary/40 py-20 mt-10">
        <div className="container max-w-3xl text-center">
          <p className="text-xs tracking-luxe uppercase text-primary mb-3">Our Story</p>
          <h2 className="font-display text-4xl md:text-5xl mb-6">Heritage. Craft. You.</h2>
          <p className="text-muted-foreground leading-relaxed">
            Every JewelSphere piece is born from the hands of master karigars who blend centuries-old techniques with contemporary design. From sourcing certified diamonds to the final polish, every step honours the woman who will wear it.
          </p>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
