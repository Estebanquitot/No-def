import { useEffect, useState } from 'react';

const CODE_LINES = [
  '#include <iostream>',
  'using namespace std;',
  '',
  'int main() {',
  '    // Control de flujo',
  '    for (int i = 0; i < 3; i++) {',
  '        switch (i) {',
  '            case 0: break;',
  '            case 1: continue;',
  '            default: cout << i;',
  '        }',
  '    }',
  '    return 0;',
  '}',
];

export default function SlideCover() {
  const [visibleLines, setVisibleLines] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setVisibleLines((v) => (v < CODE_LINES.length ? v + 1 : v));
    }, 120);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="relative w-full h-full flex flex-col justify-center px-6 md:px-12 lg:px-20 overflow-hidden">
      {/* Floating code background */}
      <div className="absolute inset-0 flex items-center justify-end opacity-[0.07] pointer-events-none overflow-hidden">
        <pre className="font-mono text-xs md:text-sm text-[#00e5ff] leading-relaxed text-right pr-4">
          {CODE_LINES.slice(0, visibleLines).join('\n')}
          {visibleLines < CODE_LINES.length && <span className="animate-blink">▊</span>}
        </pre>
      </div>

      {/* Floating symbols */}
      <div className="absolute top-[15%] right-[8%] text-[#7c5cff]/15 text-6xl font-mono animate-float">{ }</div>
      <div className="absolute bottom-[20%] left-[10%] text-[#00e5ff]/15 text-5xl font-mono animate-float" style={{ animationDelay: '1s' }}>;;</div>
      <div className="absolute top-[60%] right-[15%] text-[#ff4d8d]/15 text-4xl font-mono animate-float" style={{ animationDelay: '2s' }}>→</div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl">
        <div className="flex items-center gap-3 mb-8 animate-fade-in-up">
          <div className="w-2 h-2 rounded-full bg-[#00ff9d] animate-pulse" />
          <span className="font-mono text-xs md:text-sm text-[#5a6488] tracking-widest uppercase">Programación de Computadores</span>
        </div>

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-[1.05] mb-4 animate-fade-in-up" style={{ animationDelay: '0.15s' }}>
          <span className="text-gradient-cyan">CONTROL DE FLUJO</span>
          <br />
          <span className="text-[#e6ecff]">EN C++</span>
        </h1>

        <div className="flex items-center gap-3 mb-12 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          <span className="font-mono text-lg md:text-2xl text-[#ff4d8d] font-semibold">break</span>
          <span className="text-[#3a4565] text-lg">·</span>
          <span className="font-mono text-lg md:text-2xl text-[#00e5ff] font-semibold">switch</span>
          <span className="text-[#3a4565] text-lg">·</span>
          <span className="font-mono text-lg md:text-2xl text-[#00ff9d] font-semibold">case</span>
        </div>

        <div className="space-y-2 animate-fade-in-up" style={{ animationDelay: '0.45s' }}>
          <div className="flex items-center gap-3 text-[#8b96b8]">
            <span className="font-mono text-xs text-[#5a6488]">$ autor</span>
            <span className="text-base md:text-lg">Presentado por: Esteban Zambrano </span>
          </div>
          <div className="flex items-center gap-3 text-[#8b96b8]">
            <span className="font-mono text-xs text-[#5a6488]">$ institucion</span>
            <span className="text-base md:text-lg">Universidad Antonio Nariño</span>
          </div>
        </div>

        <div className="mt-10 flex items-center gap-2 animate-fade-in" style={{ animationDelay: '0.8s' }}>
          <span className="font-mono text-xs text-[#5a6488]">~/flujo-c++ $</span>
          <span className="animate-blink text-[#00e5ff]">▊</span>
        </div>
      </div>
    </div>
  );
}
