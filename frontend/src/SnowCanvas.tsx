import { useEffect, useRef } from "react";

export type SnowMode = "off" | "gentle" | "blizzard";

interface SnowCanvasProps {
  mode: SnowMode;
}

interface Snowflake {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  speedX: number;
}

const SNOW_CONFIG = {
  gentle: { count: 45, minSpeedY: 0.6, maxSpeedY: 1.4, wind: 0.35 },
  blizzard: { count: 140, minSpeedY: 2.2, maxSpeedY: 4.5, wind: 2.2 },
};

export default function SnowCanvas({ mode }: SnowCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Make the canvas match the full browser window
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    if (mode === "off") {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return () => {
        window.removeEventListener("resize", resizeCanvas);
      };
    }

    const config = SNOW_CONFIG[mode];

    const flakes: Snowflake[] = Array.from({ length: config.count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: Math.random() * 2.5 + 1.5,
      speedY:
        Math.random() * (config.maxSpeedY - config.minSpeedY) +
        config.minSpeedY,
      speedX: Math.random() * config.wind + config.wind * 0.4,
    }));

    let animationId = 0;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "rgba(130, 165, 200, 0.75)"; // cool blue-gray so it shows on #f5f6f8

      for (const flake of flakes) {
        flake.y += flake.speedY;
        flake.x += flake.speedX;

        if (flake.y > canvas.height) {
          flake.y = -flake.radius;
          flake.x = Math.random() * canvas.width;
        }
        if (flake.x > canvas.width) {
          flake.x = -flake.radius;
        }

        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      animationId = window.requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, [mode]);

  return <canvas ref={canvasRef} className="snow-canvas" aria-hidden="true" />;
}