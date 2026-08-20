import { useState, useMemo, useRef, useEffect } from 'react';
import { tokenizeCpp, TOKEN_COLORS } from '@/lib/highlight';
import { Check, Copy, Play, Terminal } from 'lucide-react';

interface CodeBlockProps {
  code: string;
  label?: string;
  result?: string;
  runSteps?: string[];
  className?: string;
  delay?: number;
}

export default function CodeBlock({ code, label = 'C++', result, runSteps, className = '', delay = 0 }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const [running, setRunning] = useState(false);
  const [runIndex, setRunIndex] = useState(-1);
  const [runDone, setRunDone] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const lines = useMemo(() => {
    const tokens = tokenizeCpp(code);
    // Split tokens into lines
    const result: { type: string; value: string }[][] = [[]];
    for (const t of tokens) {
      if (t.value.includes('\n')) {
        const parts = t.value.split('\n');
        for (let p = 0; p < parts.length; p++) {
          if (p > 0) result.push([]);
          if (parts[p]) result[result.length - 1].push({ type: t.type, value: parts[p] });
        }
      } else {
        result[result.length - 1].push({ type: t.type, value: t.value });
      }
    }
    return result;
  }, [code]);

  useEffect(() => {
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // fallback
      const ta = document.createElement('textarea');
      ta.value = code;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch {}
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  const handleRun = () => {
    if (running || !runSteps || runSteps.length === 0) return;
    setRunning(true);
    setRunIndex(-1);
    setRunDone(false);
    let idx = 0;
    const step = () => {
      setRunIndex(idx);
      if (idx < runSteps.length - 1) {
        idx++;
        timerRef.current = setTimeout(step, 650);
      } else {
        timerRef.current = setTimeout(() => {
          setRunning(false);
          setRunDone(true);
        }, 800);
      }
    };
    step();
  };

  const resetRun = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setRunning(false);
    setRunIndex(-1);
    setRunDone(false);
  };

  return (
    <div className={`glass-bright rounded-xl overflow-hidden ${className}`} style={{ animationDelay: `${delay}ms` }}>
      {/* Title bar */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#1e2740] bg-[#0b0f1a]/80">
        <div className="flex items-center gap-2.5">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-[#ff5f56]" />
            <span className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
            <span className="w-3 h-3 rounded-full bg-[#27c93f]" />
          </div>
          <span className="text-xs font-mono text-[#8b96b8] ml-2">{label}</span>
        </div>
        <div className="flex items-center gap-2">
          {runSteps && runSteps.length > 0 && (
            <button
              onClick={running ? resetRun : handleRun}
              className="flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-md bg-[#00ff9d]/10 text-[#00ff9d] border border-[#00ff9d]/30 hover:bg-[#00ff9d]/20 transition-colors"
            >
              {running ? '■ Stop' : <><Play size={12} /> Ejecutar</>}
            </button>
          )}
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-md bg-[#1e2740]/60 text-[#8b96b8] hover:text-[#00e5ff] hover:bg-[#00e5ff]/10 transition-colors"
          >
            {copied ? <><Check size={12} className="text-[#00ff9d]" /> <span className="text-[#00ff9d]">Copiado</span></> : <><Copy size={12} /> Copiar</>}
          </button>
        </div>
      </div>

      {/* Code body */}
      <div className="flex text-sm font-mono leading-relaxed bg-[#0b0f1a] max-h-[52vh] overflow-auto">
        {/* Line numbers */}
        <div className="flex-shrink-0 select-none text-right pr-3 pl-4 py-3 text-[#3a4565] border-r border-[#1e2740]">
          {lines.map((_, i) => (
            <div key={i} className="leading-relaxed">{i + 1}</div>
          ))}
        </div>
        {/* Code */}
        <div className="flex-1 py-3 pr-4 pl-4 overflow-x-auto">
          {lines.map((line, i) => (
            <div key={i} className="leading-relaxed whitespace-pre">
              {line.length === 0 ? <span>&nbsp;</span> : line.map((tok, j) => (
                <span key={j} style={{ color: TOKEN_COLORS[tok.type as keyof typeof TOKEN_COLORS] || '#e6ecff' }}>
                  {tok.value}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Run simulation / result */}
      {runSteps && runSteps.length > 0 && (running || runDone) && (
        <div className="border-t border-[#1e2740] bg-[#05070d] px-4 py-3 font-mono text-sm animate-fade-in">
          <div className="flex items-center gap-2 mb-2 text-[#5a6488] text-xs uppercase tracking-wider">
            <Terminal size={12} /> Simulación
          </div>
          <div className="space-y-1">
            {runSteps.map((step, i) => (
              <div
                key={i}
                className={`transition-all duration-300 ${i <= runIndex ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2'}`}
              >
                <span className={i === runIndex && running ? 'text-[#00e5ff]' : i < runIndex || runDone ? 'text-[#00ff9d]' : 'text-[#8b96b8]'}>
                  {i === runIndex && running ? '▶ ' : i < runIndex || runDone ? '✓ ' : ''}
                </span>
                <span className={i === runIndex && running ? 'text-[#00e5ff]' : 'text-[#e6ecff]'}>{step}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Static result output */}
      {result && !running && !runDone && (
        <div className="border-t border-[#1e2740] bg-[#05070d] px-4 py-3 font-mono text-sm animate-fade-in">
          <div className="flex items-center gap-2 mb-2 text-[#5a6488] text-xs uppercase tracking-wider">
            <Terminal size={12} /> Salida
          </div>
          <pre className="text-[#00ff9d] whitespace-pre-wrap leading-relaxed">{result}</pre>
        </div>
      )}
    </div>
  );
}
