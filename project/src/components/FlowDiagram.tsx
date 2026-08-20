interface FlowStep {
  label: string;
  highlight?: boolean;
  color?: string;
}

interface FlowDiagramProps {
  steps: FlowStep[];
  direction?: 'down' | 'right';
  color?: string;
}

export default function FlowDiagram({ steps, direction = 'down', color = '#00e5ff' }: FlowDiagramProps) {
  if (direction === 'right') {
    return (
      <div className="flex flex-wrap items-center gap-3 justify-center">
        {steps.map((step, i) => (
          <div key={i} className="flex items-center gap-3 animate-fade-in-up" style={{ animationDelay: `${0.1 + i * 0.12}s` }}>
            <div
              className={`px-4 py-2.5 rounded-lg glass-bright font-mono text-sm md:text-base ${step.highlight ? 'font-bold' : ''}`}
              style={{
                borderColor: step.highlight ? `${step.color || color}60` : '#1e2740',
                color: step.highlight ? (step.color || color) : '#e6ecff',
                background: step.highlight ? `${step.color || color}10` : undefined,
              }}
            >
              {step.label}
            </div>
            {i < steps.length - 1 && (
              <span className="text-[#5a6488] text-lg">→</span>
            )}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-1">
      {steps.map((step, i) => (
        <div key={i} className="flex flex-col items-center animate-fade-in-up" style={{ animationDelay: `${0.1 + i * 0.1}s` }}>
          <div
            className={`px-5 py-2.5 rounded-lg glass-bright font-mono text-sm md:text-base ${step.highlight ? 'font-bold' : ''}`}
            style={{
              borderColor: step.highlight ? `${step.color || color}60` : '#1e2740',
              color: step.highlight ? (step.color || color) : '#e6ecff',
              background: step.highlight ? `${step.color || color}10` : undefined,
            }}
          >
            {step.label}
          </div>
          {i < steps.length - 1 && (
            <div className="text-[#5a6488] text-xl py-0.5">↓</div>
          )}
        </div>
      ))}
    </div>
  );
}
