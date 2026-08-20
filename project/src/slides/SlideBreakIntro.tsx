import SlideShell, { SectionBadge, SlideTitle, SlideSubtitle } from '@/components/SlideShell';
import FlowDiagram from '@/components/FlowDiagram';

export default function SlideBreakIntro() {
  return (
    <SlideShell>
      <SectionBadge number="01" label="BREAK" color="#ff4d8d" />
      <SlideTitle color="#ff4d8d">Interrumpir la ejecución</SlideTitle>
      <SlideSubtitle>
        <span className="font-mono text-[#ff4d8d]">break</span> permite detener inmediatamente la ejecución de un ciclo o salir de una estructura <span className="font-mono text-[#ff4d8d]">switch</span>.
      </SlideSubtitle>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center max-w-6xl">
        {/* Syntax */}
        <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <div className="text-xs font-mono text-[#5a6488] uppercase tracking-wider mb-3">Sintaxis</div>
          <div className="glass-bright rounded-xl overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-2.5 border-b border-[#1e2740] bg-[#0b0f1a]/80">
              <div className="flex gap-1.5">
                <span className="w-3 h-3 rounded-full bg-[#ff5f56]" />
                <span className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                <span className="w-3 h-3 rounded-full bg-[#27c93f]" />
              </div>
              <span className="text-xs font-mono text-[#8b96b8] ml-2">C++</span>
            </div>
            <div className="p-5 font-mono text-lg">
              <span className="text-[#ff4d8d] font-bold">break</span><span className="text-[#8b96b8]">;</span>
            </div>
          </div>
        </div>

        {/* Flow */}
        <div className="animate-fade-in" style={{ animationDelay: '0.35s' }}>
          <div className="text-xs font-mono text-[#5a6488] uppercase tracking-wider mb-3 text-center md:text-left">Flujo de ejecución</div>
          <FlowDiagram
            color="#ff4d8d"
            steps={[
              { label: 'EJECUTANDO' },
              { label: '↓', highlight: false },
              { label: '↓', highlight: false },
              { label: 'BREAK', highlight: true, color: '#ff4d8d' },
              { label: '↓', highlight: false },
              { label: 'DETENER', highlight: true, color: '#ff6b3d' },
            ]}
          />
        </div>
      </div>
    </SlideShell>
  );
}
