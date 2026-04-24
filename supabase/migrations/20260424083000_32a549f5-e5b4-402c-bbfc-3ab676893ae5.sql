CREATE UNIQUE INDEX IF NOT EXISTS cart_items_user_product_no_variant
  ON public.cart_items (user_id, product_id)
  WHERE variant_id IS NULL;