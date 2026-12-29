export type Project = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  year: string;
  role: string;
  stack: string[];
  featured: boolean;
  liveUrl?: string;
  repoUrl?: string;
  accent: string;
};

export const projects: Project[] = [
  {
    slug: "panel-habitos",
    title: "Panel de hábitos",
    summary:
      "Aplicación para registrar hábitos diarios, ver rachas y revisar el progreso semanal.",
    description:
      "Un tablero personal donde cada hábito tiene un objetivo, un historial y una racha. El enfoque estuvo en que el registro diario tomara menos de diez segundos y en que el resumen semanal se entendiera de un vistazo.",
    year: "2026",
    role: "Diseño y desarrollo",
    stack: ["Astro", "TypeScript", "CSS"],
    featured: true,
    liveUrl: "#",
    repoUrl: "#",
    accent: "#c45c26",
  },
  {
    slug: "inventario-api",
    title: "API de inventario",
    summary:
      "Servicio REST para controlar existencias, movimientos y alertas de stock bajo.",
    description:
      "Una API pensada para un pequeño almacén: altas de productos, entradas y salidas, y un endpoint de alertas. Documenté los contratos y dejé datos de ejemplo para probar el flujo completo.",
    year: "2025",
    role: "Backend",
    stack: ["Node.js", "TypeScript", "PostgreSQL"],
    featured: true,
    repoUrl: "#",
    accent: "#2f6f6a",
  },
  {
    slug: "recetario",
    title: "Recetario de casa",
    summary:
      "Sitio estático para organizar recetas por tiempo, ingredientes y ocasión.",
    description:
      "Un recetario familiar con búsqueda por ingrediente y fichas imprimibles. Prioricé la lectura en el teléfono y una navegación simple para quien cocina con las manos ocupadas.",
    year: "2025",
    role: "Frontend",
    stack: ["Astro", "Markdown", "CSS"],
    featured: true,
    liveUrl: "#",
    accent: "#8a4b2f",
  },
  {
    slug: "metricas-equipo",
    title: "Métricas de equipo",
    summary:
      "Tablero interno para seguir entregas, bloqueos y carga de trabajo semanal.",
    description:
      "Un panel de lectura para el equipo: qué se entregó, qué está bloqueado y cómo se reparte el trabajo. Los datos de ejemplo muestran el tipo de vista que usaría un lead en la reunión de los lunes.",
    year: "2024",
    role: "Producto y frontend",
    stack: ["React", "TypeScript", "Charts"],
    featured: false,
    liveUrl: "#",
    repoUrl: "#",
    accent: "#3d4f7c",
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
