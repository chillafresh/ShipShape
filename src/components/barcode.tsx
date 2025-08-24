"use client";

import { useState, useEffect } from 'react';

export default function Barcode({ value }: { value: string }) {
  const [bars, setBars] = useState<{ x: number; width: number }[]>([]);

  useEffect(() => {
    // Generate pseudo-random bars to simulate a barcode.
    // This runs only on the client to avoid hydration mismatch.
    const generatedBars = Array.from({ length: 30 }, (_, i) => ({
      x: i * 4,
      width: Math.random() > 0.3 ? 3 : 1.5,
    }));
    setBars(generatedBars);
  }, [value]);


  return (
    <div className="p-4 bg-white border rounded-lg shadow-inner">
      <svg height="60" className="w-auto max-w-full" aria-hidden="true">
        {bars.map((bar, i) => (
          <rect key={i} x={bar.x} y="0" width={bar.width} height="50" fill="black" />
        ))}
      </svg>
      <p className="mt-2 text-lg font-semibold tracking-widest text-center text-black font-code">{value}</p>
    </div>
  );
}
