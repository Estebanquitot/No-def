import SlideShell from '@/components/SlideShell';
import { SlideTitle, SlideSubtitle } from '@/components/SlideShell';

const PROTAGONISTS = [
  { name: 'break', color: '#ff4d8d', desc: 'Interrumpir', symbol: '■' },
  { name: 'switch', color: '#00e5ff', desc: 'Seleccionar', symbol: '⇄' },
  { name: 'case', color: '#00ff9d', desc: 'Definir', symbol: '☰' },
];

export default function SlideIntro() {
  return (
    <SlideShell>
      <SlideTitle>¿Qué es el control de flujo?</SlideTitle>
      <SlideSubtitle>
        Las estructuras de control permiten modificar el flujo normal de ejecución de un programa.
      </SlideSubtitle>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl stagger">
        {PROTAGONISTS.map((p) => (
          <div
            key={p.name}
            className="glass-bright rounded-2xl p-6 md:p-8 group hover:scale-[1.03] transition-transform duration-300"
            style={{ borderColor: `${p.color}30` }}
          >
            <div
              className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl mb-4 font-mono"
              style={{ background: `${p.color}15`, color: p.color, border: `1px solid ${p.color}40` }}
            >
              {p.symbol}
            </div>
            <div className="font-mono text-2xl font-bold mb-1" style={{ color: p.color }}>{p.name}</div>
            <div className="text-[#8b96b8] text-sm uppercase tracking-wider mb-3">{p.desc}</div>
            <div className="h-1 w-12 rounded-full" style={{ background: p.color }} />
          </div>
        ))}
      </div>

      <div className="mt-8 max-w-3xl animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
        <div className="glass rounded-xl p-5 border-l-2" style={{ borderLeftColor: '#00e5ff' }}>
          <p className="text-base md:text-lg text-[#e6ecff] leading-relaxed">
            <span className="font-mono text-[#00e5ff]">»</span> Estas estructuras permiten controlar cómo y cuándo se ejecutan determinadas instrucciones.
          </p>
        </div>
      </div>
    </SlideShell>
  );
}
