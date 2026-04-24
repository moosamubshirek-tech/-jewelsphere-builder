import { createContext, useContext, useEffect, useState, ReactNode, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";

type WishlistCtx = {
  ids: Set<string>;
  toggle: (productId: string) => Promise<void>;
  isWished: (productId: string) => boolean;
  refresh: () => Promise<void>;
};

const WishlistContext = createContext<WishlistCtx | undefined>(undefined);

export const WishlistProvider = ({ children }: { children: ReactNode }) => {
  const { user } = useAuth();
  const [ids, setIds] = useState<Set<string>>(new Set());

  const refresh = useCallback(async () => {
    if (!user) { setIds(new Set()); return; }
    const { data } = await supabase.from("wishlist_items").select("product_id").eq("user_id", user.id);
    setIds(new Set((data || []).map((r: any) => r.product_id)));
  }, [user]);

  useEffect(() => { refresh(); }, [refresh]);

  const toggle = async (productId: string) => {
    if (!user) { toast.error("Please sign in to use the wishlist"); return; }
    if (ids.has(productId)) {
      await supabase.from("wishlist_items").delete().eq("user_id", user.id).eq("product_id", productId);
      toast.success("Removed from wishlist");
    } else {
      await supabase.from("wishlist_items").insert({ user_id: user.id, product_id: productId });
      toast.success("Added to wishlist");
    }
    await refresh();
  };

  return (
    <WishlistContext.Provider value={{ ids, toggle, isWished: (id) => ids.has(id), refresh }}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error("useWishlist must be used within WishlistProvider");
  return ctx;
};
