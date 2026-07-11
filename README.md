# 🏋️ Tokomatren

> **Track your progress** — App web para control de calorías, entrenos, peso y fitness en pareja.

## 🚀 Stack Tecnológico

| Capa | Tecnología |
|---|---|
| **Frontend** | React 19 + TypeScript + Vite |
| **Estilos** | Tailwind CSS v4 |
| **Iconos** | Lucide React |
| **Gráficos** | Recharts |
| **Routing** | React Router v7 |

## 🏗️ Estructura del Proyecto

```
tokomatren/
├── public/
│   ├── _redirects          # Cloudflare Pages SPA routing
│   └── 404.html            # GitHub Pages SPA fallback
├── src/
│   ├── main.tsx             # Entry point
│   ├── App.tsx              # Routes
│   ├── index.css            # Tailwind + tema custom
│   ├── components/
│   │   └── Layout.tsx       # Sidebar + layout principal
│   └── pages/
│       ├── Landing.tsx      # Página de aterrizaje
│       ├── Dashboard.tsx    # Panel principal
│       ├── Calories.tsx     # Registro de calorías
│       ├── Nutrition.tsx    # Base de datos alimentos
│       ├── Training.tsx     # Entrenos y ejercicios
│       ├── Weight.tsx       # Control de peso
│       ├── Couple.tsx       # Entreno en pareja
│       └── Profile.tsx      # Perfil y configuración
├── .github/workflows/       # GitHub Actions
├── wrangler.toml            # Cloudflare Pages config
└── README.md
```

## 🎨 Paleta de Colores

- **Amber Glow** `#ff9f1c` — Acento principal, calorías
- **Light Sea Green** `#2ec4b6` — Positivo, entrenos, proteína
- **Honey Bronze** `#ffbf69` — Advertencias, peso, carbohidratos
- **Frozen Water** `#cbf3f0` — Información, nutrición, grasas

## 🛠️ Desarrollo Local

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Compilar para producción
npm run build

# Previsualizar build
npm run preview
```

## 🌐 Despliegue (Guía Paso a Paso)

### 1️⃣ FreeDomain — Obtén tu dominio gratis

1. Ve a [DigitalPlat FreeDomain Dashboard](https://www.freedomain.xyz/dashboard)
2. Regístrate y elige una extensión (`.dpdns.org`, `.us.kg`, `.qzz.io`, etc.)
3. Registra un dominio (ej: `tokomatren.us.kg`)
4. Toma nota de los DNS servers que te proporcionen

### 2️⃣ GitHub — Sube el código

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/TU_USUARIO/tokomatren.git
git branch -M main
git push -u origin main
```

### 3️⃣ GitHub Pages — Activa el hosting

1. Ve a tu repo en GitHub → **Settings** → **Pages**
2. En "Source" selecciona **GitHub Actions**
3. El workflow de deploy se ejecutará automáticamente al hacer push a `main`
4. Tu sitio estará disponible en: `https://TU_USUARIO.github.io/tokomatren/`

### 4️⃣ Cloudflare — CDN + SSL + Dominio personalizado

**Opción A: Cloudflare Pages (recomendada)**

1. Ve a [Cloudflare Pages](https://pages.cloudflare.com/)
2. Conecta tu repositorio de GitHub
3. Configura el build:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. En **Custom domains**, añade tu dominio de FreeDomain (ej: `tokomatren.us.kg`)
5. Cloudflare te dará los nameservers — configúralos en el panel de FreeDomain

**Opción B: Cloudflare como proxy DNS de GitHub Pages**

1. Añade tu dominio en Cloudflare como sitio nuevo
2. En DNS → añade un registro CNAME:
   - **Name:** `tokomatren`
   - **Target:** `TU_USUARIO.github.io`
   - **Proxy:** ✅ (naranja)
3. En GitHub Pages settings → Custom domain → pon tu dominio FreeDomain
4. Activa SSL/TLS → **Full (strict)** en Cloudflare

### 5️⃣ FreeDomain — Configura los nameservers

1. Ve al dashboard de FreeDomain
2. Reemplaza los nameservers por los de Cloudflare (los que te dieron en el paso anterior)
3. Espera la propagación (puede tardar de 5 min a 24h)

## 📦 Scripts Disponibles

| Comando | Acción |
|---|---|
| `npm run dev` | Dev server con HMR |
| `npm run build` | TypeScript check + build |
| `npm run preview` | Preview del build local |
| `npm run lint` | Linting con oxlint |

---

Hecho con 🏋️‍♂️ para toda la vida. Sin cuentas, sin tarifas, sin límites.
