# Elvis Bonilla — Portafolio Profesional TIC, Ciberseguridad & Automatización

🌐 **Sitio publicado en GitHub Pages:** [https://ebtech98.github.io/my-profile/](https://ebtech98.github.io/my-profile/)

Portafolio web estático modular (HTML5 + CSS3 + JavaScript puro, sin dependencias ni compilación) que presenta hitos verificables de **Infraestructura TIC, Ciberseguridad, Redes Empresariales, Observabilidad, Automatización y Gestión de Servicios (ITIL v4)**, manteniendo estricto resguardo de datos sensibles.

---

## Características Principales

- **Bilingüe automático (`ES / EN`):** Detecta el idioma del navegador del visitante (`navigator.language`) e incluye selector directo `ES / EN` en la barra superior (`portfolio/data/i18n_en.js`).
- **Ordenamiento automático por importancia (`priority`):** Los proyectos se ordenan automáticamente de `#1` en adelante según el impacto que definas.
- **Diferenciación temporal explícita (`status` y `period`):** Distingue visualmente sistemas actualmente en producción (`Vigente · En Producción`) de logros completados en empleos anteriores (`Completado · Histórico`).
- **Etiquetas personalizables de realce (`highlightBadge`):** Permite destacar cada logro con tu propia etiqueta estratégica.
- **Línea de tiempo interactiva de carrera:** Conecta cada etapa profesional con botones directos al detalle de arquitectura (*Desafío → Implementación → Resultados*).
- **Despliegue automático en GitHub Pages** mediante GitHub Actions (`.github/workflows/pages.yml`).

---

## ¿Quieres clonar este repositorio para crear tu propio portafolio?

Este proyecto es público bajo **Licencia MIT**: puedes hacer **Fork** o `git clone` libremente para adaptarlo a tu perfil (los permisos de escritura en este repositorio están reservados exclusivamente a su propietario).

```bash
git clone https://github.com/EBTech98/my-profile.git
```

### Cómo personalizar tus logros, prioridades y realces sin tocar HTML ni CSS

Solo edita los módulos dentro de `portfolio/data/`:

1. **`portfolio/data/config.js`** — Configura el comportamiento global:
   - `featuredTabLabel`: Nombre de la pestaña destacada (ej. `"★ Mayor Impacto"`).
   - `defaultHighlightBadge`: Etiqueta por defecto para tus logros principales.
   - `sortByPriority` / `showPriorityBadge`: Activa el ordenamiento automático por importancia (`priority: 1, 2, 3...`).
   - `statusLabels`: Textos para diferenciar proyectos vigentes vs. históricos.
   - `sections`: Activa o desactiva secciones enteras (`true` / `false`).
2. **`portfolio/data/profile.js`** — Tu nombre, titular, etiquetas de rol, KPIs, pilares de valor y enlaces.
3. **`portfolio/data/projects.js`** — Agrega tus proyectos usando `priority`, `featured`, `highlightBadge`, `status` (`"active"` o `"completed"`), `period` y `businessValue`.
4. **`portfolio/data/experience.js`** — Tu trayectoria laboral y línea de tiempo interactiva de hitos.
5. **`portfolio/data/education.js`** — Educación, publicaciones, certificaciones y liderazgo.
6. **`portfolio/data/skills.js`** — Tu stack tecnológico.
7. **`portfolio/data/i18n_en.js`** — Traducciones al inglés (opcional; si se omite, se muestra solo en español).

Luego activa **Settings → Pages → Build and deployment → Source: `GitHub Actions`** en tu propio repositorio.
