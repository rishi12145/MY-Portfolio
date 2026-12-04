"use client";

import { useEffect, useRef } from "react";
import { useDevice } from "@/providers/DeviceProvider";
import { useTheme } from "@/providers/ThemeProvider";

interface Star {
  x: number;
  y: number;
  r: number;
  alpha: number;
  speed: number;
  phase: number;
  tint: string;
}

interface Comet {
  x: number;
  y: number;
  vx: number;
  vy: number;
  len: number;
  life: number;
  maxLife: number;
  color: string;
}

export function CosmicBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme, skyMode } = useTheme();
  const { reducedMotion, isMobile } = useDevice();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let rafId = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const starCount = isMobile ? 160 : 340;
    const tints = ["#ffffff", "#dbeafe", "#e9d5ff", "#cffafe", "#fde68a"];
    const stars: Star[] = Array.from({ length: starCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: (i % 7 === 0 ? 1.8 : 0.7 + Math.random() * 0.9),
      alpha: 0.35 + Math.random() * 0.65,
      speed: 0.4 + Math.random() * 1.4,
      phase: Math.random() * Math.PI * 2,
      tint: tints[i % tints.length] ?? "#ffffff",
    }));

    const comets: Comet[] = [];
    let spawnTimer = 0;

    const spawnComet = () => {
      const fromTop = Math.random() > 0.35;
      const startX = fromTop ? Math.random() * width * 0.95 : width * (0.5 + Math.random() * 0.5);
      const startY = fromTop ? -20 : Math.random() * height * 0.35;
      const speed = 420 + Math.random() * 340;
      const angle = Math.PI * (0.68 + Math.random() * 0.14); // falling down-left / diagonal
      const cometColors =
        skyMode === "aurora"
          ? ["#a3e635", "#f87171", "#e2e8f0"]
          : skyMode === "purple-pink"
          ? ["#f472b6", "#c084fc", "#ffffff"]
          : ["#e2e8f0", "#93c5fd", "#c4b5fd"];

      comets.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        len: 85 + Math.random() * 95,
        life: 0,
        maxLife: 1.1 + Math.random() * 0.85,
        color: cometColors[Math.floor(Math.random() * cometColors.length)] ?? "#ffffff",
      });
    };

    // Seed initial shooting star
    if (!reducedMotion) {
      spawnComet();
    }

    let lastTime = performance.now();

    const draw = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const t = now * 0.001;

      ctx.clearRect(0, 0, width, height);

      if (theme === "light") {
        // Subtle crisp blueprint sky for light mode
        ctx.fillStyle = "rgba(244, 247, 251, 0.92)";
        ctx.fillRect(0, 0, width, height);
        return;
      }

      // Base pure black night sky
      ctx.fillStyle = "#020307";
      ctx.fillRect(0, 0, width, height);

      // Sky Atmosphere Layers
      if (skyMode === "night") {
        const g = ctx.createRadialGradient(width * 0.72, height * 0.22, 10, width * 0.72, height * 0.22, width * 0.7);
        g.addColorStop(0, "rgba(37, 99, 235, 0.12)");
        g.addColorStop(0.45, "rgba(67, 56, 202, 0.06)");
        g.addColorStop(1, "rgba(2, 3, 7, 0)");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, width, height);
      } else if (skyMode === "purple-pink") {
        const g1 = ctx.createRadialGradient(width * 0.25, height * 0.25, 20, width * 0.25, height * 0.25, width * 0.62);
        g1.addColorStop(0, "rgba(236, 72, 153, 0.22)");
        g1.addColorStop(0.45, "rgba(147, 51, 234, 0.14)");
        g1.addColorStop(1, "rgba(2, 3, 7, 0)");
        ctx.fillStyle = g1;
        ctx.fillRect(0, 0, width, height);

        const g2 = ctx.createRadialGradient(width * 0.8, height * 0.7, 20, width * 0.8, height * 0.7, width * 0.55);
        g2.addColorStop(0, "rgba(168, 85, 247, 0.2)");
        g2.addColorStop(0.5, "rgba(219, 39, 119, 0.1)");
        g2.addColorStop(1, "rgba(2, 3, 7, 0)");
        ctx.fillStyle = g2;
        ctx.fillRect(0, 0, width, height);
      } else if (skyMode === "aurora") {
        // North Pole Aurora: Lime green ribbons mixed with dark crimson red glow
        const wave = reducedMotion ? 0 : Math.sin(t * 0.35) * 40;
        const auroraGreen = ctx.createLinearGradient(0, 0, width, height * 0.68);
        auroraGreen.addColorStop(0, "rgba(132, 204, 22, 0.24)");
        auroraGreen.addColorStop(0.35, "rgba(34, 197, 94, 0.16)");
        auroraGreen.addColorStop(0.7, "rgba(153, 27, 27, 0.20)");
        auroraGreen.addColorStop(1, "rgba(2, 3, 7, 0)");
        ctx.fillStyle = auroraGreen;
        ctx.fillRect(0, 0, width, height);

        // Flowing North Pole aurora curtains
        ctx.save();
        ctx.filter = "blur(44px)";
        ctx.beginPath();
        ctx.moveTo(0, height * 0.18);
        ctx.bezierCurveTo(
          width * 0.3,
          height * 0.06 + wave,
          width * 0.65,
          height * 0.34 - wave,
          width,
          height * 0.14
        );
        ctx.lineTo(width, height * 0.42);
        ctx.bezierCurveTo(
          width * 0.6,
          height * 0.52 - wave,
          width * 0.3,
          height * 0.24 + wave,
          0,
          height * 0.38
        );
        ctx.closePath();
        const curtainGrad = ctx.createLinearGradient(0, 0, width, 0);
        curtainGrad.addColorStop(0, "rgba(163, 230, 53, 0.28)");
        curtainGrad.addColorStop(0.5, "rgba(22, 163, 74, 0.2)");
        curtainGrad.addColorStop(1, "rgba(185, 28, 28, 0.28)");
        ctx.fillStyle = curtainGrad;
        ctx.fill();

        // Dark red upper polar glow
        const redGlow = ctx.createRadialGradient(width * 0.78, height * 0.18, 10, width * 0.78, height * 0.18, width * 0.45);
        redGlow.addColorStop(0, "rgba(185, 28, 28, 0.26)");
        redGlow.addColorStop(0.6, "rgba(127, 29, 29, 0.12)");
        redGlow.addColorStop(1, "rgba(2, 3, 7, 0)");
        ctx.fillStyle = redGlow;
        ctx.fillRect(0, 0, width, height);
        ctx.restore();
      }

      // Subtle celestial orbital arcs matching uploaded Image 1
      ctx.save();
      ctx.strokeStyle =
        skyMode === "aurora"
          ? "rgba(163, 230, 53, 0.11)"
          : skyMode === "purple-pink"
          ? "rgba(244, 114, 182, 0.12)"
          : "rgba(148, 163, 184, 0.11)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(width * 0.52, height * 0.5, width * 0.62, height * 0.18, -0.14, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(width * 0.48, height * 0.54, width * 0.72, height * 0.24, 0.1, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Twinkling stars
      for (const s of stars) {
        const twinkle = reducedMotion
          ? s.alpha
          : s.alpha * (0.55 + 0.45 * Math.sin(t * s.speed + s.phase));
        ctx.globalAlpha = twinkle;
        ctx.fillStyle = s.tint;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Glowing Moon in upper sky
      const moonX = width * (isMobile ? 0.84 : 0.88);
      const moonY = height * (isMobile ? 0.14 : 0.17);
      const moonR = isMobile ? 22 : 34;

      const moonHalo = ctx.createRadialGradient(moonX, moonY, moonR * 0.6, moonX, moonY, moonR * 3.4);
      moonHalo.addColorStop(
        0,
        skyMode === "purple-pink"
          ? "rgba(244, 114, 182, 0.28)"
          : skyMode === "aurora"
          ? "rgba(163, 230, 53, 0.22)"
          : "rgba(226, 232, 240, 0.24)"
      );
      moonHalo.addColorStop(1, "rgba(2, 3, 7, 0)");
      ctx.fillStyle = moonHalo;
      ctx.beginPath();
      ctx.arc(moonX, moonY, moonR * 3.4, 0, Math.PI * 2);
      ctx.fill();

      const moonBody = ctx.createRadialGradient(
        moonX - moonR * 0.3,
        moonY - moonR * 0.3,
        moonR * 0.15,
        moonX,
        moonY,
        moonR
      );
      moonBody.addColorStop(0, "#ffffff");
      moonBody.addColorStop(0.65, "#e2e8f0");
      moonBody.addColorStop(1, "#94a3b8");
      ctx.fillStyle = moonBody;
      ctx.beginPath();
      ctx.arc(moonX, moonY, moonR, 0, Math.PI * 2);
      ctx.fill();

      // Subtle lunar craters
      ctx.fillStyle = "rgba(100, 116, 139, 0.22)";
      ctx.beginPath();
      ctx.arc(moonX - moonR * 0.26, moonY - moonR * 0.15, moonR * 0.18, 0, Math.PI * 2);
      ctx.arc(moonX + moonR * 0.28, moonY + moonR * 0.22, moonR * 0.14, 0, Math.PI * 2);
      ctx.arc(moonX - moonR * 0.05, moonY + moonR * 0.38, moonR * 0.1, 0, Math.PI * 2);
      ctx.fill();

      // Falling Comets & Shooting Stars
      if (!reducedMotion) {
        spawnTimer += dt;
        if (spawnTimer > 1.35 && comets.length < 4) {
          spawnTimer = 0;
          spawnComet();
        }

        for (let i = comets.length - 1; i >= 0; i--) {
          const c = comets[i];
          if (!c) continue;
          c.life += dt;
          c.x += c.vx * dt;
          c.y += c.vy * dt;

          const progress = c.life / c.maxLife;
          const opacity = progress < 0.2 ? progress / 0.2 : Math.max(0, 1 - (progress - 0.2) / 0.8);

          const mag = Math.hypot(c.vx, c.vy) || 1;
          const tailX = c.x - (c.vx / mag) * c.len;
          const tailY = c.y - (c.vy / mag) * c.len;

          const grad = ctx.createLinearGradient(c.x, c.y, tailX, tailY);
          grad.addColorStop(0, `rgba(255, 255, 255, ${opacity})`);
          grad.addColorStop(0.35, c.color);
          grad.addColorStop(1, "rgba(0, 0, 0, 0)");

          ctx.save();
          ctx.globalAlpha = opacity;
          ctx.strokeStyle = grad;
          ctx.lineWidth = 2.2;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(c.x, c.y);
          ctx.lineTo(tailX, tailY);
          ctx.stroke();

          // Bright comet head
          ctx.fillStyle = "#ffffff";
          ctx.beginPath();
          ctx.arc(c.x, c.y, 2.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();

          if (c.life >= c.maxLife || c.x < -150 || c.y > height + 150) {
            comets.splice(i, 1);
          }
        }
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    rafId = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [theme, skyMode, reducedMotion, isMobile]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 -z-10 pointer-events-none"
    />
  );
}
