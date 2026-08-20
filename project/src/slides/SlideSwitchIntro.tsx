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

export default function SlideSwitchIntro() {
  return (
    <SlideShell>
      <SectionBadge number="02" label="SWITCH" color="#00e5ff" />
      <SlideTitle color="#00e5ff">Seleccionar entre varias opciones</SlideTitle>
      <SlideSubtitle>
        <span className="font-mono text-[#00e5ff]">switch</span> permite ejecutar diferentes bloques de código dependiendo del valor de una expresión.
      </SlideSubtitle>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl items-center">
        {/* Flow */}
        <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <div className="text-xs font-mono text-[#5a6488] uppercase tracking-wider mb-4">Flujo de evaluación</div>
          <div className="flex flex-col items-center gap-1">
            <div className="px-5 py-2.5 rounded-lg glass-bright font-mono text-sm text-[#e6ecff]">EXPRESIÓN</div>
            <div className="text-[#5a6488] text-xl">↓</div>
            <div className="px-5 py-2.5 rounded-lg glass-bright font-mono text-sm text-[#00e5ff] border-[#00e5ff]/40">EVALUAR</div>
            <div className="text-[#5a6488] text-xl">↓</div>
            <div className="px-5 py-2.5 rounded-lg glass-bright font-mono text-sm text-[#e6ecff] border-[#7c5cff]/40">¿QUÉ VALOR?</div>
            <div className="text-[#5a6488] text-xl">↓</div>
            <div className="flex gap-2 flex-wrap justify-center">
              {['OPCIÓN 1', 'OPCIÓN 2', 'OPCIÓN 3'].map((o, i) => (
                <div key={o} className="px-3 py-1.5 rounded-lg bg-[#00e5ff]/10 text-[#00e5ff] font-mono text-xs border border-[#00e5ff]/30 animate-fade-in-up" style={{ animationDelay: `${0.4 + i * 0.1}s` }}>
                  {o}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Syntax */}
        <div className="animate-fade-in" style={{ animationDelay: '0.3s' }}>
          <div className="text-xs font-mono text-[#5a6488] uppercase tracking-wider mb-3">Sintaxis</div>
          <CodeBlock code={SYNTAX} label="C++" />
        </div>
      </div>
    </SlideShell>
  );
}
