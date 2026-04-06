# Alma Beauty — Sitio Demo para GA4 + GTM

Sitio de e-commerce simulado con evento de dataLayer implementado.

---

## 📥 Instalación

Clona este repositorio para comenzar a trabajar:

```bash
git clone https://github.com/CodingMyDreamPlace/alma-beauty.git
cd alma-beauty
```

---

## 🚀 Levantar el servidor local

### Opción A — Python (recomendado, más simple)
```bash
cd alma-beauty
python -m http.server 8080
```
→ Abre: http://localhost:8080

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

Paso a paso para crear cada variable:

**1. Ir a Variables**
   - En GTM → menú izquierdo → Variables

**2. Crear nueva variable**
   - Baja hasta la sección "Variables definidas por el usuario" → clic en "Nueva"

**3. Ponerle nombre**
   - Arriba del todo, donde dice "Variable sin título", escribe el nombre. Por ejemplo: `dlv - transaction_id`

**4. Elegir el tipo**
   - Clic en el cuadro grande "Configuración de variable" → se abre un panel
   - Busca y selecciona: **Variable de capa de datos** (en inglés: "Data Layer Variable")

**5. Configurar el nombre de variable de capa de datos**
   - Aparece un campo de texto donde escribes el "camino" hacia el dato dentro del dataLayer

Crea estas 6 variables con sus respectivos valores:

| Nombre de la variable (paso 3) | Nombre de variable de capa de datos (paso 5) |
|---------------------------------|----------------------------------------------|
| dlv - transaction_id            | ecommerce.transaction_id                     |
| dlv - revenue                   | ecommerce.value                              |
| dlv - items                     | ecommerce.items                              |
| dlv - product_name              | product_name                                 |
| dlv - product_category          | product_category                             |
| dlv - cart_value                | cart_value                                   |

---

## 📊 Evento implementado

| Evento      | Página donde se dispara | Cómo se activa                   |
|-------------|-------------------------|----------------------------------|
| `view_item` | /producto.html          | Al cargar la página del producto |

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

## ⚙️ Configuración de eventos en GTM

### Primero — La etiqueta base de GA4 (si no la tienes)
Antes de los eventos, necesitas la etiqueta de configuración. Si ya la creaste en el **Paso 3**, sáltate esto.

1. GTM → Etiquetas → Nueva
2. Nombre: `GA4 - Configuration`
3. Configuración → Google Analytics: Configuración de GA4
4. ID de medición: tu `G-XXXXXXXXXX`
5. Activador: `All Pages`
6. Guardar

### Cómo funciona cada evento
En GTM los eventos de GA4 usan la etiqueta tipo "Evento de GA4". La estructura es:

- **Nombre del evento**: lo que llega a GA4 (ej: `view_item`)
- **Parámetros**: los datos adicionales (ej: `value`, `items`)
- **Activador**: qué acción del usuario lo dispara

---

### Evento 1 — view_item ✅ (Implementado)

**Activador primero:**

1. GTM → Activadores → Nuevo
2. Nombre: `Trigger - view_item`
3. Tipo: `Evento personalizado`
4. Nombre del evento: `view_item`
5. Guardar

**Luego la etiqueta:**

1. GTM → Etiquetas → Nueva
2. Nombre: `GA4 - view_item`
3. Tipo: `Evento de GA4`
4. Tag de configuración: selecciona `GA4 - Configuration`
5. Nombre del evento: `view_item`
6. Parámetros del evento → Añadir fila:

| Nombre del parámetro | Valor              |
|----------------------|--------------------|
| currency             | PEN                |
| value                | {{dlv - revenue}}  |
| items                | {{dlv - items}}    |

7. Activador: selecciona `Trigger - view_item`
8. Guardar

---

### Evento 2 — add_to_cart

**Activador:**

1. Nuevo activador
2. Nombre: `Trigger - add_to_cart`
3. Tipo: `Evento personalizado`
4. Nombre del evento: `add_to_cart`
5. Guardar

**Etiqueta:**

1. Nombre: `GA4 - add_to_cart`
2. Tipo: `Evento de GA4`
3. Nombre del evento: `add_to_cart`
4. Parámetros:

| Nombre del parámetro | Valor              |
|----------------------|--------------------|
| currency             | PEN                |
| value                | {{dlv - revenue}}  |
| items                | {{dlv - items}}    |

5. Activador: `Trigger - add_to_cart`
6. Guardar

---

### Evento 3 — begin_checkout

**Activador:**

