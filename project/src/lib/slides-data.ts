export interface SlideMeta {
  id: string;
  title: string;
  section: string;
  sectionColor: string;
}

export const SLIDES_META: SlideMeta[] = [
  { id: 'cover', title: 'Portada', section: 'Inicio', sectionColor: '#00e5ff' },
  { id: 'intro', title: '¿Qué es el control de flujo?', section: 'Inicio', sectionColor: '#00e5ff' },
  { id: 'break-intro', title: '01 / BREAK', section: 'Break', sectionColor: '#ff4d8d' },
  { id: 'break-ex1', title: 'Ejemplo 01 · break en for', section: 'Break', sectionColor: '#ff4d8d' },
  { id: 'break-ex2', title: 'Ejemplo 02 · break en while', section: 'Break', sectionColor: '#ff4d8d' },
  { id: 'switch-intro', title: '02 / SWITCH', section: 'Switch', sectionColor: '#00e5ff' },
  { id: 'switch-ex1', title: 'Ejemplo 01 · Menú', section: 'Switch', sectionColor: '#00e5ff' },
  { id: 'switch-ex2', title: 'Ejemplo 02 · Día de la semana', section: 'Switch', sectionColor: '#00e5ff' },
  { id: 'case-intro', title: '03 / CASE', section: 'Case', sectionColor: '#00ff9d' },
  { id: 'case-ex1', title: 'Ejemplo 01 · Operación', section: 'Case', sectionColor: '#00ff9d' },
  { id: 'case-ex2', title: 'Ejemplo 02 · Clasificación', section: 'Case', sectionColor: '#00ff9d' },
  { id: 'together', title: '¿Cómo trabajan juntos?', section: 'Integración', sectionColor: '#7c5cff' },
  { id: 'integrador', title: '04 / Ejemplo Integrador', section: 'Integración', sectionColor: '#7c5cff' },
  { id: 'comparacion', title: 'Comparación final', section: 'Conclusión', sectionColor: '#ffb800' },
  { id: 'conclusion', title: 'En resumen', section: 'Conclusión', sectionColor: '#ffb800' },
];

export const SECTIONS = [
  { name: 'Inicio', color: '#00e5ff', icon: 'Home' },
  { name: 'Break', color: '#ff4d8d', icon: 'Square' },
  { name: 'Switch', color: '#00e5ff', icon: 'GitBranch' },
  { name: 'Case', color: '#00ff9d', icon: 'ListTree' },
  { name: 'Integración', color: '#7c5cff', icon: 'Workflow' },
  { name: 'Conclusión', color: '#ffb800', icon: 'CheckCircle' },
];
