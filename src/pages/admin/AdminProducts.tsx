import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { formatINR } from "@/lib/format";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { ImageUploader } from "@/components/admin/ImageUploader";

const empty = {
  id: "", name: "", slug: "", description: "", short_description: "",
  price: 0, compare_price: 0, sku: "", metal: "", stone: "", weight_grams: 0,
  purity: "", stock: 0, images: [] as string[], category_id: "",
  is_featured: false, is_active: true, is_new_arrival: false, is_bestseller: false,
};

const AdminProducts = () => {
  const [products, setProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [editing, setEditing] = useState<any>(null);
  const [open, setOpen] = useState(false);

  const load = async () => {
    const { data } = await supabase.from("products").select("*, categories(name)").order("created_at", { ascending: false });
    setProducts(data || []);
  };

  useEffect(() => {
    load();
    supabase.from("categories").select("id,name").then(({ data }) => setCategories(data || []));
  }, []);

  const openNew = () => { setEditing({ ...empty, images: [] }); setOpen(true); };
  const openEdit = (p: any) => { setEditing({ ...p, images: p.images || [] }); setOpen(true); };

  const save = async () => {
    if (!editing.name || !editing.slug || !editing.price) return toast.error("Name, slug and price required");
    const payload: any = {
      ...editing,
      images: Array.isArray(editing.images) ? editing.images : [],
      price: Number(editing.price),
      compare_price: editing.compare_price ? Number(editing.compare_price) : null,
      weight_grams: editing.weight_grams ? Number(editing.weight_grams) : null,
      stock: parseInt(editing.stock) || 0,
      category_id: editing.category_id || null,
    };
    const { id, ...data } = payload;
    const { error } = id
      ? await supabase.from("products").update(data).eq("id", id)
      : await supabase.from("products").insert(data);
    if (error) return toast.error(error.message);
    toast.success("Saved");
    setOpen(false); load();
  };

  const del = async (id: string) => {
    if (!confirm("Delete this product?")) return;
    await supabase.from("products").delete().eq("id", id);
    toast.success("Deleted"); load();
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="font-display text-3xl">Products</h1>
        <Button onClick={openNew}><Plus className="h-4 w-4 mr-2" /> New Product</Button>
      </div>

      <div className="bg-card border border-border overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-secondary/50 text-xs uppercase tracking-wider">
            <tr>
              <th className="text-left p-3">Product</th><th className="text-left p-3">Category</th>
              <th className="text-right p-3">Price</th><th className="text-right p-3">Stock</th>
              <th className="text-left p-3">Status</th><th className="p-3"></th>
            </tr>
          </thead>
          <tbody>
            {products.map(p => (
              <tr key={p.id} className="border-t border-border">
                <td className="p-3 flex items-center gap-3">
                  {p.images?.[0] && <img src={p.images[0]} alt="" className="w-10 h-10 object-cover bg-secondary" />}
                  <span>{p.name}</span>
                </td>
                <td className="p-3 text-muted-foreground">{p.categories?.name || "—"}</td>
                <td className="p-3 text-right">{formatINR(p.price)}</td>
                <td className="p-3 text-right">{p.stock}</td>
                <td className="p-3"><span className={`text-xs px-2 py-1 ${p.is_active ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"}`}>{p.is_active ? "Active" : "Inactive"}</span></td>
                <td className="p-3 text-right">
                  <Button variant="ghost" size="icon" onClick={() => openEdit(p)}><Pencil className="h-4 w-4" /></Button>
                  <Button variant="ghost" size="icon" onClick={() => del(p.id)}><Trash2 className="h-4 w-4" /></Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader><DialogTitle>{editing?.id ? "Edit" : "New"} Product</DialogTitle></DialogHeader>
          {editing && (
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2"><Label>Name *</Label><Input value={editing.name} onChange={e => setEditing({ ...editing, name: e.target.value, slug: editing.slug || e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, "-") })} /></div>
              <div className="col-span-2"><Label>Slug *</Label><Input value={editing.slug} onChange={e => setEditing({ ...editing, slug: e.target.value })} /></div>
              <div><Label>Price (₹) *</Label><Input type="number" value={editing.price} onChange={e => setEditing({ ...editing, price: e.target.value })} /></div>
              <div><Label>Compare Price (₹)</Label><Input type="number" value={editing.compare_price || ""} onChange={e => setEditing({ ...editing, compare_price: e.target.value })} /></div>
              <div><Label>SKU</Label><Input value={editing.sku || ""} onChange={e => setEditing({ ...editing, sku: e.target.value })} /></div>
              <div><Label>Stock</Label><Input type="number" value={editing.stock} onChange={e => setEditing({ ...editing, stock: e.target.value })} /></div>
              <div><Label>Category</Label>
                <Select value={editing.category_id || ""} onValueChange={v => setEditing({ ...editing, category_id: v })}>
                  <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                  <SelectContent>{categories.map(c => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div><Label>Metal</Label><Input value={editing.metal || ""} onChange={e => setEditing({ ...editing, metal: e.target.value })} /></div>
              <div><Label>Stone</Label><Input value={editing.stone || ""} onChange={e => setEditing({ ...editing, stone: e.target.value })} /></div>
              <div><Label>Purity</Label><Input value={editing.purity || ""} onChange={e => setEditing({ ...editing, purity: e.target.value })} /></div>
              <div><Label>Weight (g)</Label><Input type="number" step="0.01" value={editing.weight_grams || ""} onChange={e => setEditing({ ...editing, weight_grams: e.target.value })} /></div>
              <div className="col-span-2"><Label>Short description</Label><Input value={editing.short_description || ""} onChange={e => setEditing({ ...editing, short_description: e.target.value })} /></div>
              <div className="col-span-2"><Label>Description</Label><Textarea rows={3} value={editing.description || ""} onChange={e => setEditing({ ...editing, description: e.target.value })} /></div>
              <div className="col-span-2"><Label className="mb-2 block">Product Images</Label><ImageUploader images={editing.images || []} onChange={imgs => setEditing({ ...editing, images: imgs })} /></div>
              <div className="col-span-2 flex flex-wrap gap-6">
                <label className="flex items-center gap-2 text-sm"><Switch checked={editing.is_active} onCheckedChange={(v) => setEditing({ ...editing, is_active: v })} /> Active</label>
                <label className="flex items-center gap-2 text-sm"><Switch checked={editing.is_featured} onCheckedChange={(v) => setEditing({ ...editing, is_featured: v })} /> Featured</label>
                <label className="flex items-center gap-2 text-sm"><Switch checked={editing.is_new_arrival} onCheckedChange={(v) => setEditing({ ...editing, is_new_arrival: v })} /> New Arrival</label>
                <label className="flex items-center gap-2 text-sm"><Switch checked={editing.is_bestseller} onCheckedChange={(v) => setEditing({ ...editing, is_bestseller: v })} /> Bestseller</label>
              </div>
              <div className="col-span-2 flex justify-end gap-2 pt-2">
                <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
                <Button onClick={save}>Save</Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminProducts;
