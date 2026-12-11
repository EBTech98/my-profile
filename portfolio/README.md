# Portafolio Profesional TIC — GitHub Pages

Portafolio web estático modular diseñado exclusivamente para publicación pública en **GitHub Pages** (`index.html`), completamente separado de tu Hoja de Vida imprimible (`../cv/cv.html`).

---

## Estructura Modular

```text
portfolio/              ⬅️ Sube SOLO el contenido de esta carpeta a tu repo de GitHub Pages
├── index.html          # Página web pública para reclutadores
├── css/
│   └── styles.css      # Sistema visual (Claro / Oscuro + Responsivo)
├── js/
│   └── app.js          # Renderizado, filtros, búsqueda, línea de hitos y modal
└── data/               # Módulos editables
    ├── profile.js      # Perfil público, KPIs reales, pilares y enlaces
    ├── experience.js   # Trayectoria laboral y línea de tiempo de hitos
    ├── education.js    # Educación, publicación DOI, certificaciones y liderazgo IEEE
    ├── projects.js     # Proyectos verificables (Entorno Bancario, Infraestructura, Telecom)
    └── skills.js       # Competencias técnicas agrupadas por dominio
```

> Tu Hoja de Vida imprimible a PDF se encuentra separada en `../cv/cv.html` (con tu foto, teléfono y referencias en `../cv/cv_extras.js`) para no exponer información personal en repositorios públicos.

---

## Cómo Publicar en GitHub Pages (3 Pasos)

1. Actualiza tu usuario real de GitHub en `data/profile.js`.
2. Sube el contenido de esta carpeta `portfolio/` a la rama `main` de tu repositorio en GitHub.
3. En GitHub, ve a **Settings → Pages → Deploy from a branch (`main` / `root`)**.
