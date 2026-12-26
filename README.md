# Vestia · Tienda de ropa online

Tienda de moda para Panamá (precios en USD), inspirada en la experiencia de compra de Temu: ofertas con contador, cupones, carrito persistente, favoritos, búsqueda instantánea y suscripción a ofertas por correo.

## Estado actual: fase de diseño

Esta fase es la **propuesta visual e interactiva** para revisar en local antes de conectar el backend. Los datos del catálogo son de ejemplo y se reemplazarán por productos reales.

## Ver en local

```bash
npm install
npm run dev
```

Abre `http://127.0.0.1:5199`.

## Qué ya funciona en la demo

- Catálogo de 12 prendas con ilustraciones vectoriales propias (SVG), filtros por categoría, ordenamiento y búsqueda en vivo.
- Vista rápida de producto con color, talla y cantidad.
- Bolsa lateral con cantidades, cupones (`BIENVENIDA`, `VESTIA10`, `LOOK15`), barra de envío gratis y totales.
- Pedido contra entrega: botón **Realizar pedido**, formulario de contacto y ubicación detallada (provincia, distrito, corregimiento/barriada, dirección exacta, punto de referencia e indicaciones), validación por campo y confirmación con número de pedido (`VST-…`).
- Favoritos, carrito, cupón, datos de entrega y pedidos guardados en `localStorage`.
- Look completo con 15% de descuento adicional.
- Contador de ofertas hasta medianoche.
- Formulario de suscripción a ofertas con validación.
- Diseño adaptable a móviles y tablets (desde 320 px): menú lateral, búsqueda, bolsa y formulario de pedido optimizados, con campos de 16 px para evitar el zoom automático en iOS y ajustes para pantallas bajas (móvil en horizontal).

## Siguiente fase (cuando apruebes el diseño)

1. Autenticación con Google (Firebase Auth) y cuenta de usuario.
2. Catálogo real y pedidos en Firebase Firestore con reglas de seguridad (hoy los pedidos se guardan solo en el navegador).
3. Correos de ofertas con Resend, baja de suscripción y correo de confirmación del pedido.
4. Panel de administración para productos y pedidos; pagos en línea opcionales (Yappy / tarjeta) más adelante.
