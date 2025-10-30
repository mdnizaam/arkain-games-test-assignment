"use client";

import { useState } from "react";

interface WheelSegment {
  id: number;
  label: string;
  amount: number;
  color: string;
}

interface SpinWheelProps {
  onSpinComplete: (reward: WheelSegment) => void;
}

const SEGMENTS: WheelSegment[] = [
  { id: 1, label: "50 Points", amount: 50, color: "#FF6B6B" },
  { id: 2, label: "100 Points", amount: 100, color: "#4ECDC4" },
  { id: 3, label: "75 Points", amount: 75, color: "#FFE66D" },
  { id: 4, label: "150 Points", amount: 150, color: "#95E1D3" },
  { id: 5, label: "25 Points", amount: 25, color: "#F38181" },
  { id: 6, label: "200 Points", amount: 200, color: "#AA96DA" },
];

export default function SpinWheel({ onSpinComplete }: SpinWheelProps) {
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [winner, setWinner] = useState<WheelSegment | null>(null);

  const spinDuration = 3400;
  const easing = "cubic-bezier(0.25, 0.46, 0.45, 0.94)";

  const handleSpin = () => {
    if (isSpinning) return;

    setIsSpinning(true);
    setWinner(null);
    const randomRotation = Math.random() * 1800 + 1800;
    const newRotation = rotation + randomRotation;
    setRotation(newRotation);
    setTimeout(() => {
      const normalizedRotation = newRotation % 360;
      const segmentAngle = 360 / SEGMENTS.length;
      const adjusted = (270 - normalizedRotation + 360) % 360;
      const winnerIndex = Math.floor(adjusted / segmentAngle) % SEGMENTS.length;

      const selectedSegment = SEGMENTS[winnerIndex];

      setWinner(selectedSegment);
      onSpinComplete(selectedSegment);
      setIsSpinning(false);
    }, spinDuration);
  };

  return (
    <div className="flex flex-col items-center gap-8">
      <div className="relative w-80 h-80">
        <div
          className={`absolute top-5 left-1/2 transform -translate-x-1/2 z-30 rotate-180 
          }`}
          style={{ perspective: 100 }}
        >
          <div className="w-0 h-0 border-l-[12px] border-r-[12px] border-b-[18px] border-l-transparent border-r-transparent border-b-yellow-400 shadow-md" />
        </div>
        <svg
          viewBox="0 0 400 400"
          className="w-full h-full rounded-full shadow-lg"
          style={{
            transform: `rotate(${rotation}deg)`,
            transition: isSpinning
              ? `transform ${spinDuration}ms ${easing}`
              : "transform 0.5s ease",
          }}
        >
          {SEGMENTS.map((segment, index) => {
            const segmentAngle = 360 / SEGMENTS.length;
            const angle = segmentAngle * index;
            const startAngle = (angle * Math.PI) / 180;
            const endAngle = ((angle + segmentAngle) * Math.PI) / 180;

            const x1 = 200 + 150 * Math.cos(startAngle);
            const y1 = 200 + 150 * Math.sin(startAngle);
            const x2 = 200 + 150 * Math.cos(endAngle);
            const y2 = 200 + 150 * Math.sin(endAngle);

            const pathData = [
              `M 200 200`,
              `L ${x1} ${y1}`,
              `A 150 150 0 0 1 ${x2} ${y2}`,
              "Z",
            ].join(" ");
            const midAngle = startAngle + (endAngle - startAngle) / 2;
            const textX = 200 + 100 * Math.cos(midAngle);
            const textY = 200 + 100 * Math.sin(midAngle);
            const textRotate = angle + segmentAngle / 2;

            return (
              <g key={segment.id}>
                <path
                  d={pathData}
                  fill={segment.color}
                  stroke="white"
                  strokeWidth="2"
                />
                <text
                  x={textX}
                  y={textY}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  style={{ userSelect: "none", pointerEvents: "none" }}
                  className="text-xs font-bold fill-white"
                  transform={`rotate(${textRotate} ${textX} ${textY})`}
                >
                  {segment.label}
                </text>
              </g>
            );
          })}
        </svg>
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-16 h-16 bg-white dark:bg-gray-800 border-4 border-yellow-400 rounded-full shadow-md" />
        </div>
      </div>

      <button
        onClick={handleSpin}
        disabled={isSpinning}
        className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-lg hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-105"
      >
        {isSpinning ? "SPINNING..." : "SPIN THE WHEEL"}
      </button>

      {winner && (
        <div className="text-center animate-bounce">
          <p className="text-2xl font-bold text-green-600">🎉 You Won!</p>
          <p className="text-xl font-semibold text-blue-600">{winner.label}</p>
        </div>
      )}
    </div>
  );
}
