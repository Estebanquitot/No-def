import SlideShell, { SectionBadge, SlideTitle, KeyIdea } from '@/components/SlideShell';
import CodeBlock from '@/components/CodeBlock';

const CODE = `#include <iostream>
using namespace std;

int main() {
    int i = 0;
    while (true) {
        cout << "Iteracion " << i << endl;
        if (i == 3) {
            break;
        }
        i++;
    }
    cout << "Ciclo terminado." << endl;
    return 0;
}`;

const RESULT = `Iteracion 0
Iteracion 1
Iteracion 2
Iteracion 3
Ciclo terminado.`;

const RUN_STEPS = [
  'i=0 → "Iteracion 0"',
  'i=1 → "Iteracion 1"',
  'i=2 → "Iteracion 2"',
  'i=3 → "Iteracion 3" → break',
  '→ "Ciclo terminado."',
];

export default function SlideBreakEx2() {
  return (
    <SlideShell>
      <SectionBadge number="01" label="BREAK · EJEMPLO 02" color="#ff4d8d" />
      <SlideTitle>break en un ciclo <span className="font-mono text-[#ff4d8d]">while</span></SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-7xl">
        <div className="animate-fade-in-up" style={{ animationDelay: '0.15s' }}>
          <CodeBlock code={CODE} result={RESULT} runSteps={RUN_STEPS} />
        </div>

        <div className="flex flex-col gap-5 animate-fade-in-up" style={{ animationDelay: '0.25s' }}>
          <div className="glass-bright rounded-xl p-5">
            <div className="text-xs font-mono text-[#5a6488] uppercase tracking-wider mb-4">Flujo del ciclo</div>
            <div className="flex flex-col gap-2">
              {['Iteracion 0', 'Iteracion 1', 'Iteracion 2', 'Iteracion 3'].map((s, i) => (
                <div key={s} className="flex items-center gap-2">
                  <div className="px-3 py-1.5 rounded-lg bg-[#00ff9d]/10 text-[#00ff9d] font-mono text-sm border border-[#00ff9d]/30">{s}</div>
                  {i < 3 && <span className="text-[#5a6488]">→</span>}
                </div>
              ))}
              <div className="flex items-center gap-2 mt-1">
                <span className="text-[#5a6488]">→</span>
                <div className="px-3 py-1.5 rounded-lg bg-[#ff4d8d]/10 text-[#ff4d8d] font-mono text-sm font-bold border border-[#ff4d8d]/30 animate-pulse-glow">
                  break → DETENIDO
                </div>
              </div>
            </div>
          </div>

          <div className="glass rounded-xl p-5 border-l-2 border-[#ff4d8d]">
            <div className="text-xs font-mono text-[#ff4d8d] uppercase tracking-wider mb-2">Explicación</div>
            <p className="text-base text-[#e6ecff] leading-relaxed">
              El ciclo <span className="font-mono text-[#ff4d8d]">while(true)</span> sería infinito, pero <span className="font-mono text-[#ff4d8d]">break</span> lo detiene cuando <span className="font-mono text-[#ffb800]">i == 3</span>. Luego el programa continúa con la siguiente instrucción.
            </p>
          </div>

          <KeyIdea color="#ff4d8d">
            <span className="font-mono text-[#ff4d8d]">break</span> = detener la ejecución.
          </KeyIdea>
        </div>
      </div>
    </SlideShell>
  );
}
