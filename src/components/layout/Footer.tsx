import { Link } from "react-router-dom";
import { Instagram, Facebook, Mail, Phone, Youtube, Twitter, MessageCircle } from "lucide-react";
import { LogoText } from "../Logo";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export const Footer = () => {
  const [s, setS] = useState<any>({});
  useEffect(() => {
    (supabase.from as any)("site_settings").select("*").eq("id", 1).maybeSingle().then(({ data }: any) => setS(data || {}));
  }, []);

  const socials = [
    { url: s.instagram_url, icon: Instagram, label: "Instagram" },
    { url: s.facebook_url, icon: Facebook, label: "Facebook" },
    { url: s.whatsapp_url, icon: MessageCircle, label: "WhatsApp" },
    { url: s.youtube_url, icon: Youtube, label: "YouTube" },
    { url: s.twitter_url, icon: Twitter, label: "Twitter" },
  ].filter(x => x.url);

  return (
    <footer className="bg-foreground text-background mt-20">
      <div className="container py-16 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <LogoText className="text-2xl text-background" />
          <p className="mt-4 text-sm text-background/70 leading-relaxed">
            Fine jewellery, crafted with heritage techniques and modern design. Hallmarked, certified, shipped across India.
          </p>
          {socials.length > 0 && (
            <div className="flex gap-3 mt-5">
              {socials.map(({ url, icon: Icon, label }) => (
                <a key={label} href={url} target="_blank" rel="noopener noreferrer" aria-label={label} className="hover:text-primary-glow transition-smooth">
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          )}
        </div>

        <div>
          <h4 className="text-sm uppercase tracking-luxe mb-4 text-primary-glow">Shop</h4>
          <ul className="space-y-2 text-sm text-background/80">
            <li><Link to="/shop?category=rings" className="hover:text-primary-glow">Rings</Link></li>
            <li><Link to="/shop?category=necklaces" className="hover:text-primary-glow">Necklaces</Link></li>
            <li><Link to="/shop?category=earrings" className="hover:text-primary-glow">Earrings</Link></li>
            <li><Link to="/shop?category=bridal" className="hover:text-primary-glow">Bridal</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm uppercase tracking-luxe mb-4 text-primary-glow">Help</h4>
          <ul className="space-y-2 text-sm text-background/80">
            <li><Link to="/shipping-policy" className="hover:text-primary-glow">Shipping Policy</Link></li>
            <li><Link to="/refund-policy" className="hover:text-primary-glow">Returns & Refunds</Link></li>
            <li><Link to="/size-guide" className="hover:text-primary-glow">Size Guide</Link></li>
            <li><Link to="/faq" className="hover:text-primary-glow">FAQ</Link></li>
            <li><Link to="/contact" className="hover:text-primary-glow">Contact Us</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm uppercase tracking-luxe mb-4 text-primary-glow">Company</h4>
          <ul className="space-y-2 text-sm text-background/80">
            <li><Link to="/privacy-policy" className="hover:text-primary-glow">Privacy Policy</Link></li>
            <li><Link to="/terms" className="hover:text-primary-glow">Terms & Conditions</Link></li>
            {s.contact_email && <li className="flex items-center gap-2 pt-2"><Mail className="h-4 w-4" /> <a href={`mailto:${s.contact_email}`} className="hover:text-primary-glow">{s.contact_email}</a></li>}
            {s.contact_phone && <li className="flex items-center gap-2"><Phone className="h-4 w-4" /> <a href={`tel:${s.contact_phone}`} className="hover:text-primary-glow">{s.contact_phone}</a></li>}
          </ul>
        </div>
      </div>
      <div className="border-t border-background/10 py-5 text-center text-xs text-background/60">
        © {new Date().getFullYear()} JewelSphere. All rights reserved.
      </div>
    </footer>
  );
};
