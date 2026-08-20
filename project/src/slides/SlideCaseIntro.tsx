import SlideShell, { SectionBadge, SlideTitle, SlideSubtitle } from '@/components/SlideShell';
import CodeBlock from '@/components/CodeBlock';

const SYNTAX = `switch (expresion) {
    case valor1:
        // código
        break;
    case valor2:
        // código
        break;
    default:
        // código
}`;

export default function SlideCaseIntro() {
  return (
    <SlideShell>
      <SectionBadge number="03" label="CASE" color="#00ff9d" />
      <SlideTitle color="#00ff9d">Definir las alternativas</SlideTitle>
      <SlideSubtitle>
        <span className="font-mono text-[#00ff9d]">case</span> representa cada una de las posibles opciones que <span className="font-mono text-[#00e5ff]">switch</span> puede evaluar.
      </SlideSubtitle>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl items-center">
        {/* Important note */}
        <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <div className="glass-bright rounded-xl p-6 border-l-2 border-[#00ff9d]">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-[#00ff9d] font-mono text-xs uppercase tracking-wider">Importante</span>
            </div>
            <p className="text-base md:text-lg text-[#e6ecff] leading-relaxed">
              <span className="font-mono text-[#00ff9d]">case</span> <span className="text-[#ff4d8d] font-semibold">no</span> es una estructura independiente. Se utiliza dentro de <span className="font-mono text-[#00e5ff]">switch</span> para definir qué código ejecutar cuando la expresión coincide con un determinado valor.
            </p>
          </div>

          {/* Syntax */}
          <div className="mt-5">
            <div className="text-xs font-mono text-[#5a6488] uppercase tracking-wider mb-3">Sintaxis</div>
            <CodeBlock code={SYNTAX} label="C++" />
          </div>
        </div>

        {/* Tree visual */}
        <div className="animate-fade-in" style={{ animationDelay: '0.3s' }}>
          <div className="text-xs font-mono text-[#5a6488] uppercase tracking-wider mb-4">Estructura</div>
          <div className="glass-bright rounded-xl p-6 font-mono text-sm">
            <div className="flex items-center gap-3 mb-3">
              <div className="px-4 py-2 rounded-lg bg-[#00e5ff]/15 text-[#00e5ff] font-bold border border-[#00e5ff]/40">SWITCH</div>
            </div>
            <div className="ml-4 space-y-2">
              {[
                { label: 'CASE 1', color: '#00ff9d' },
                { label: 'CASE 2', color: '#00ff9d' },
                { label: 'CASE 3', color: '#00ff9d' },
                { label: 'DEFAULT', color: '#7c5cff' },
              ].map((c, i) => (
                <div key={c.label} className="flex items-center gap-2 animate-fade-in-up" style={{ animationDelay: `${0.4 + i * 0.12}s` }}>
                  <span className="text-[#5a6488]">├──</span>
                  <div className="px-3 py-1.5 rounded-lg border" style={{ background: `${c.color}10`, color: c.color, borderColor: `${c.color}40` }}>
                    {c.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}
