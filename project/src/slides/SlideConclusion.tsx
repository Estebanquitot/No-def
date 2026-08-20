import SlideShell, { SlideTitle } from '@/components/SlideShell';

const SUMMARY = [
  { name: 'break', arrow: 'Detiene.', color: '#ff4d8d' },
  { name: 'switch', arrow: 'Selecciona.', color: '#00e5ff' },
  { name: 'case', arrow: 'Define alternativas.', color: '#00ff9d' },
];

export default function SlideConclusion() {
  return (
    <SlideShell>
      <div className="text-center mb-8">
        <div className="font-mono text-xs text-[#ffb800] uppercase tracking-widest mb-2 animate-fade-in">Conclusión</div>
        <SlideTitle className="text-center">EN RESUMEN</SlideTitle>
      </div>

      <div className="flex flex-col items-center gap-3 max-w-2xl mx-auto stagger">
        {SUMMARY.map((s) => (
          <div key={s.name} className="flex items-center gap-4 w-full">
            <div
              className="flex-1 glass-bright rounded-xl px-6 py-4 font-mono text-xl md:text-2xl font-bold"
              style={{ color: s.color, borderColor: `${s.color}40` }}
            >
              {s.name}
            </div>
            <span className="text-[#5a6488] text-xl">→</span>
            <div className="flex-1 glass rounded-xl px-6 py-4 text-lg md:text-xl text-[#e6ecff]">
              {s.arrow}
            </div>
          </div>
        ))}
      </div>

      <div className="max-w-3xl mx-auto mt-8 animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
        <div className="glass-bright rounded-xl p-6 text-center">
          <p className="text-base md:text-lg text-[#e6ecff] leading-relaxed">
            Comprender estas estructuras permite controlar mejor el flujo de ejecución y construir programas más organizados.
          </p>
        </div>
      </div>

      {/* Thanks */}
      <div className="text-center mt-10 animate-scale-in" style={{ animationDelay: '0.8s' }}>
        <div className="inline-flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-[#00ff9d] animate-pulse" />
          <h2 className="text-4xl md:text-6xl font-extrabold text-gradient-cyan">Gracias</h2>
          <span className="w-2 h-2 rounded-full bg-[#00ff9d] animate-pulse" />
        </div>
        <div className="mt-4 flex items-center justify-center gap-2">
          <span className="font-mono text-xs text-[#5a6488]">~/flujo-c++ $</span>
          <span className="animate-blink text-[#00e5ff]">▊</span>
        </div>
      </div>
    </SlideShell>
  );
}
