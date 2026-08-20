import { useEffect, useState } from 'react';
import SlideShell, { SlideTitle } from '@/components/SlideShell';

export default function SlideTogether() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    setStep(0);
    const t = setInterval(() => {
      setStep((s) => (s < 5 ? s + 1 : s));
    }, 700);
    return () => clearInterval(t);
  }, []);

  const active = (n: number) => step >= n;

  return (
    <SlideShell>
      <div className="text-center mb-6">
        <div className="font-mono text-xs text-[#7c5cff] uppercase tracking-widest mb-2 animate-fade-in">Integración</div>
        <SlideTitle className="text-center">¿Cómo trabajan juntos?</SlideTitle>
      </div>

      {/* Flow diagram */}
      <div className="flex flex-col items-center gap-1 max-w-3xl mx-auto">
        {/* SWITCH */}
        <div
          className={`px-6 py-3 rounded-xl glass-bright font-mono text-base md:text-lg font-bold transition-all duration-500 ${active(0) ? 'opacity-100 scale-100' : 'opacity-30 scale-95'}`}
          style={{ borderColor: '#00e5ff60', color: '#00e5ff', background: active(0) ? '#00e5ff15' : undefined }}
        >
          SWITCH
        </div>
        {active(0) && <div className="text-[#5a6488] text-xl animate-fade-in">↓</div>}

        <div className={`text-sm text-[#8b96b8] font-mono transition-opacity duration-500 ${active(1) ? 'opacity-100' : 'opacity-20'}`}>
          Evalúa una expresión
        </div>
        {active(1) && <div className="text-[#5a6488] text-xl animate-fade-in">↓</div>}

        {/* Three CASEs */}
        <div className="flex gap-3 md:gap-5">
          {['CASE 1', 'CASE 2', 'CASE 3'].map((c, i) => (
            <div key={c} className="flex flex-col items-center">
              <div
                className={`px-4 py-2.5 rounded-xl glass-bright font-mono text-sm md:text-base font-bold transition-all duration-500 ${active(2) ? 'opacity-100 scale-100' : 'opacity-30 scale-90'}`}
                style={{ borderColor: '#00ff9d60', color: '#00ff9d', background: active(2) ? '#00ff9d10' : undefined }}
              >
                {c}
              </div>
            </div>
          ))}
        </div>
        {active(2) && <div className="text-[#5a6488] text-xl animate-fade-in">↓</div>}

        {/* BREAK */}
        <div
          className={`px-6 py-3 rounded-xl glass-bright font-mono text-base md:text-lg font-bold transition-all duration-500 ${active(3) ? 'opacity-100 scale-100' : 'opacity-30 scale-95'}`}
          style={{ borderColor: '#ff4d8d60', color: '#ff4d8d', background: active(3) ? '#ff4d8d15' : undefined }}
        >
          BREAK
        </div>
        {active(3) && <div className="text-[#5a6488] text-xl animate-fade-in">↓</div>}

        {/* FIN */}
        <div
          className={`px-6 py-3 rounded-xl glass-bright font-mono text-base md:text-lg font-bold transition-all duration-500 ${active(4) ? 'opacity-100 scale-100' : 'opacity-30 scale-95'}`}
          style={{ borderColor: '#ffb80060', color: '#ffb800', background: active(4) ? '#ffb80015' : undefined }}
        >
          FIN
        </div>
      </div>

      {/* Explanation cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto mt-8 stagger">
        <div className="glass-bright rounded-xl p-4 text-center" style={{ borderColor: '#00e5ff30' }}>
          <div className="font-mono text-lg font-bold text-[#00e5ff] mb-1">SWITCH</div>
          <div className="text-sm text-[#8b96b8]">Decide qué opción evaluar.</div>
        </div>
        <div className="glass-bright rounded-xl p-4 text-center" style={{ borderColor: '#00ff9d30' }}>
          <div className="font-mono text-lg font-bold text-[#00ff9d] mb-1">CASE</div>
          <div className="text-sm text-[#8b96b8]">Define las diferentes alternativas.</div>
        </div>
        <div className="glass-bright rounded-xl p-4 text-center" style={{ borderColor: '#ff4d8d30' }}>
          <div className="font-mono text-lg font-bold text-[#ff4d8d] mb-1">BREAK</div>
          <div className="text-sm text-[#8b96b8]">Finaliza la ejecución del caso.</div>
        </div>
      </div>
    </SlideShell>
  );
}
