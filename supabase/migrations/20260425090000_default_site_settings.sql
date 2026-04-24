INSERT INTO public.site_settings (id, whatsapp_url, contact_email, contact_phone)
VALUES (1, 'https://wa.me/918089381212', 'jewelspheree@gmail.com', '+91 80893 81212')
ON CONFLICT (id) DO UPDATE SET
  whatsapp_url = 'https://wa.me/918089381212',
  contact_email = 'jewelspheree@gmail.com',
  contact_phone = '+91 80893 81212';