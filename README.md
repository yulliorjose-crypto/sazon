# 🍽️ Sazón — App de Recetas

App de recetas con categorías, paso a paso, tiempos de cocción, ratings y reseñas con foto.

---

## 🚀 Cómo publicar en Vercel (paso a paso)

### Paso 1 — Instala Node.js
Si no lo tienes, descárgalo desde: https://nodejs.org (versión LTS)

### Paso 2 — Crea una cuenta en GitHub
Ve a https://github.com y crea una cuenta gratuita.

### Paso 3 — Sube el proyecto a GitHub
1. Ve a https://github.com/new
2. Nombre del repositorio: `sazon`
3. Déjalo en **Public**, haz clic en **Create repository**
4. Abre una terminal en la carpeta del proyecto y ejecuta:

```bash
git init
git add .
git commit -m "Primera versión de Sazón"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/sazon.git
git push -u origin main
```

*(Reemplaza TU_USUARIO con tu usuario de GitHub)*

### Paso 4 — Publica en Vercel
1. Ve a https://vercel.com y crea una cuenta gratuita (puedes usar tu cuenta de GitHub)
2. Haz clic en **"Add New Project"**
3. Selecciona el repositorio `sazon`
4. Vercel detecta automáticamente que es React
5. Haz clic en **"Deploy"**
6. ¡Listo! En 2 minutos tendrás tu URL pública tipo: `https://sazon.vercel.app`

---

## 📁 Estructura del proyecto

```
sazon/
├── public/
│   └── index.html
├── src/
│   ├── App.js       ← Toda la lógica y componentes
│   ├── App.css      ← Todos los estilos
│   └── index.js     ← Punto de entrada
├── package.json
└── README.md
```

---

## 💰 Monetización con anuncios

La app ya tiene **3 espacios de ads** listos:
- Banner superior (home)
- Banner en medio del listado
- Ad nativo entre receta y reseñas

Para activar anuncios reales, puedes usar **Google AdSense**:
1. Ve a https://adsense.google.com
2. Crea una cuenta y agrega tu dominio
3. Reemplaza los componentes `<AdBanner />` con el código que AdSense te genere

---

## ✏️ Cómo agregar más recetas

Abre `src/App.js` y busca el array `RECIPES`. Copia el bloque de una receta existente y edita:
- `id` — número único
- `category` — "pasta", "arroz", "ensalada" o "proteina"
- `emoji` — el emoji del plato
- `name` — nombre de la receta
- `ingredients` — lista de ingredientes
- `steps` — pasos de preparación

---

## 🛠️ Comandos útiles

```bash
npm install        # Instala dependencias
npm start          # Corre en modo desarrollo (localhost:3000)
npm run build      # Genera versión para producción
```
