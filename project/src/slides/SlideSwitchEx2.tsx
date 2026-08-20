import SlideShell, { SectionBadge, SlideTitle, KeyIdea } from '@/components/SlideShell';
import CodeBlock from '@/components/CodeBlock';

const CODE = `#include <iostream>
using namespace std;

int main() {
    int dia = 3;
    switch (dia) {
        case 1:
            cout << "Lunes" << endl;
            break;
        case 2:
            cout << "Martes" << endl;
            break;
        case 3:
            cout << "Miercoles" << endl;
            break;
        case 4:
            cout << "Jueves" << endl;
            break;
        case 5:
            cout << "Viernes" << endl;
            break;
        default:
            cout << "Fin de semana" << endl;
    }
    return 0;
}`;

const RESULT = `Miercoles`;

const RUN_STEPS = [
  'dia = 3',
  'switch(dia) → evalúa 3',
  'case 1? no',
  'case 2? no',
  'case 3? ¡sí! → "Miercoles"',
  'break → fin',
];

export default function SlideSwitchEx2() {
  return (
    <SlideShell>
      <SectionBadge number="02" label="SWITCH · EJEMPLO 02" color="#00e5ff" />
      <SlideTitle>Día de la semana</SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-7xl">
        <div className="animate-fade-in-up" style={{ animationDelay: '0.15s' }}>
          <CodeBlock code={CODE} result={RESULT} runSteps={RUN_STEPS} />
        </div>

        <div className="flex flex-col gap-5 animate-fade-in-up" style={{ animationDelay: '0.25s' }}>
          {/* Visual: switch finding the case */}
          <div className="glass-bright rounded-xl p-5">
            <div className="text-xs font-mono text-[#5a6488] uppercase tracking-wider mb-4">switch encontrando el caso</div>
            <div className="space-y-2">
              {[
                { v: 'case 1', r: 'Lunes', match: false },
                { v: 'case 2', r: 'Martes', match: false },
                { v: 'case 3', r: 'Miercoles', match: true },
                { v: 'case 4', r: 'Jueves', match: false },
                { v: 'case 5', r: 'Viernes', match: false },
              ].map((c) => (
                <div key={c.v} className="flex items-center gap-3">
                  <div
                    className={`px-3 py-1.5 rounded-lg font-mono text-sm border ${c.match ? 'bg-[#00ff9d]/15 text-[#00ff9d] border-[#00ff9d]/40 animate-pulse-glow' : 'bg-[#0b0f1a] text-[#5a6488] border-[#1e2740]'}`}
                  >
                    {c.v}
                  </div>
                  <span className="text-[#5a6488] text-xs">→</span>
                  <span className={`font-mono text-sm ${c.match ? 'text-[#00ff9d] font-bold' : 'text-[#5a6488]'}`}>{c.r}</span>
                  {c.match && <span className="text-[#00ff9d] text-xs ml-auto font-mono">✓ MATCH</span>}
                </div>
              ))}
            </div>
          </div>

          <div className="glass rounded-xl p-5 border-l-2 border-[#00e5ff]">
            <div className="text-xs font-mono text-[#00e5ff] uppercase tracking-wider mb-2">Explicación</div>
            <p className="text-base text-[#e6ecff] leading-relaxed">
              <span className="font-mono text-[#00e5ff]">switch</span> compara <span className="font-mono text-[#ffb800]">dia</span> con cada <span className="font-mono text-[#00ff9d]">case</span>. Cuando encuentra coincidencia (<span className="font-mono text-[#ffb800]">3</span>), ejecuta ese bloque y <span className="font-mono text-[#ff4d8d]">break</span> lo finaliza.
            </p>
          </div>

          <KeyIdea color="#00e5ff">
            <span className="font-mono text-[#00e5ff]">switch</span> = seleccionar una opción.
          </KeyIdea>
        </div>
      </div>
    </SlideShell>
  );
}
