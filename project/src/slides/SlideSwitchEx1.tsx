import SlideShell, { SectionBadge, SlideTitle } from '@/components/SlideShell';
import CodeBlock from '@/components/CodeBlock';

const CODE = `#include <iostream>
using namespace std;

int main() {
    int opcion;
    cout << "===== MENU =====" << endl;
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

const RESULT = `===== MENU =====
1. Saludar
2. Mostrar mensaje
3. Salir
1
Hola!`;

const RUN_STEPS = [
  'Usuario selecciona: 1',
  'switch recibe el valor 1',
  'switch busca coincidencia...',
  'case 1 → "Hola!"',
  'break → fin del caso',
];

export default function SlideSwitchEx1() {
  return (
    <SlideShell>
      <SectionBadge number="02" label="SWITCH · EJEMPLO 01" color="#00e5ff" />
      <SlideTitle>Menú de opciones</SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-7xl">
        <div className="animate-fade-in-up" style={{ animationDelay: '0.15s' }}>
          <CodeBlock code={CODE} result={RESULT} runSteps={RUN_STEPS} />
        </div>

        <div className="flex flex-col gap-5 animate-fade-in-up" style={{ animationDelay: '0.25s' }}>
          {/* Menu visual */}
          <div className="glass-bright rounded-xl p-5">
            <div className="text-xs font-mono text-[#5a6488] uppercase tracking-wider mb-4">Menú</div>
            <div className="font-mono text-sm space-y-1.5">
              <div className="text-[#00e5ff]">===== MENÚ =====</div>
              <div className="text-[#e6ecff]"><span className="text-[#ffb800]">1.</span> Saludar</div>
              <div className="text-[#e6ecff]"><span className="text-[#ffb800]">2.</span> Mostrar mensaje</div>
              <div className="text-[#e6ecff]"><span className="text-[#ffb800]">3.</span> Salir</div>
            </div>
          </div>

          {/* Flow */}
          <div className="glass-bright rounded-xl p-5">
            <div className="text-xs font-mono text-[#5a6488] uppercase tracking-wider mb-4">Flujo de switch</div>
            <div className="flex flex-col gap-2 stagger">
              <div className="flex items-center gap-2">
                <span className="text-[#5a6488] font-mono text-xs">1.</span>
                <div className="px-3 py-1.5 rounded-lg bg-[#0b0f1a] text-[#e6ecff] font-mono text-sm">Usuario selecciona opción</div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#5a6488] font-mono text-xs">2.</span>
                <div className="px-3 py-1.5 rounded-lg bg-[#00e5ff]/10 text-[#00e5ff] font-mono text-sm border border-[#00e5ff]/30">switch recibe el valor</div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#5a6488] font-mono text-xs">3.</span>
                <div className="px-3 py-1.5 rounded-lg bg-[#0b0f1a] text-[#e6ecff] font-mono text-sm">switch busca coincidencia</div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#5a6488] font-mono text-xs">4.</span>
                <div className="px-3 py-1.5 rounded-lg bg-[#00ff9d]/10 text-[#00ff9d] font-mono text-sm border border-[#00ff9d]/30">se ejecuta el bloque correspondiente</div>
              </div>
            </div>
          </div>

          <div className="glass rounded-xl p-5 border-l-2 border-[#00e5ff]">
            <div className="text-xs font-mono text-[#00e5ff] uppercase tracking-wider mb-2">Explicación</div>
            <p className="text-base text-[#e6ecff] leading-relaxed">
              <span className="font-mono text-[#00e5ff]">switch</span> evalúa la variable <span className="font-mono text-[#ffb800]">opcion</span> y ejecuta el bloque del <span className="font-mono text-[#00ff9d]">case</span> que coincida con su valor.
            </p>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}
