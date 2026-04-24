DO $$ BEGIN
  CREATE POLICY "Admins upload banner images" ON storage.objects FOR INSERT TO authenticated
    WITH CHECK (bucket_id = 'banners' AND has_role(auth.uid(), 'admin'::app_role));
EXCEPTION WHEN duplicate_object THEN NULL; END $$;
DO $$ BEGIN
  CREATE POLICY "Admins update banner images" ON storage.objects FOR UPDATE TO authenticated
    USING (bucket_id = 'banners' AND has_role(auth.uid(), 'admin'::app_role));
EXCEPTION WHEN duplicate_object THEN NULL; END $$;
DO $$ BEGIN
  CREATE POLICY "Admins delete banner images" ON storage.objects FOR DELETE TO authenticated
    USING (bucket_id = 'banners' AND has_role(auth.uid(), 'admin'::app_role));
EXCEPTION WHEN duplicate_object THEN NULL; END $$;