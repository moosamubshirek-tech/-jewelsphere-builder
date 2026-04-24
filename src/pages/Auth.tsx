import { Layout } from "@/components/layout/Layout";
import { useState } from "react";
import { useNavigate, Navigate, Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { LogoText } from "@/components/Logo";
import { ShieldCheck, Loader2 } from "lucide-react";

const Auth = () => {
  const { user, signIn, loading, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);

  if (loading) return null;
  if (user && isAdmin) return <Navigate to="/admin" replace />;
  if (user && !isAdmin) return <Navigate to="/" replace />;

  const handleSignIn = async () => {
    if (!email || !password) return toast.error("Please enter email and password");
    setBusy(true);
    const { error } = await signIn(email, password);
    if (error) { setBusy(false); toast.error(error.message); return; }

    // Bootstrap: if no admins exist yet, claim admin for this user
    try { await supabase.rpc("claim_admin_if_first"); } catch { /* noop */ }

    setBusy(false);
    toast.success("Welcome back");
    navigate("/admin");
  };

  return (
    <Layout>
      <div className="container py-16 max-w-md">
        <div className="text-center mb-8">
          <LogoText className="text-2xl" />
          <p className="text-xs tracking-luxe uppercase text-muted-foreground mt-3 flex items-center justify-center gap-2">
            <ShieldCheck className="h-3 w-3" /> Admin Sign In
          </p>
        </div>
        <div className="space-y-4">
          <div><Label>Email</Label><Input type="email" value={email} onChange={e => setEmail(e.target.value)} onKeyDown={e => e.key === "Enter" && handleSignIn()} /></div>
          <div><Label>Password</Label><Input type="password" value={password} onChange={e => setPassword(e.target.value)} onKeyDown={e => e.key === "Enter" && handleSignIn()} /></div>
          <Button className="w-full tracking-luxe uppercase" disabled={busy} onClick={handleSignIn}>
            {busy && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
            Sign In
          </Button>
        </div>
        <div className="text-center text-xs text-muted-foreground mt-8 space-y-2">
          <p><Link to="/admin-setup" className="hover:text-primary">First time setup? Claim admin access →</Link></p>
          <p><Link to="/" className="hover:text-primary">← Back to store</Link></p>
        </div>
      </div>
    </Layout>
  );
};

export default Auth;
