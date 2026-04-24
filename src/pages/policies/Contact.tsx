import { Layout } from "@/components/layout/Layout";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MessageCircle, MapPin, Clock } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";

const schema = z.object({
  name: z.string().trim().min(1, "Name required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  message: z.string().trim().min(5, "Message too short").max(1000),
});

const Contact = () => {
  const [s, setS] = useState<any>({});
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    (supabase.from as any)("site_settings").select("*").eq("id", 1).maybeSingle().then(({ data }: any) => setS(data || {}));
  }, []);

  const submit = () => {
    const parsed = schema.safeParse(form);
    if (!parsed.success) { toast.error(parsed.error.issues[0].message); return; }
    setBusy(true);
    const subject = encodeURIComponent(`Contact from ${parsed.data.name}`);
    const body = encodeURIComponent(`Name: ${parsed.data.name}\nEmail: ${parsed.data.email}\n\n${parsed.data.message}`);
    const to = s.contact_email || "support@jewelsphere.com";
    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
    setTimeout(() => { setBusy(false); toast.success("Opening your email client..."); }, 500);
  };

  return (
    <Layout>
      <div className="container py-12 max-w-5xl">
        <h1 className="font-display text-4xl mb-2">Contact Us</h1>
        <p className="text-muted-foreground mb-10">We'd love to hear from you. Reach out for orders, custom design enquiries or any questions.</p>

        <div className="grid md:grid-cols-2 gap-10">
          <div className="space-y-5 text-sm">
            <div>
              <h2 className="font-display text-2xl mb-4">JewelSphere</h2>
              <p className="text-muted-foreground">Fine jewellery, crafted with heritage techniques and modern design.</p>
            </div>
            {s.contact_email && (
              <div className="flex items-start gap-3"><Mail className="h-5 w-5 text-primary mt-0.5" />
                <div><p className="font-medium">Email</p><a href={`mailto:${s.contact_email}`} className="text-muted-foreground hover:text-primary">{s.contact_email}</a></div>
              </div>
            )}
            {s.contact_phone && (
              <div className="flex items-start gap-3"><Phone className="h-5 w-5 text-primary mt-0.5" />
                <div><p className="font-medium">Phone</p><a href={`tel:${s.contact_phone}`} className="text-muted-foreground hover:text-primary">{s.contact_phone}</a></div>
              </div>
            )}
            {s.whatsapp_url && (
              <div className="flex items-start gap-3"><MessageCircle className="h-5 w-5 text-primary mt-0.5" />
                <div><p className="font-medium">WhatsApp</p>
                  <a href={s.whatsapp_url} target="_blank" rel="noopener noreferrer">
                    <Button size="sm" className="mt-1 bg-[hsl(142,70%,45%)] hover:bg-[hsl(142,70%,40%)] text-white">Chat on WhatsApp</Button>
                  </a>
                </div>
              </div>
            )}
            <div className="flex items-start gap-3"><Clock className="h-5 w-5 text-primary mt-0.5" />
              <div><p className="font-medium">Business Hours</p><p className="text-muted-foreground">Mon–Sat · 10:00 AM – 6:00 PM IST<br />Sunday closed</p></div>
            </div>
            <div className="flex items-start gap-3"><MapPin className="h-5 w-5 text-primary mt-0.5" />
              <div><p className="font-medium">Address</p><p className="text-muted-foreground">India</p></div>
            </div>
          </div>

          <div className="bg-card border border-border p-6 space-y-4">
            <h2 className="font-display text-2xl">Send a Message</h2>
            <div><Label>Name</Label><Input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} maxLength={100} /></div>
            <div><Label>Email</Label><Input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} maxLength={255} /></div>
            <div><Label>Message</Label><Textarea rows={5} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} maxLength={1000} /></div>
            <Button className="w-full tracking-luxe uppercase" disabled={busy} onClick={submit}>Send</Button>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Contact;
