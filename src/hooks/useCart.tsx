import { createContext, useContext, useEffect, useState, ReactNode, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";

export type CartItem = {
  product_id: string;
  quantity: number;
  // hydrated:
  name?: string;
  price?: number;
  image?: string;
  slug?: string;
  stock?: number;
};

type CartCtx = {
  items: CartItem[];
  count: number;
  subtotal: number;
  loading: boolean;
  addItem: (productId: string, qty?: number) => Promise<void>;
  updateQty: (productId: string, qty: number) => Promise<void>;
  removeItem: (productId: string) => Promise<void>;
  clear: () => Promise<void>;
  refresh: () => Promise<void>;
};

const CartContext = createContext<CartCtx | undefined>(undefined);

const LS_KEY = "js_cart_v1";

const readLS = (): { product_id: string; quantity: number }[] => {
  try { return JSON.parse(localStorage.getItem(LS_KEY) || "[]"); } catch { return []; }
};
const writeLS = (items: { product_id: string; quantity: number }[]) =>
  localStorage.setItem(LS_KEY, JSON.stringify(items));

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const { user } = useAuth();
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(false);

  const hydrate = useCallback(async (raw: { product_id: string; quantity: number }[]) => {
    if (!raw.length) { setItems([]); return; }
    const ids = raw.map(r => r.product_id);
    const { data } = await supabase.from("products").select("id,name,slug,price,images,stock").in("id", ids);
    const map = new Map((data || []).map((p: any) => [p.id, p]));
    setItems(raw.map(r => {
      const p: any = map.get(r.product_id);
      return {
        product_id: r.product_id,
        quantity: r.quantity,
        name: p?.name,
        price: Number(p?.price || 0),
        image: p?.images?.[0],
        slug: p?.slug,
        stock: p?.stock,
      };
    }));
  }, []);

  const refresh = useCallback(async () => {
    setLoading(true);
    if (user) {
      const { data } = await supabase.from("cart_items").select("product_id,quantity").eq("user_id", user.id);
      await hydrate((data as any) || []);
    } else {
      await hydrate(readLS());
    }
    setLoading(false);
  }, [user, hydrate]);

  // Merge guest cart on login
  useEffect(() => {
    (async () => {
      if (user) {
        const guest = readLS();
        if (guest.length) {
          for (const g of guest) {
            await supabase.from("cart_items").upsert(
              { user_id: user.id, product_id: g.product_id, quantity: g.quantity },
              { onConflict: "user_id,product_id" } as any
            );
          }
          writeLS([]);
        }
      }
      await refresh();
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const addItem = async (productId: string, qty = 1) => {
    if (user) {
      const existing = items.find(i => i.product_id === productId);
      const newQty = (existing?.quantity || 0) + qty;
      await supabase.from("cart_items").upsert(
        { user_id: user.id, product_id: productId, quantity: newQty },
        { onConflict: "user_id,product_id" } as any
      );
    } else {
      const ls = readLS();
      const ex = ls.find(i => i.product_id === productId);
      if (ex) ex.quantity += qty;
      else ls.push({ product_id: productId, quantity: qty });
      writeLS(ls);
    }
    await refresh();
  };

  const updateQty = async (productId: string, qty: number) => {
    if (qty <= 0) return removeItem(productId);
    if (user) {
      await supabase.from("cart_items").update({ quantity: qty }).eq("user_id", user.id).eq("product_id", productId);
    } else {
      const ls = readLS();
      const ex = ls.find(i => i.product_id === productId);
      if (ex) { ex.quantity = qty; writeLS(ls); }
    }
    await refresh();
  };

  const removeItem = async (productId: string) => {
    if (user) {
      await supabase.from("cart_items").delete().eq("user_id", user.id).eq("product_id", productId);
    } else {
      writeLS(readLS().filter(i => i.product_id !== productId));
    }
    await refresh();
  };

  const clear = async () => {
    if (user) await supabase.from("cart_items").delete().eq("user_id", user.id);
    else writeLS([]);
    setItems([]);
  };

  const count = items.reduce((s, i) => s + i.quantity, 0);
  const subtotal = items.reduce((s, i) => s + (i.price || 0) * i.quantity, 0);

  return (
    <CartContext.Provider value={{ items, count, subtotal, loading, addItem, updateQty, removeItem, clear, refresh }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
};
