# Vestia · Tienda de ropa online

Tienda de moda para Panamá (precios en USD), inspirada en la experiencia de compra de Temu: ofertas con contador, cupones, carrito persistente, favoritos, búsqueda instantánea, suscripción a ofertas por correo y checkout contra entrega.

## Ver en local

```bash
npm install
cp .env.example .env   # completa tus credenciales de Supabase
npm run dev
```

Abre `http://127.0.0.1:5199`.

> Si no defines `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY`, la tienda funciona en **modo demo**: usa el catálogo local de `src/data/products.ts` y guarda pedidos solo en `localStorage`.

## Backend: Supabase

Proyecto Supabase propio para TiendaWeb (no reutilizar el de FacturaPro). El esquema, RLS, funciones y datos iniciales están en `supabase/`:

- `supabase/migrations/20261226000000_init.sql`: tablas (`products`, `product_variants`, `coupons`, `profiles`, `favorites`, `newsletter_subscribers`, `orders`, `order_items`, `admin_users`), políticas RLS, funciones `create_order`, `subscribe_newsletter`, `unsubscribe_newsletter` y bucket `vestia-products`.
- `supabase/seed.sql`: catálogo inicial de 12 prendas y cupones (`BIENVENIDA`, `VESTIA10`, `LOOK15`).
- `supabase/functions/`: Edge Functions con Resend.
- `supabase/config.toml`: configuración de las funciones.

### 1. Crear el proyecto y aplicar el SQL

1. Crea un proyecto nuevo en Supabase.
2. En **SQL Editor**, ejecuta el contenido de `supabase/migrations/20261226000000_init.sql`.
3. Luego ejecuta `supabase/seed.sql`.
4. En **Project Settings → API**, copia `Project URL` y `anon public key` a `.env`:

```env
VITE_SUPABASE_URL=https://tu-proyecto.supabase.co
VITE_SUPABASE_ANON_KEY=tu_anon_key_publica
```

Con la CLI de Supabase también se puede: `supabase link --project-ref <ref>` y `supabase db push` (el seed se aplica con `psql` o el SQL Editor).

### 2. Activar acceso con Google (y enlace mágico por correo)

1. **Authentication → Providers → Google**: activa el proveedor y pega Client ID / Client Secret de Google Cloud.
2. En Google Cloud, agrega como redirect URI autorizado: `https://<ref>.supabase.co/auth/v1/callback`.
3. **Authentication → URL Configuration**: pon la URL pública de la tienda en `Site URL` y agregala en `Redirect URLs` (además de `http://127.0.0.1:5199` para local).
4. El acceso por correo usa **Magic Link / OTP** (`signInWithOtp`), ya habilitado con el proveedor Email.

Con la sesión iniciada, los favoritos se guardan en `public.favorites` y los pedidos creados con ese usuario/correo aparecen en **Mis últimos pedidos**.

### 3. Crear un administrador

Después de que tu usuario inicie sesión al menos una vez:

```sql
insert into public.admin_users (user_id)
select id from auth.users where email = 'tu-correo@ejemplo.com'
on conflict do nothing;
```

Un administrador puede gestionar catálogo, cupones, pedidos y fotos en el bucket `vestia-products` desde el dashboard de Supabase (o usando la API con su sesión). Las políticas RLS bloquean escrituras de clientes normales.

### 4. Edge Functions + Resend

Variables/secrets necesarios en Supabase:

```bash
supabase secrets set \
  RESEND_API_KEY="re_..." \
  RESEND_FROM_EMAIL="Vestia <ofertas@tu-dominio.com>" \
  RESEND_REPLY_TO="soporte@tu-dominio.com" \
  SITE_URL="https://tu-tienda.com"
```

Despliegue:

```bash
supabase functions deploy send-order-confirmation
supabase functions deploy newsletter-welcome
supabase functions deploy send-offer-campaign
```

- `send-order-confirmation`: recibe `{ orderId }` y envía la confirmación del pedido con Resend. También acepta payload de Database Webhook `{ record: { id } }`.
- `newsletter-welcome`: recibe `{ email }` y envía el correo de bienvenida con el cupón `BIENVENIDA` y enlace de baja.
- `send-offer-campaign`: solo administradores; envía una campaña de ofertas a todos los suscriptores activos, cada uno con su enlace `/?baja=<token>` y cabecera `List-Unsubscribe`.

Ejemplo de campaña (con el JWT de un admin):

```bash
curl -X POST "https://<ref>.supabase.co/functions/v1/send-offer-campaign" \
  -H "Authorization: Bearer <access_token_admin>" \
  -H "Content-Type: application/json" \
  -d '{"subject":"Ofertas de la semana","heading":"Hasta 40% en tu look","body":"Aprovecha los descuentos antes de que termine el día.","coupon":"VESTIA10","ctaLabel":"Ver ofertas","ctaUrl":"https://tu-tienda.com"}'
```

La baja también se procesa al abrir un enlace `/?baja=<token>` en la tienda: llama a `unsubscribe_newsletter` y limpia la URL.

## Qué incluye la tienda

- Catálogo desde Supabase (con respaldo local): 12 prendas, filtros por categoría (`Mujer`, `Calzado`, `Accesorios`), orden y búsqueda en vivo.
- Vista rápida con color, talla y cantidad; soporte para fotos reales (`image_url`) o ilustraciones SVG propias.
- Bolsa lateral con cantidades, cupones, barra de envío gratis y totales.
- Pedido contra entrega: botón **Realizar pedido**, formulario de contacto y ubicación detallada de Panamá (provincia, distrito, corregimiento/barriada, dirección exacta, referencia e indicaciones), validación por campo y confirmación con número `VST-YYMMDD-XXXX`.
- El pedido se calcula y guarda en el servidor mediante `create_order` (precios, cupón, envío y total no se confían al cliente); admite invitados y usuarios con sesión.
- Cuenta con Google o enlace mágico por correo; favoritos sincronizados y últimos pedidos.
- Newsletter con alta en Supabase, correo de bienvenida y baja desde el enlace del correo.
- Favoritos, carrito, cupón, datos de entrega y pedidos en modo demo (sin Supabase) guardados en `localStorage`.
- Look completo con 15% de descuento adicional.
- Contador de ofertas hasta medianoche.
- Diseño adaptable a móviles y tablets (desde 320 px).

## Siguientes fases

1. Panel de administración visual (hoy se gestiona desde Supabase).
2. Pagos en línea opcionales (Yappy / tarjeta) y webhooks.
3. Stock por variante (`product_variants`) y descuento automático al confirmar pedidos.