1. Nombre: `Trigger - begin_checkout`
2. Tipo: `Evento personalizado`
3. Nombre del evento: `begin_checkout`
4. Guardar

**Etiqueta:**

1. Nombre: `GA4 - begin_checkout`
2. Nombre del evento: `begin_checkout`
3. Parámetros:

| Nombre del parámetro | Valor                |
|----------------------|----------------------|
| currency             | PEN                  |
| value                | {{dlv - cart_value}} |
| items                | {{dlv - items}}      |

4. Activador: `Trigger - begin_checkout`
5. Guardar

---

### Evento 4 — add_payment_info

**Activador:**

1. Nombre: `Trigger - add_payment_info`
2. Tipo: `Evento personalizado`
3. Nombre del evento: `add_payment_info`
4. Guardar

**Etiqueta:**

1. Nombre: `GA4 - add_payment_info`
2. Nombre del evento: `add_payment_info`
3. Parámetros:

| Nombre del parámetro | Valor                |
|----------------------|----------------------|
| currency             | PEN                  |
| value                | {{dlv - cart_value}} |
| items                | {{dlv - items}}      |

4. Activador: `Trigger - add_payment_info`
5. Guardar

---

### Evento 5 — purchase ⭐ (el más importante)

**Activador:**

1. Nombre: `Trigger - purchase`
2. Tipo: `Evento personalizado`
3. Nombre del evento: `purchase`
4. Guardar

**Etiqueta:**

1. Nombre: `GA4 - purchase`
2. Nombre del evento: `purchase`
3. Parámetros — este tiene más campos:

| Nombre del parámetro | Valor                      |
|----------------------|----------------------------|
| transaction_id       | {{dlv - transaction_id}}   |
| value                | {{dlv - revenue}}          |
| currency             | PEN                        |
| items                | {{dlv - items}}            |

4. Activador: `Trigger - purchase`
5. Guardar

---

### Evento 6 — remove_from_cart

**Activador:**

1. Nombre: `Trigger - remove_from_cart`
2. Tipo: `Evento personalizado`
3. Nombre del evento: `remove_from_cart`
4. Guardar

**Etiqueta:**

1. Nombre: `GA4 - remove_from_cart`
2. Nombre del evento: `remove_from_cart`
3. Parámetros:

| Nombre del parámetro | Valor              |
|----------------------|--------------------|
| currency             | PEN                |
| value                | {{dlv - revenue}}  |
| items                | {{dlv - items}}    |

4. Activador: `Trigger - remove_from_cart`
5. Guardar

---

### Evento 7 — search

**Variable extra necesaria:**

Primero crea esta variable adicional:
1. Variables → Nueva
2. Nombre: `dlv - search_term`
3. Tipo: Variable de capa de datos
4. Nombre de variable de capa de datos: `search_term`
5. Guardar

**Activador:**

1. Nombre: `Trigger - search`
2. Tipo: `Evento personalizado`
3. Nombre del evento: `search`
4. Guardar

**Etiqueta:**

1. Nombre: `GA4 - search`
2. Nombre del evento: `search`
3. Parámetros:

| Nombre del parámetro | Valor                  |
|----------------------|------------------------|
| search_term          | {{dlv - search_term}}  |

4. Activador: `Trigger - search`
5. Guardar

---

## 💡 Otros eventos que se podrían implementar

El sitio está preparado para implementar eventos adicionales en el futuro:

| Evento             | Página donde se dispararía  | Cómo se activaría                     |
|--------------------|-----------------------------|---------------------------------------|
| `add_to_cart`      | Cualquier página            | Click en "Agregar al carrito"         |
| `begin_checkout`   | /carrito.html               | Click en "Proceder al pago"           |
| `add_payment_info` | /checkout.html              | Seleccionar método de pago            |
| `purchase`         | /confirmacion.html          | Al cargar la página de confirmación   |
| `remove_from_cart` | /carrito.html               | Click en "Eliminar"                   |
| `search`           | Cualquier página            | Buscar en el buscador del nav         |

---

## 📸 Anexo — Capturas de pantalla

### Tag Assistant conectado
![Tag Assistant conectado mostrando GTM y localhost](images/tag-assistant-conectado.png)

### Configuración de etiqueta GA4 en GTM
![Configuración de la etiqueta de Google Analytics GA4 en GTM](images/gtm-etiqueta-ga4.png)

### Sitio funcionando con Tag Assistant
![Sitio web de Alma Beauty con Tag Assistant activo](images/sitio-con-tag-assistant.png)
