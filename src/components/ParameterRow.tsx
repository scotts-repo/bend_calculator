import React, { useEffect, useRef, useState } from 'react';
import { AlertTriangle } from 'lucide-react';
import { DEFAULT_K_FACTOR, formatDim } from '../utils/bendMath';

interface InputRowProps {
  label: string;
  value: number;
  decimals?: number;
  min?: number;
  max?: number;
  step?: number;
  onChange: (next: number) => void;
}

export const InputRow: React.FC<InputRowProps> = ({
  label,
  value,
  decimals = 3,
  min = 0,
  max = 9999,
  step = 0.001,
  onChange,
}) => {
  const [draft, setDraft] = useState(() => formatDim(value, decimals));
  const [focused, setFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!focused) {
      setDraft(formatDim(value, decimals));
    }
  }, [value, decimals, focused]);

  const handleRowClick = () => {
    inputRef.current?.focus();
  };

  const commitValue = (raw: string) => {
    const trimmed = raw.trim();
    if (trimmed === '' || trimmed === '.' || trimmed === '-') {
      setDraft(formatDim(value, decimals));
      return;
    }
    const parsed = Number(trimmed);
    if (!Number.isFinite(parsed)) {
      setDraft(formatDim(value, decimals));
      return;
    }
    const clamped = Math.max(min, Math.min(max, parsed));
    const finalVal = decimals === 0 ? Math.round(clamped) : clamped;
    onChange(finalVal);
    setDraft(formatDim(finalVal, decimals));
  };

  return (
    <div
      onClick={handleRowClick}
      className="flex items-center justify-between min-h-[46px] px-4 bg-[#f5f5f5] hover:bg-[#eeeeee] border-b border-[#d4d4d4] cursor-text transition-colors focus-within:bg-white focus-within:ring-1 focus-within:ring-inset focus-within:ring-[#0a74d4]"
    >
      <label className="text-[15px] text-[#222222] select-none pr-4 cursor-text">
        {label}
      </label>
      <input
        ref={inputRef}
        type="number"
        inputMode="decimal"
        step={step}
        min={min}
        max={max}
        aria-label={label}
        value={draft}
        onFocus={(e) => {
          setFocused(true);
          e.currentTarget.select();
        }}
        onChange={(e) => {
          const nextRaw = e.target.value;
          setDraft(nextRaw);
          const parsed = Number(nextRaw);
          if (nextRaw.trim() !== '' && Number.isFinite(parsed)) {
            const clamped = Math.max(min, Math.min(max, parsed));
            onChange(decimals === 0 ? Math.round(clamped) : clamped);
          }
        }}
        onBlur={() => {
          setFocused(false);
          commitValue(draft);
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            e.currentTarget.blur();
          }
        }}
        className="w-28 text-right text-[15px] text-[#1c1c1c] bg-transparent tabular-nums focus:outline-none font-normal"
      />
    </div>
  );
};

interface OutputRowProps {
  label: string;
  value: number;
  decimals?: number;
}

export const OutputRow: React.FC<OutputRowProps> = ({
  label,
  value,
  decimals = 3,
}) => {
  const [copied, setCopied] = useState(false);
  const formatted = formatDim(value, decimals);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formatted);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1200);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      title="Click to copy value"
      className="w-full flex items-center justify-between min-h-[46px] px-4 bg-[#f5f5f5] hover:bg-[#efefef] border-b border-[#d4d4d4] text-left transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-[#0a74d4]"
    >
      <span className="text-[15px] text-[#222222] pr-4">{label}</span>
      <span className="flex items-center gap-2">
        {copied && (
          <span className="text-[11px] font-medium text-[#0a74d4]">Copied</span>
        )}
        <span className="text-[15px] italic text-[#1c1c1c] tabular-nums">
          {formatted}
        </span>
      </span>
    </button>
  );
};

export const SectionBand: React.FC<{ title: string }> = ({ title }) => (
  <div className="bg-[#dcdcdc] border-b border-[#c9c9c9] px-4 py-2.5 text-center text-[15px] font-semibold italic text-[#222222]">
    {title}
  </div>
);

export const FormulaRow: React.FC<{
  name: string;
  expression: React.ReactNode;
}> = ({ name, expression }) => (
  <div className="bg-[#f5f5f5] border-b border-[#d4d4d4] px-4 py-3.5 text-center">
    <div className="text-[15px] text-[#222222] leading-snug">{name}</div>
    <div className="text-[15px] text-[#222222] leading-snug mt-1 font-normal">
      {expression}
    </div>
  </div>
);

export const DiagramBox: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => (
  <div className={`bg-[#e2e2e2] p-3 border-b border-[#d4d4d4] ${className}`}>
    <div className="bg-[#f6f9fd] border border-[#d6d6d6] px-3 py-3 flex items-center justify-center [&_img]:mix-blend-multiply">
      {children}
    </div>
  </div>
);

export const CustomKWarningBanner: React.FC<{
  kFactor: number;
  onResetToDefault: () => void;
}> = ({ kFactor, onResetToDefault }) => {
  if (Math.abs(kFactor - DEFAULT_K_FACTOR) <= 1e-6) {
    return null;
  }

  return (
    <div
      role="alert"
      className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-[#fff8e6] border-b border-[#e2c26b] text-[#5c3d00]"
    >
      <div className="flex items-center gap-2 text-[13px] leading-snug">
        <AlertTriangle className="w-4 h-4 shrink-0 text-[#b45309]" />
        <span className="tabular-nums">
          Custom k factor{' '}
          <strong className="font-semibold">{formatDim(kFactor, 3)}</strong> is
          in use (default is {formatDim(DEFAULT_K_FACTOR, 3)})
        </span>
      </div>
      <button
        type="button"
        onClick={onResetToDefault}
        className="px-3 py-1 text-[12px] font-medium bg-[#b45309] hover:bg-[#92400e] text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
      >
        Reset to default
      </button>
    </div>
  );
};
