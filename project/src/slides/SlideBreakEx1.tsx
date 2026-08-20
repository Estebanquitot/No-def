import SlideShell, { SectionBadge, SlideTitle } from '@/components/SlideShell';
import CodeBlock from '@/components/CodeBlock';

const CODE = `#include <iostream>
using namespace std;

int main() {
    for (int i = 1; i <= 10; i++) {
        if (i == 5) {
            break;
        }
        cout << i << endl;
    }
    return 0;
}`;

const RESULT = `1
2
3
4`;

const RUN_STEPS = [
  'i = 1 → imprime 1',
  'i = 2 → imprime 2',
  'i = 3 → imprime 3',
  'i = 4 → imprime 4',
  'i = 5 → break → DETENIDO',
];

export default function SlideBreakEx1() {
  return (
    <SlideShell>
      <SectionBadge number="01" label="BREAK · EJEMPLO 01" color="#ff4d8d" />
      <SlideTitle>break en un ciclo <span className="font-mono text-[#ff4d8d]">for</span></SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-7xl">
        <div className="animate-fade-in-up" style={{ animationDelay: '0.15s' }}>
          <CodeBlock code={CODE} result={RESULT} runSteps={RUN_STEPS} />
        </div>

        <div className="flex flex-col gap-5 animate-fade-in-up" style={{ animationDelay: '0.25s' }}>
          {/* Flow visualization */}
          <div className="glass-bright rounded-xl p-5">
            <div className="text-xs font-mono text-[#5a6488] uppercase tracking-wider mb-4">Flujo del ciclo</div>
            <div className="flex items-center gap-2 flex-wrap">
              {['1', '2', '3', '4'].map((n) => (
                <div key={n} className="px-3 py-1.5 rounded-lg bg-[#00ff9d]/10 text-[#00ff9d] font-mono text-sm border border-[#00ff9d]/30">
                  {n}
                </div>
              ))}
              <span className="text-[#5a6488]">→</span>
              <div className="px-3 py-1.5 rounded-lg bg-[#ff4d8d]/10 text-[#ff4d8d] font-mono text-sm font-bold border border-[#ff4d8d]/30 animate-pulse-glow">
                i=5 STOP
              </div>
            </div>
          </div>

          {/* Explanation */}
          <div className="glass rounded-xl p-5 border-l-2 border-[#ff4d8d]">
            <div className="text-xs font-mono text-[#ff4d8d] uppercase tracking-wider mb-2">Explicación</div>
            <p className="text-base text-[#e6ecff] leading-relaxed">
              Cuando <span className="font-mono text-[#ff4d8d]">i</span> llega a <span className="font-mono text-[#ffb800]">5</span>, se ejecuta <span className="font-mono text-[#ff4d8d]">break</span> y el ciclo termina inmediatamente, sin imprimir el 5.
            </p>
          </div>

          {/* Result */}
          <div className="glass-bright rounded-xl p-5">
            <div className="text-xs font-mono text-[#5a6488] uppercase tracking-wider mb-2">Resultado</div>
            <pre className="font-mono text-[#00ff9d] text-base leading-relaxed">{RESULT}</pre>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}
