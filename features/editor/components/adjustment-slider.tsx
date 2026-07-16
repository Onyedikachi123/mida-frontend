"use client";

import { useEffect, useRef } from "react";
import { Slider } from "@/components/ui/slider";

interface AdjustmentSliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
  onCommit: () => void;
}

export function AdjustmentSlider({ label, value, min, max, step, onChange, onCommit }: AdjustmentSliderProps) {
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  function handleChange(next: number) {
    onChange(next);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(onCommit, 500);
  }

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between text-xs">
        <span className="font-medium text-foreground">{label}</span>
        <button
          onClick={() => {
            onChange(0);
            onCommit();
          }}
          className="font-mono text-muted-foreground tabular-nums hover:text-primary-dark"
          title="Reset"
        >
          {value.toFixed(step < 1 ? 2 : 0)}
        </button>
      </div>
      <Slider
        value={[value]}
        min={min}
        max={max}
        step={step}
        onValueChange={(v) => handleChange(Array.isArray(v) ? v[0] : v)}
      />
    </div>
  );
}
