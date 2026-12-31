# Tienda online de carnes — Colombia (es-CO)

Base de aplicación React + Vite + TypeScript para una tienda online de carnes. Incluye catálogo, carrito persistente, checkout de demostración, páginas legales borrador y tracking con consentimiento.

## Requisitos
- Node.js 20+ recomendado
- npm

## Instalación y ejecución
```bash
npm install
cp .env.example .env.local
npm run dev
```

## Verificación de producción
```bash
npm run typecheck
npm run build
npm run preview
```

## Antes de publicar — checklist obligatorio
- [ ] Sustituir `BRAND_NAME`, `DOMAIN`, `CONTACT_EMAIL`, `BUSINESS_ENTITY_TYPE`, NIT, domicilio y todos los campos `TBD` por datos verificados.
- [ ] Confirmar razón social, titular del tratamiento, políticas y textos con asesoría jurídica colombiana; revisar Ley 1581 de 2012, normas de consumidor, comercio electrónico y obligaciones tributarias aplicables.
- [ ] Sustituir los precios, pesos, descripciones e imágenes ilustrativas por información comercial real y autorizada.
- [ ] Definir cobertura, cadena de frío, transportista, tiempos, tarifas, devoluciones, garantías y atención al cliente.
- [ ] Integrar backend seguro para pedidos, inventario y pagos. El checkout actual es un stub y no procesa pagos ni guarda pedidos en servidor.
- [ ] Configurar Wompi o Mercado Pago mediante integración documentada y verificación server-side de transacciones; nunca manejar datos de tarjeta en esta app.
- [ ] Configurar variables GA4/Meta solo después de validar consentimiento, avisos y contratos con proveedores.
- [ ] Cambiar dominio en `index.html`, `public/robots.txt` y `public/sitemap.xml`; comprobar canonical/OG en dominio real.

## Catálogo y moneda
Los productos en `src/data/products.ts` son datos semilla ficticios y precios ilustrativos en COP. El formato usa `Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP' })`.

## Consentimiento y tracking
- `src/lib/tracking.ts` centraliza eventos tipados: `page_view`, `view_item`, `add_to_cart`, `remove_from_cart`, `begin_checkout`, `purchase`, `consent_update`.
- Los scripts de GA4 y Meta Pixel solo se insertan tras consentimiento de analítica y marketing, respectivamente. Los eventos de cada proveedor también se filtran por categoría.
- El `dataLayer` recibe eventos propios y el registro de depuración se muestra únicamente en desarrollo con `VITE_ENABLE_TRACKING_DEBUG=true` (el flag está preparado; el panel visual puede conectarse a `window.__trackingLog`).
- Para producción, documentar consentimiento, revocación, retención y proveedores. Al retirar consentimiento se debe implementar también la revocación/limpieza específica de cookies de proveedores.
- `purchase` está tipado y disponible, pero debe dispararse solo desde confirmación server-side de pago; no desde el formulario de demostración.

## Accesibilidad y contraste
- Se aplica reset global y foco visible de 3px `#ffe002` con offset de 2px.
- El drawer del carrito implementa Escape, foco inicial, retorno de foco y ciclo de tabulación.
- Imágenes de producto mantienen proporción 4:3, `object-fit: cover`, dimensiones intrínsecas y alt en español.
- Ejecutar axe/Lighthouse y pruebas manuales con teclado y lectores de pantalla antes del lanzamiento.
- Contrastes de tokens: los valores anotados en el brief son objetivos de auditoría; deben verificarse de forma independiente con herramienta WCAG en el contexto real de cada componente. No se declara certificación WCAG.

## Arquitectura
- `src/i18n/es.json`: diccionario activo es-CO; componentes pueden consumirlo mediante una capa i18n futura.
- `src/components/ProductImage.tsx`: slot de imagen reutilizable.
- `src/lib/forms.ts`: validación y mock de envío.
- `src/context/CartContext.tsx`: carrito y persistencia local.
- Las rutas legales son plantillas, no asesoría legal.
