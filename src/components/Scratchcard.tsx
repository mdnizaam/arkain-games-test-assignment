"use client";

import { useRef, useEffect, useState, useTransition } from "react";
import { useTranslation } from "react-i18next";

interface ScratchcardProps {
  reward: string;
  amount: number;
  onReveal: () => void;
}

export default function Scratchcard({
  reward,
  amount,
  onReveal,
}: ScratchcardProps) {
  const { t } = useTranslation();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isRevealed, setIsRevealed] = useState(false);
  const [progress, setProgress] = useState(0);

  const setupCanvas = (canvas: HTMLCanvasElement) => {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = 300;
    canvas.height = 200;

    const gradient = ctx.createLinearGradient(0, 0, 300, 200);
    gradient.addColorStop(0, "#FFD700");
    gradient.addColorStop(1, "#FFB300");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "rgba(255,255,255,0.2)";
    for (let i = 0; i < 100; i++) {
      ctx.fillRect(Math.random() * 300, Math.random() * 200, 3, 3);
    }

    ctx.fillStyle = "#333";
    ctx.font = "bold 18px Arial";
    ctx.textAlign = "center";
    ctx.fillText("SCRATCH ME!", 150, 100);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    setupCanvas(canvas);
    ctx.globalCompositeOperation = "destination-out";

    let isDrawing = false;
    let lastX = 0;
    let lastY = 0;
    let scratchCount = 0;
    let frameCount = 0;

    const draw = (x: number, y: number) => {
      ctx.beginPath();
      ctx.arc(x, y, 15, 0, Math.PI * 2);
      ctx.fill();
      ctx.closePath();
    };

    const start = (e: MouseEvent | TouchEvent) => {
      isDrawing = true;
      const { x, y } = getPos(e);
      lastX = x;
      lastY = y;
    };

    const end = () => {
      isDrawing = false;
    };

    const move = (e: MouseEvent | TouchEvent) => {
      if (!isDrawing) return;
      const { x, y } = getPos(e);
      draw(x, y);
      lastX = x;
      lastY = y;

      frameCount++;
      if (frameCount % 10 === 0) {
        const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const total = imgData.data.length / 4;
        let cleared = 0;
        for (let i = 3; i < imgData.data.length; i += 4) {
          if (imgData.data[i] === 0) cleared++;
        }
        const ratio = cleared / total;
        setProgress(ratio);
        if (ratio > 0.5 && !isRevealed) {
          setIsRevealed(true);
          onReveal();
        }
      }
    };

    const getPos = (e: MouseEvent | TouchEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (e instanceof TouchEvent) {
        const touch = e.touches[0];
        return { x: touch.clientX - rect.left, y: touch.clientY - rect.top };
      } else {
        return { x: e.clientX - rect.left, y: e.clientY - rect.top };
      }
    };

    canvas.addEventListener("mousedown", start);
    canvas.addEventListener("mouseup", end);
    canvas.addEventListener("mousemove", move);
    canvas.addEventListener("mouseleave", end);
    canvas.addEventListener("touchstart", start);
    canvas.addEventListener("touchend", end);
    canvas.addEventListener("touchmove", move);

    return () => {
      canvas.removeEventListener("mousedown", start);
      canvas.removeEventListener("mouseup", end);
      canvas.removeEventListener("mousemove", move);
      canvas.removeEventListener("mouseleave", end);
      canvas.removeEventListener("touchstart", start);
      canvas.removeEventListener("touchend", end);
      canvas.removeEventListener("touchmove", move);
    };
  }, [isRevealed, onReveal]);

  const handlePlayAgain = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.globalCompositeOperation = "source-over";
        setupCanvas(canvas);
        ctx.globalCompositeOperation = "destination-out";
      }
    }
    setIsRevealed(false);
    setProgress(0);
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <canvas
        ref={canvasRef}
        className="border-4 border-gray-300 rounded-lg cursor-pointer shadow-lg"
      />
      {isRevealed ? (
        <div className="text-center animate-bounce">
          <p className="text-2xl font-bold text-green-600">🎉 You Won!</p>
          <p className="text-xl font-semibold text-blue-600">{reward}</p>
          <p className="text-lg text-yellow-600">+{amount} Points</p>
          <button
            onClick={handlePlayAgain}
            className="mt-4 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:scale-105 transition-transform"
          >
            Play Again
          </button>
        </div>
      ) : (
        <p className="text-sm text-gray-500">
          Scratch progress: {(progress * 100).toFixed(0)}%
        </p>
      )}
    </div>
  );
}
