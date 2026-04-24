import { Layout } from "@/components/layout/Layout";
import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { LogoText } from "@/components/Logo";
import { ShieldCheck, Loader2 } from "lucide-react";

const AdminSetup = () => {
  const nav = useNavigate();
  const [checking, setChecking] = useState(true);
  const [adminsExist, setAdminsExist] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [mode, setMode] = useState<"signin" | "signup">("signin");

  useEffect(() => {
    (async () => {
      const { data } = await supabase.rpc("admins_exist");
      setAdminsExist(!!data);
      setChecking(false);
    })();
  }, []);

  const submit = async () => {
    if (!email || !password) return toast.error("Enter email and password");
    setBusy(true);
    try {
      let authErr;
      if (mode === "signup") {
        const { error } = await supabase.auth.signUp({
          email, password,
          options: { emailRedirectTo: `${window.location.origin}/admin` }
        });
        authErr = error;
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        authErr = error;
      }
      if (authErr) { toast.error(authErr.message); setBusy(false); return; }

      const { data: claimed, error: rpcErr } = await supabase.rpc("claim_admin_if_first");
      if (rpcErr) { toast.error(rpcErr.message); setBusy(false); return; }
      if (claimed) {
        toast.success("Admin access granted!");
        nav("/admin");
      } else {
        toast.error("Admin already configured. Contact existing admin.");
      }
    } finally { setBusy(false); }
  };

  if (checking) return (
    <Layout><div className="container py-20 flex justify-center"><Loader2 className="h-6 w-6 animate-spin text-primary" /></div></Layout>
  );

  if (adminsExist) return (
    <Layout>
      <div className="container py-20 max-w-md text-center">
        <ShieldCheck className="h-12 w-12 mx-auto text-primary mb-4" />
        <h1 className="font-display text-3xl mb-3">Admin Already Configured</h1>
        <p className="text-muted-foreground mb-6">An admin account already exists for this store. Contact the existing admin for access.</p>
        <Link to="/auth"><Button variant="outline">Go to Sign In</Button></Link>
      </div>
    </Layout>
  );

  return (
    <Layout>
      <div className="container py-16 max-w-md">
        <div className="text-center mb-8">
          <LogoText className="text-2xl" />
          <p className="text-xs tracking-luxe uppercase text-primary mt-3 flex items-center justify-center gap-2">
            <ShieldCheck className="h-3 w-3" /> Claim Admin Access
          </p>
          <p className="text-sm text-muted-foreground mt-3">No admin exists yet. The first user here becomes the admin.</p>
        </div>
        <div className="flex gap-2 mb-4">
          <Button variant={mode === "signin" ? "default" : "outline"} className="flex-1" onClick={() => setMode("signin")}>Sign In</Button>
          <Button variant={mode === "signup" ? "default" : "outline"} className="flex-1" onClick={() => setMode("signup")}>Sign Up</Button>
        </div>
        <div className="space-y-4">
          <div><Label>Email</Label><Input type="email" value={email} onChange={e => setEmail(e.target.value)} /></div>
          <div><Label>Password</Label><Input type="password" value={password} onChange={e => setPassword(e.target.value)} /></div>
          <Button className="w-full tracking-luxe uppercase" disabled={busy} onClick={submit}>
            {busy && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
            Claim Admin
          </Button>
        </div>
      </div>
    </Layout>
  );
};

export default AdminSetup;
