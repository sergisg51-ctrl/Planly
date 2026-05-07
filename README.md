# 📅 Planly — Tu calendario de planes compartido

**Planly** es una app web para compartir un calendario con tus amigos o pareja, registrar planes (restaurantes, viajes, cultura), valorarlos del 1 al 10 y hacer tracking de tus mejores y peores experiencias.

## ✨ Funcionalidades

- **Calendario visual** con puntos de colores por persona
- **Panel de día** al hacer clic: ver planes existentes + accesos directos a Google y Maps
- **Búsqueda y reserva en Google** directamente desde cada plan o desde el día
- **Registro de planes** con lugar, web, dirección, notas y valoración 1–10
- **Colores por usuario**: tú y cada persona con quien compartes el calendario tiene un color único
- **Tracking**: best & worst planes, nota media, distribución de puntuaciones
- **Compartir**: invita personas por email, leyenda de colores
- 100% frontend, sin servidor — funciona abriendo `index.html`

## 🚀 Instalación y uso

### Opción 1 — Abrir directamente
```bash
git clone https://github.com/TU_USUARIO/planly.git
cd planly
# Abre index.html en tu navegador
open index.html        # macOS
xdg-open index.html    # Linux
start index.html       # Windows
```

### Opción 2 — Servidor local (recomendado)
```bash
# Con Python 3
cd planly
python3 -m http.server 8080
# Abre http://localhost:8080 en tu navegador
```

```bash
# Con Node.js (npx)
npx serve .
```

## 📂 Estructura del proyecto

```
planly/
├── index.html    # Estructura HTML de la app
├── style.css     # Estilos (tema oscuro, responsive)
├── app.js        # Toda la lógica JavaScript
└── README.md     # Este archivo
```

## 🌐 Publicar en GitHub Pages (gratis)

1. Sube el proyecto a GitHub
2. Ve a **Settings → Pages**
3. En "Source" selecciona `main` branch → `/` (root)
4. Guarda → tu app estará en `https://TU_USUARIO.github.io/planly`

## 🗺 Cómo funciona la integración con Google

Al hacer clic en cualquier día del calendario se abre un panel con:
- **Buscar / Reservar en Google** — abre Google con el nombre del restaurante o lugar
- **Ver en Google Maps** — abre la ubicación en Maps
- **Web del sitio** — link directo si se ha guardado

## 🔧 Personalización

### Cambiar el usuario "Yo"
En `app.js`, edita la constante `ME`:
```js
const ME = { email: 'tu@email.com', name: 'Tu nombre', initials: 'TN', colorIdx: 0 };
```

### Colores disponibles
Los colores se asignan automáticamente por orden de registro. Puedes modificar la paleta en `USER_COLORS` en `app.js`.

### Persistencia de datos
Actualmente los datos son en memoria (se resetean al recargar). Para persistirlos, puedes añadir `localStorage`:
```js
// Guardar
localStorage.setItem('plans', JSON.stringify(plans));
// Cargar
const saved = localStorage.getItem('plans');
if (saved) plans = JSON.parse(saved);
```

## 🛣 Roadmap / Próximas funcionalidades

- [ ] Persistencia con `localStorage`
- [ ] Backend con autenticación real (Firebase / Supabase)
- [ ] Notificaciones / recordatorios
- [ ] Integración con TheFork / OpenTable para reservas
- [ ] Exportar planes a PDF
- [ ] Vista mensual / semanal / lista
- [ ] Adjuntar fotos al plan

## 📄 Licencia

MIT — libre para uso personal y comercial.
