import SlideShell, { SectionBadge, SlideTitle } from '@/components/SlideShell';
import CodeBlock from '@/components/CodeBlock';

const CODE = `#include <iostream>
using namespace std;

int main() {
    int operacion = 2;
    int a = 10, b = 5;

    switch (operacion) {
        case 1:
            cout << "Suma: " << a + b << endl;
            break;
        case 2:
            cout << "Resta: " << a - b << endl;
            break;
        case 3:
            cout << "Multiplicacion: " << a * b << endl;
            break;
        case 4:
            cout << "Division: " << a / b << endl;
            break;
        default:
            cout << "Operacion no valida." << endl;
    }
    return 0;
}`;

const RESULT = `Resta: 5`;

const RUN_STEPS = [
  'operacion = 2',
  'switch(operacion) → 2',
  'case 1 (Suma)? no',
  'case 2 (Resta)? ¡sí! → "Resta: 5"',
  'break → fin',
];

export default function SlideCaseEx1() {
  return (
    <SlideShell>
      <SectionBadge number="03" label="CASE · EJEMPLO 01" color="#00ff9d" />
      <SlideTitle>Selección de operación</SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-7xl">
        <div className="animate-fade-in-up" style={{ animationDelay: '0.15s' }}>
          <CodeBlock code={CODE} result={RESULT} runSteps={RUN_STEPS} />
        </div>

        <div className="flex flex-col gap-5 animate-fade-in-up" style={{ animationDelay: '0.25s' }}>
          {/* Case → operation mapping */}
          <div className="glass-bright rounded-xl p-5">
            <div className="text-xs font-mono text-[#5a6488] uppercase tracking-wider mb-4">Cada case = una operación</div>
            <div className="space-y-2">
              {[
                { c: 'case 1', op: 'Suma', r: '10 + 5 = 15', active: false },
                { c: 'case 2', op: 'Resta', r: '10 - 5 = 5', active: true },
                { c: 'case 3', op: 'Multiplicación', r: '10 × 5 = 50', active: false },
                { c: 'case 4', op: 'División', r: '10 / 5 = 2', active: false },
              ].map((o) => (
                <div key={o.c} className={`flex items-center gap-3 px-3 py-2 rounded-lg border ${o.active ? 'bg-[#00ff9d]/10 border-[#00ff9d]/40 animate-pulse-glow' : 'bg-[#0b0f1a] border-[#1e2740]'}`}>
                  <span className={`font-mono text-sm font-semibold ${o.active ? 'text-[#00ff9d]' : 'text-[#5a6488]'}`}>{o.c}</span>
                  <span className="text-[#5a6488]">→</span>
                  <span className={`font-mono text-sm ${o.active ? 'text-[#e6ecff]' : 'text-[#8b96b8]'}`}>{o.op}</span>
                  <span className="ml-auto font-mono text-sm text-[#ffb800]">{o.r}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="glass rounded-xl p-5 border-l-2 border-[#00ff9d]">
            <div className="text-xs font-mono text-[#00ff9d] uppercase tracking-wider mb-2">Explicación</div>
            <p className="text-base text-[#e6ecff] leading-relaxed">
              Cada <span className="font-mono text-[#00ff9d]">case</span> representa una operación distinta. Al elegir <span className="font-mono text-[#ffb800]">2</span>, se ejecuta el bloque de resta y <span className="font-mono text-[#ff4d8d]">break</span> finaliza el caso.
            </p>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}
