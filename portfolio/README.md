# Portafolio Profesional TIC — GitHub Pages

Portafolio web estático modular desplegado automáticamente en **GitHub Pages** (`https://ebtech98.github.io/my-profile/`), separado de la Hoja de Vida imprimible (`../cv/cv.html`, excluida del repositorio mediante `.gitignore`).

## Estructura Modular

```text
portfolio/
├── index.html          # Página pública bilingüe (ES/EN) y responsiva
├── assets/
│   └── avatar.jpg      # Fotografía profesional optimizada para web (512x512)
├── css/
│   └── styles.css      # Sistema visual (Claro / Oscuro + Responsivo)
├── js/
│   └── app.js          # Renderizado bilingüe, filtros, búsqueda, diagramas SVG y enlaces directos
└── data/
    ├── config.js       # Pestañas, estados y secciones visibles
    ├── profile.js      # Perfil público, KPIs, pilares y enlaces
    ├── experience.js   # Trayectoria laboral y línea de tiempo de hitos
    ├── education.js    # Educación, publicación DOI, certificaciones e IEEE
    ├── projects.js     # Catálogo de 25 proyectos documentados
    ├── skills.js       # 4 categorías técnicas alineadas al CV
    └── i18n_en.js      # Traducción completa al inglés (detección automática + selector ES/EN)
```

## Despliegue Automático

El workflow `.github/workflows/pages.yml` publica automáticamente el contenido de `portfolio/` cada vez que se realiza `git push` a la rama `main`.
