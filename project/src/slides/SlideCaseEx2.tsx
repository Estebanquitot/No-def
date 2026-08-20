import SlideShell, { SectionBadge, SlideTitle, KeyIdea } from '@/components/SlideShell';
import CodeBlock from '@/components/CodeBlock';

const CODE = `#include <iostream>
using namespace std;

int main() {
    int categoria = 2;

    switch (categoria) {
        case 1:
            cout << "Estudiante" << endl;
            break;
        case 2:
            cout << "Profesor" << endl;
            break;
        case 3:
            cout << "Administrativo" << endl;
            break;
        default:
            cout << "Categoria desconocida" << endl;
    }
    return 0;
}`;

const RESULT = `Profesor`;

const RUN_STEPS = [
  'categoria = 2',
  'switch(categoria) → 2',
  'case 1 (Estudiante)? no',
  'case 2 (Profesor)? ¡sí! → "Profesor"',
  'break → fin',
];

export default function SlideCaseEx2() {
  return (
    <SlideShell>
      <SectionBadge number="03" label="CASE · EJEMPLO 02" color="#00ff9d" />
      <SlideTitle>Clasificación mediante opciones</SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-7xl">
        <div className="animate-fade-in-up" style={{ animationDelay: '0.15s' }}>
          <CodeBlock code={CODE} result={RESULT} runSteps={RUN_STEPS} />
        </div>

        <div className="flex flex-col gap-5 animate-fade-in-up" style={{ animationDelay: '0.25s' }}>
          <div className="glass-bright rounded-xl p-5">
            <div className="text-xs font-mono text-[#5a6488] uppercase tracking-wider mb-4">Clasificación</div>
            <div className="space-y-2">
              {[
                { c: 'case 1', label: 'Estudiante', icon: '🎓', active: false },
                { c: 'case 2', label: 'Profesor', icon: '👨‍🏫', active: true },
                { c: 'case 3', label: 'Administrativo', icon: '📋', active: false },
                { c: 'default', label: 'Desconocido', icon: '?', active: false },
              ].map((o) => (
                <div key={o.c} className={`flex items-center gap-3 px-4 py-2.5 rounded-lg border ${o.active ? 'bg-[#00ff9d]/10 border-[#00ff9d]/40 animate-pulse-glow' : 'bg-[#0b0f1a] border-[#1e2740]'}`}>
                  <span className="text-xl">{o.icon}</span>
                  <span className={`font-mono text-sm font-semibold ${o.active ? 'text-[#00ff9d]' : 'text-[#5a6488]'}`}>{o.c}</span>
                  <span className="text-[#5a6488]">→</span>
                  <span className={`font-mono text-sm ${o.active ? 'text-[#e6ecff] font-bold' : 'text-[#8b96b8]'}`}>{o.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="glass rounded-xl p-5 border-l-2 border-[#00ff9d]">
            <div className="text-xs font-mono text-[#00ff9d] uppercase tracking-wider mb-2">Explicación</div>
            <p className="text-base text-[#e6ecff] leading-relaxed">
              Cada <span className="font-mono text-[#00ff9d]">case</span> clasifica a una persona según su categoría. Con <span className="font-mono text-[#ffb800]">2</span>, se selecciona "Profesor" y <span className="font-mono text-[#ff4d8d]">break</span> termina el caso.
            </p>
          </div>

          <KeyIdea color="#00ff9d">
            <span className="font-mono text-[#00ff9d]">case</span> = una alternativa dentro de <span className="font-mono text-[#00e5ff]">switch</span>.
          </KeyIdea>
        </div>
      </div>
    </SlideShell>
  );
}
