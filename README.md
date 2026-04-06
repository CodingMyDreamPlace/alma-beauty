# Alma Beauty — Sitio Demo para GA4 + GTM

Sitio de e-commerce simulado con todos los eventos de dataLayer implementados.

---

## 🚀 Levantar el servidor local (elige una opción)

### Opción A — Python (recomendado, más simple)
```bash
cd alma-beauty
python -m http.server 8080
```
→ Abre: http://localhost:8080

### Opción B — Node.js con npx
```bash
cd alma-beauty
npx serve .
```
→ Abre: http://localhost:3000

### Opción C — Live Server (extensión VSCode)
1. Instala la extensión "Live Server" de Ritwick Dey
2. Clic derecho sobre `index.html` → "Open with Live Server"
→ Abre: http://127.0.0.1:5500

---

## 🏷 Conectar GTM y GA4

### Paso 1 — GA4
1. Ve a analytics.google.com
2. Crea propiedad → tipo "Web"
3. En URL del sitio pon: `http://localhost:8080` (o el puerto que uses)
4. Copia tu **Measurement ID** (formato: G-XXXXXXXXXX)

### Paso 2 — GTM
1. Ve a tagmanager.google.com
2. Crea cuenta → contenedor tipo "Web"
3. Copia los dos snippets que te da GTM
4. Reemplaza `GTM-XXXXXXX` en estos 5 archivos:
   - `index.html`
   - `pages/categoria.html`
   - `pages/producto.html`
   - `pages/carrito.html`
   - `pages/checkout.html`
   - `pages/confirmacion.html`

### Paso 3 — Etiqueta GA4 en GTM
En GTM crea:
- **Etiqueta**: Google Analytics: GA4 Configuration
- **Measurement ID**: G-XXXXXXXXXX (el de tu cuenta)
- **Activador**: All Pages

### Paso 4 — Variables de Data Layer en GTM
Crea estas variables (tipo: Variable de capa de datos):

| Nombre de variable en GTM | Nombre en dataLayer         |
|---------------------------|-----------------------------|
| dlv - transaction_id      | ecommerce.transaction_id    |
| dlv - revenue             | ecommerce.value             |
| dlv - items               | ecommerce.items             |
| dlv - product_name        | product_name                |
| dlv - product_category    | product_category            |
| dlv - cart_value          | cart_value                  |

---

## 📊 Los 7 eventos implementados

| Evento             | Página donde se dispara     | Cómo se activa                        |
|--------------------|-----------------------------|---------------------------------------|
| `view_item`        | /producto.html              | Al cargar la página del producto      |
| `add_to_cart`      | Cualquier página            | Click en "Agregar al carrito"         |
| `begin_checkout`   | /carrito.html               | Click en "Proceder al pago"           |
| `add_payment_info` | /checkout.html              | Seleccionar método de pago            |
| `purchase`         | /confirmacion.html          | Al cargar la página de confirmación   |
| `remove_from_cart` | /carrito.html               | Click en "Eliminar"                   |
| `search`           | Cualquier página            | Buscar en el buscador del nav         |

---

## 🔍 Cómo validar

1. **GTM Preview Mode**: En GTM → "Vista previa" → pega tu URL local
2. **GA4 DebugView**: En GA4 → Configurar → DebugView
3. **Console**: Abre DevTools → Console → verás todos los eventos en tiempo real
4. **Botón azul**: El badge "GTM Debug" en la esquina inferior izquierda muestra el dataLayer actual

---

## 📁 Estructura

```
alma-beauty/
├── index.html              ← Home (productos destacados)
├── css/
│   └── style.css
├── js/
│   └── datalayer.js        ← Todos los eventos GTM/GA4
└── pages/
    ├── categoria.html      ← Listado de productos
    ├── producto.html       ← Ficha de producto (view_item)
    ├── carrito.html        ← Carrito (remove_from_cart, begin_checkout)
    ├── checkout.html       ← Checkout (add_payment_info)
    └── confirmacion.html   ← Confirmación (purchase)
```

---

## 💡 Tip — Funnel de validación completo

Recorre este camino para ver los 7 eventos en secuencia:

```
Home → [buscar algo] → Categoría → Producto → [agregar al carrito]
→ Carrito → [proceder al pago] → Checkout → [elegir método de pago]
→ Confirmar pedido → Confirmación
```

En GTM Preview verás dispararse: page_view → search → view_item → add_to_cart → begin_checkout → add_payment_info → purchase ✓
