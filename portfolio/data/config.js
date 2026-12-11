/**
 * ============================================================================
 * CONFIGURACIÓN MODULAR DEL PORTAFOLIO (PARA TI O QUIEN CLONE EL REPO)
 * ============================================================================
 * Edita este archivo para personalizar cómo se ordenan, etiquetan y resaltan
 * tus logros e hitos sin modificar el código HTML, CSS o JavaScript principal.
 */

window.PORTFOLIO_DATA = window.PORTFOLIO_DATA || {};

window.PORTFOLIO_DATA.config = {
  // Pestaña inicial y etiqueta global de realce para hitos principales
  featuredTabLabel: "★ Mayor Impacto",
  defaultHighlightBadge: "Logro Destacado",

  // Ordenamiento automático según el campo numérico `priority` (1 = más importante)
  sortByPriority: true,
  showPriorityBadge: true,
  priorityBadgePrefix: "#",
  priorityBadgeSuffix: "Prioridad",

  // Vista inicial al abrir la página: "featured" | "all" | nombre exacto de categoría
  defaultFilter: "featured",

  // Etiquetas para diferenciar claramente proyectos vigentes de proyectos pasados
  statusLabels: {
    active: "Vigente · En Producción",
    completed: "Completado · Histórico"
  },

  // Interruptores para activar/ocultar secciones completas si clonas esta plantilla
  sections: {
    kpis: true,
    pillars: true,
    projects: true,
    milestones: true,
    experience: true,
    credentials: true,
    skills: true
  }
};
