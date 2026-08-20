import { ReactNode } from 'react';

interface SlideShellProps {
  children: ReactNode;
  className?: string;
}

export default function SlideShell({ children, className = '' }: SlideShellProps) {
  return (
    <div className={`relative w-full h-full flex flex-col justify-center px-6 md:px-12 lg:px-20 py-16 md:py-12 ${className}`}>
      {children}
    </div>
  );
}

interface SectionBadgeProps {
  number: string;
  label: string;
  color: string;
}

export function SectionBadge({ number, label, color }: SectionBadgeProps) {
  return (
    <div className="flex items-center gap-3 mb-6 animate-fade-in-up">
      <div
        className="flex items-center gap-2.5 px-3.5 py-1.5 rounded-full glass-bright"
        style={{ borderColor: `${color}40` }}
      >
        <span className="font-mono text-sm font-bold" style={{ color }}>{number}</span>
        <span className="w-px h-3.5 bg-[#2d3a5f]" />
        <span className="font-mono text-sm font-semibold tracking-wider" style={{ color }}>{label}</span>
      </div>
    </div>
  );
}

interface SlideTitleProps {
  children: ReactNode;
  color?: string;
  className?: string;
}

export function SlideTitle({ children, color = '#e6ecff', className = '' }: SlideTitleProps) {
  return (
    <h1
      className={`text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-4 animate-fade-in-up ${className}`}
      style={{ color, animationDelay: '0.08s' }}
    >
      {children}
    </h1>
  );
}

interface SlideSubtitleProps {
  children: ReactNode;
  className?: string;
}

export function SlideSubtitle({ children, className = '' }: SlideSubtitleProps) {
  return (
    <p
      className={`text-lg md:text-xl text-[#8b96b8] mb-8 animate-fade-in-up ${className}`}
      style={{ animationDelay: '0.16s' }}
    >
      {children}
    </p>
  );
}

interface KeyIdeaProps {
  children: ReactNode;
  color?: string;
}

export function KeyIdea({ children, color = '#00e5ff' }: KeyIdeaProps) {
  return (
    <div
      className="mt-6 glass-bright rounded-xl p-5 flex items-start gap-4 animate-scale-in"
      style={{ borderColor: `${color}30`, animationDelay: '0.3s' }}
    >
      <div className="flex-shrink-0 mt-0.5">
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center font-mono font-bold text-sm"
          style={{ background: `${color}15`, color, border: `1px solid ${color}40` }}
        >
          ★
        </div>
      </div>
      <div>
        <div className="text-xs font-mono uppercase tracking-wider mb-1.5" style={{ color }}>Idea clave</div>
        <div className="text-base md:text-lg text-[#e6ecff]">{children}</div>
      </div>
    </div>
  );
}
