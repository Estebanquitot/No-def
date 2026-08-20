import { useEffect, useState } from 'react';
import SlideShell, { SectionBadge, SlideTitle } from '@/components/SlideShell';
import CodeBlock from '@/components/CodeBlock';

const CODE = `#include <iostream>
using namespace std;

int main() {
    int opcion;

    cout << "MENU" << endl;
    cout << "1. Saludar" << endl;
    cout << "2. Mostrar mensaje" << endl;
    cout << "3. Salir" << endl;

    cin >> opcion;

    switch (opcion) {
        case 1:
            cout << "Hola!" << endl;
            break;
        case 2:
            cout << "Bienvenido al programa." << endl;
            break;
        case 3:
            cout << "Saliendo..." << endl;
            break;
        default:
            cout << "Opcion no valida." << endl;
    }
    return 0;
}`;

const RESULT = `MENU
1. Saludar
2. Mostrar mensaje
3. Salir
2
Bienvenido al programa.`;

const RUN_STEPS = [
  '1. Usuario introduce: 2',
  '2. switch recibe el valor 2',
  '3. case identifica la alternativa',
  '4. Se ejecuta el código del case 2',
  '5. break termina el caso',
  '6. El programa continúa',
];

export default function SlideIntegrador() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    setStep(0);
    const t = setInterval(() => {
      setStep((s) => (s < 6 ? s + 1 : s));
    }, 800);
    return () => clearInterval(t);
  }, []);

  return (
    <SlideShell>
      <SectionBadge number="04" label="EJEMPLO INTEGRADOR" color="#7c5cff" />
      <SlideTitle>Los tres trabajando juntos</SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-7xl">
        <div className="animate-fade-in-up" style={{ animationDelay: '0.15s' }}>
          <CodeBlock code={CODE} result={RESULT} runSteps={RUN_STEPS} />
        </div>

        <div className="flex flex-col gap-5 animate-fade-in-up" style={{ animationDelay: '0.25s' }}>
          {/* Animated flow */}
          <div className="glass-bright rounded-xl p-5">
            <div className="text-xs font-mono text-[#5a6488] uppercase tracking-wider mb-4">Flujo completo</div>
            <div className="space-y-2.5">
              {[
                { n: 1, label: 'Usuario introduce una opción', color: '#e6ecff' },
                { n: 2, label: 'switch recibe el valor', color: '#00e5ff' },
                { n: 3, label: 'case identifica la alternativa', color: '#00ff9d' },
                { n: 4, label: 'Se ejecuta el código', color: '#7c5cff' },
                { n: 5, label: 'break termina el caso', color: '#ff4d8d' },
                { n: 6, label: 'El programa continúa', color: '#ffb800' },
              ].map((s) => (
                <div
                  key={s.n}
                  className={`flex items-center gap-3 transition-all duration-500 ${step >= s.n ? 'opacity-100 translate-x-0' : 'opacity-20 -translate-x-3'}`}
                >
                  <div
                    className="w-7 h-7 rounded-lg flex items-center justify-center font-mono text-xs font-bold flex-shrink-0"
                    style={{ background: `${s.color}15`, color: s.color, border: `1px solid ${s.color}40` }}
                  >
                    {s.n}
                  </div>
                  <span className="font-mono text-sm" style={{ color: step >= s.n ? s.color : '#5a6488' }}>{s.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="glass rounded-xl p-5 border-l-2 border-[#7c5cff]">
            <div className="text-xs font-mono text-[#7c5cff] uppercase tracking-wider mb-2">Explicación</div>
            <p className="text-base text-[#e6ecff] leading-relaxed">
              Este programa combina <span className="font-mono text-[#00e5ff]">switch</span>, <span className="font-mono text-[#00ff9d]">case</span> y <span className="font-mono text-[#ff4d8d]">break</span> para crear un menú funcional en C++.
            </p>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}
