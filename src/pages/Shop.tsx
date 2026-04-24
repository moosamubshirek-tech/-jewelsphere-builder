import { Layout } from "@/components/layout/Layout";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { ProductCard, ProductCardProps } from "@/components/ProductCard";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";

type Category = { id: string; name: string; slug: string };

const Shop = () => {
  const [params, setParams] = useSearchParams();
  const [products, setProducts] = useState<ProductCardProps[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  const category = params.get("category") || "";
  const stone = params.get("stone") || "";
  const sort = params.get("sort") || "newest";
  const search = params.get("q") || "";

  useEffect(() => {
    supabase.from("categories").select("id,name,slug").order("display_order").then(({ data }) => setCategories((data as any) || []));
  }, []);

  useEffect(() => {
    (async () => {
      setLoading(true);
      let query = supabase.from("products").select("id,slug,name,price,compare_price,images,metal,is_new_arrival,is_bestseller,categories!inner(slug)").eq("is_active", true);
      if (category) query = query.eq("categories.slug", category);
      if (stone) query = query.ilike("stone", `%${stone}%`);
      if (search) query = query.ilike("name", `%${search}%`);
      if (sort === "price-asc") query = query.order("price", { ascending: true });
      else if (sort === "price-desc") query = query.order("price", { ascending: false });
      else query = query.order("created_at", { ascending: false });
      const { data } = await query;
      setProducts((data as any) || []);
      setLoading(false);
    })();
  }, [category, stone, sort, search]);

  const updateParam = (key: string, val: string) => {
    const next = new URLSearchParams(params);
    if (val) next.set(key, val); else next.delete(key);
    setParams(next);
  };

  return (
    <Layout>
      <div className="bg-secondary/40 py-12">
        <div className="container text-center">
          <p className="text-xs tracking-luxe uppercase text-primary mb-2">Collection</p>
          <h1 className="font-display text-4xl md:text-5xl capitalize">
            {category || "All Jewellery"}
          </h1>
        </div>
      </div>

      <div className="container py-10">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters */}
          <aside className="lg:w-64 flex-shrink-0 space-y-6">
            <div>
              <h3 className="text-xs tracking-luxe uppercase mb-3">Search</h3>
              <Input placeholder="Search jewellery..." defaultValue={search} onBlur={(e) => updateParam("q", e.target.value)} />
            </div>
            <div>
              <h3 className="text-xs tracking-luxe uppercase mb-3">Category</h3>
              <ul className="space-y-2 text-sm">
                <li><button onClick={() => updateParam("category","")} className={`hover:text-primary ${!category && "text-primary font-medium"}`}>All</button></li>
                {categories.map(c => (
                  <li key={c.id}><button onClick={() => updateParam("category", c.slug)} className={`hover:text-primary ${category === c.slug && "text-primary font-medium"}`}>{c.name}</button></li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xs tracking-luxe uppercase mb-3">Stone</h3>
              <ul className="space-y-2 text-sm">
                {["", "Diamond", "Pearl", "Emerald", "Sapphire", "Polki", "Kundan"].map(s => (
                  <li key={s}><button onClick={() => updateParam("stone", s.toLowerCase())} className={`hover:text-primary ${stone === s.toLowerCase() && "text-primary font-medium"}`}>{s || "All"}</button></li>
                ))}
              </ul>
            </div>
          </aside>

          {/* Grid */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-border">
              <p className="text-sm text-muted-foreground">{products.length} products</p>
              <Select value={sort} onValueChange={(v) => updateParam("sort", v)}>
                <SelectTrigger className="w-44"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="newest">Newest</SelectItem>
                  <SelectItem value="price-asc">Price: Low to High</SelectItem>
                  <SelectItem value="price-desc">Price: High to Low</SelectItem>
                </SelectContent>
              </Select>
            </div>
            {loading ? (
              <p className="text-center text-muted-foreground py-20">Loading...</p>
            ) : products.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-muted-foreground mb-4">No products found.</p>
                <Button variant="outline" onClick={() => setParams({})}>Clear filters</Button>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-10 md:gap-x-6">
                {products.map(p => <ProductCard key={p.id} {...p} />)}
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Shop;
