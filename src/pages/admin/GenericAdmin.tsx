import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Plus, Pencil, Trash2, Upload, X, Loader2 } from "lucide-react";
import { toast } from "sonner";

type FieldDef = { key: string; label: string; type?: string; required?: boolean; bucket?: string };
type GenericAdminProps = {
  title: string;
  table: "categories" | "homepage_banners" | "coupons";
  fields: FieldDef[];
};

const ImageField = ({ value, onChange, bucket }: { value: string; onChange: (url: string) => void; bucket: string }) => {
  const [busy, setBusy] = useState(false);
  const upload = async (file: File) => {
    setBusy(true);
    const ext = file.name.split(".").pop();
    const path = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
    const { error } = await supabase.storage.from(bucket).upload(path, file, { cacheControl: "3600", upsert: false });
    if (error) { toast.error(error.message); setBusy(false); return; }
    const { data: { publicUrl } } = supabase.storage.from(bucket).getPublicUrl(path);
    onChange(publicUrl);
    setBusy(false);
    toast.success("Image uploaded");
  };
  return (
    <div className="space-y-2">
      {value ? (
        <div className="relative w-full h-40 bg-secondary border border-border">
          <img src={value} alt="" className="w-full h-full object-cover" />
          <button type="button" onClick={() => onChange("")} className="absolute top-1 right-1 bg-foreground/80 text-background rounded-full p-1">
            <X className="h-3 w-3" />
          </button>
        </div>
      ) : (
        <label className="block w-full h-40 border-2 border-dashed border-border hover:border-primary cursor-pointer flex flex-col items-center justify-center text-xs text-muted-foreground hover:text-primary transition-smooth">
          {busy ? <Loader2 className="h-5 w-5 animate-spin" /> : <><Upload className="h-5 w-5 mb-1" /> Upload from device</>}
          <input type="file" accept="image/*" className="hidden" disabled={busy} onChange={e => { if (e.target.files?.[0]) upload(e.target.files[0]); e.target.value = ""; }} />
        </label>
      )}
    </div>
  );
};


const GenericAdmin = ({ title, table, fields }: GenericAdminProps) => {
  const [rows, setRows] = useState<any[]>([]);
  const [editing, setEditing] = useState<any>(null);
  const [open, setOpen] = useState(false);

  const load = async () => {
    const { data } = await supabase.from(table).select("*").order("created_at", { ascending: false });
    setRows(data || []);
  };
  useEffect(() => { load(); }, []);

  const save = async () => {
    const payload: any = { ...editing };
    delete payload.id;
    fields.forEach(f => {
      if (f.type === "number") payload[f.key] = payload[f.key] ? Number(payload[f.key]) : null;
    });
    const { error } = editing.id
      ? await supabase.from(table).update(payload).eq("id", editing.id)
      : await supabase.from(table).insert(payload);
    if (error) return toast.error(error.message);
    toast.success("Saved");
    setOpen(false); load();
  };

  const del = async (id: string) => {
    if (!confirm("Delete?")) return;
    await supabase.from(table).delete().eq("id", id);
    load();
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="font-display text-3xl">{title}</h1>
        <Button onClick={() => { const init: any = { id: "" }; fields.forEach(f => init[f.key] = ""); setEditing(init); setOpen(true); }}>
          <Plus className="h-4 w-4 mr-2" /> New
        </Button>
      </div>
      <div className="bg-card border border-border">
        <table className="w-full text-sm">
          <thead className="bg-secondary/50 text-xs uppercase tracking-wider">
            <tr>{fields.slice(0, 4).map(f => <th key={f.key} className="text-left p-3">{f.label}</th>)}<th></th></tr>
          </thead>
          <tbody>
            {rows.map(r => (
              <tr key={r.id} className="border-t border-border">
                {fields.slice(0, 4).map(f => <td key={f.key} className="p-3">{String(r[f.key] ?? "—").slice(0, 60)}</td>)}
                <td className="p-3 text-right">
                  <Button variant="ghost" size="icon" onClick={() => { setEditing(r); setOpen(true); }}><Pencil className="h-4 w-4" /></Button>
                  <Button variant="ghost" size="icon" onClick={() => del(r.id)}><Trash2 className="h-4 w-4" /></Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>{editing?.id ? "Edit" : "New"} {title.slice(0, -1)}</DialogTitle></DialogHeader>
          {editing && (
            <div className="space-y-3">
              {fields.map(f => (
                <div key={f.key}>
                  <Label>{f.label}{f.required && " *"}</Label>
                  {f.type === "image" ? (
                    <ImageField value={editing[f.key] || ""} bucket={f.bucket || "banners"} onChange={url => setEditing({ ...editing, [f.key]: url })} />
                  ) : (
                    <Input type={f.type || "text"} value={editing[f.key] ?? ""} onChange={e => setEditing({ ...editing, [f.key]: e.target.value })} />
                  )}
                </div>
              ))}
              <div className="flex justify-end gap-2 pt-2">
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

export const AdminCategories = () => <GenericAdmin title="Categories" table="categories" fields={[
  { key: "name", label: "Name", required: true }, { key: "slug", label: "Slug", required: true },
  { key: "description", label: "Description" },
  { key: "image_url", label: "Image", type: "image", bucket: "banners" },
  { key: "display_order", label: "Display Order", type: "number" },
]} />;

export const AdminBanners = () => <GenericAdmin title="Banners" table="homepage_banners" fields={[
  { key: "title", label: "Title", required: true }, { key: "subtitle", label: "Subtitle" },
  { key: "image_url", label: "Banner Image", type: "image", bucket: "banners", required: true },
  { key: "cta_label", label: "CTA Label" },
  { key: "cta_link", label: "CTA Link" }, { key: "display_order", label: "Display Order", type: "number" },
]} />;

export const AdminCoupons = () => <GenericAdmin title="Coupons" table="coupons" fields={[
  { key: "code", label: "Code", required: true }, { key: "discount_type", label: "Type (percent/fixed)", required: true },
  { key: "discount_value", label: "Value", type: "number", required: true }, { key: "min_order_amount", label: "Min Order", type: "number" },
  { key: "max_discount", label: "Max Discount", type: "number" }, { key: "description", label: "Description" },
]} />;

export default GenericAdmin;
