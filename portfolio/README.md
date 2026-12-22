# Portafolio Profesional TIC — GitHub Pages

Portafolio web estático modular desplegado automáticamente en **GitHub Pages** (`https://ebtech98.github.io/my-profile/`), completamente separado de la Hoja de Vida privada imprimible (`../cv/cv.html`, excluida del repositorio mediante `.gitignore`).

## Estructura Modular

```text
portfolio/
├── index.html          # Página pública optimizada para RR.HH., reclutadores y móviles
├── assets/
│   └── avatar.jpg      # Fotografía profesional optimizada para web (512x512)
├── css/
│   └── styles.css      # Sistema visual (Claro / Oscuro + Responsivo + Componentes RR.HH.)
├── js/
│   └── app.js          # Renderizado bilingüe, Role Fit Lens, búsqueda, diagramas SVG y deep-links
└── data/
    ├── config.js       # Prioridades, pestañas y secciones visibles
    ├── profile.js      # Perfil público, KPIs, pilares, pitch RR.HH. y perfiles objetivo
    ├── experience.js   # Trayectoria laboral y línea de tiempo interactiva de hitos
    ├── education.js    # Educación, publicación DOI, certificaciones e IEEE
    ├── projects.js     # Catálogo de 25 proyectos verificables sin datos sensibles
    ├── skills.js       # 4 categorías técnicas alineadas al CV
    └── i18n_en.js      # Traducción completa al inglés (detección automática + selector ES/EN)
```

## Despliegue Automático

El workflow `.github/workflows/pages.yml` publica automáticamente el contenido de `portfolio/` cada vez que se realiza `git push` a la rama `main`.
