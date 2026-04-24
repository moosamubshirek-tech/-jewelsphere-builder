import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Instagram, Facebook, Youtube, Twitter, MessageCircle, Mail, Phone } from "lucide-react";

const fields = [
  { key: "instagram_url", label: "Instagram URL", icon: Instagram, placeholder: "https://instagram.com/jewelsphere" },
  { key: "facebook_url", label: "Facebook URL", icon: Facebook, placeholder: "https://facebook.com/jewelsphere" },
  { key: "whatsapp_url", label: "WhatsApp Link", icon: MessageCircle, placeholder: "https://wa.me/919876543210" },
  { key: "youtube_url", label: "YouTube URL", icon: Youtube, placeholder: "https://youtube.com/@jewelsphere" },
  { key: "twitter_url", label: "Twitter / X URL", icon: Twitter, placeholder: "https://x.com/jewelsphere" },
  { key: "contact_email", label: "Contact Email", icon: Mail, placeholder: "care@jewelsphere.in" },
  { key: "contact_phone", label: "Contact Phone", icon: Phone, placeholder: "+91 98765 43210" },
];

const AdminSettings = () => {
  const [data, setData] = useState<any>({});
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    (supabase.from as any)("site_settings").select("*").eq("id", 1).maybeSingle().then(({ data }: any) => setData(data || {}));
  }, []);

  const save = async () => {
    setBusy(true);
    const payload = { id: 1, ...data, updated_at: new Date().toISOString() };
    const { error } = await (supabase.from as any)("site_settings").upsert(payload);
    setBusy(false);
    if (error) return toast.error(error.message);
    toast.success("Settings saved");
  };

  return (
    <div className="max-w-2xl">
      <h1 className="font-display text-3xl mb-2">Site Settings</h1>
      <p className="text-sm text-muted-foreground mb-8">Social media & contact info shown across the storefront.</p>
      <div className="space-y-5 bg-card border border-border p-6">
        {fields.map(f => (
          <div key={f.key}>
            <Label className="flex items-center gap-2 mb-1.5"><f.icon className="h-4 w-4 text-primary" /> {f.label}</Label>
            <Input value={data[f.key] || ""} placeholder={f.placeholder} onChange={e => setData({ ...data, [f.key]: e.target.value })} />
          </div>
        ))}
        <Button onClick={save} disabled={busy} className="w-full tracking-luxe uppercase mt-4">{busy ? "Saving..." : "Save Settings"}</Button>
      </div>
    </div>
  );
};

export default AdminSettings;
