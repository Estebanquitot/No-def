import SlideShell, { SlideTitle } from '@/components/SlideShell';

const CARDS = [
  {
    name: 'break',
    action: 'DETENER',
    desc: 'Permite interrumpir la ejecución.',
    color: '#ff4d8d',
    icon: '■',
  },
  {
    name: 'switch',
    action: 'SELECCIONAR',
    desc: 'Permite elegir entre varias alternativas.',
    color: '#00e5ff',
    icon: '⇄',
  },
  {
    name: 'case',
    action: 'DEFINIR',
    desc: 'Representa una alternativa dentro de switch.',
    color: '#00ff9d',
    icon: '☰',
  },
];

export default function SlideComparacion() {
  return (
    <SlideShell>
      <div className="text-center mb-8">
        <SlideTitle className="text-center">Comparación final</SlideTitle>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto stagger">
        {CARDS.map((c) => (
          <div
            key={c.name}
            className="glass-bright rounded-2xl p-6 md:p-8 text-center group hover:scale-[1.04] transition-transform duration-300"
            style={{ borderColor: `${c.color}30` }}
          >
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-5 font-mono"
              style={{ background: `${c.color}15`, color: c.color, border: `1px solid ${c.color}40` }}
            >
              {c.icon}
            </div>
            <div className="font-mono text-2xl font-bold mb-1" style={{ color: c.color }}>{c.name}</div>
            <div className="text-xs font-mono uppercase tracking-widest text-[#5a6488] mb-4">{c.action}</div>
            <div className="h-1 w-12 rounded-full mx-auto mb-4" style={{ background: c.color }} />
            <p className="text-sm md:text-base text-[#8b96b8] leading-relaxed">{c.desc}</p>
          </div>
        ))}
      </div>

      <div className="max-w-3xl mx-auto mt-8 animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
        <div className="glass rounded-xl p-5 text-center border-l-2 border-r-2" style={{ borderLeftColor: '#00e5ff', borderRightColor: '#ff4d8d' }}>
          <p className="text-base md:text-lg text-[#e6ecff] leading-relaxed">
            <span className="font-mono text-[#7c5cff]">»</span> Juntos permiten controlar el flujo de ejecución de un programa.
          </p>
        </div>
      </div>
    </SlideShell>
  );
}
