import { useEffect, useRef } from 'react';
import { useReducedMotion } from '@/hooks/useScroll';

export type StudyMode = 'current' | 'orbit' | 'bloom' | 'signal';

interface VisualPlaygroundProps {
  mode: StudyMode;
  paused: boolean;
  label: string;
}

interface Particle {
  angle: number;
  radius: number;
  speed: number;
  size: number;
  phase: number;
}

export default function VisualPlayground({ mode, paused, label }: VisualPlaygroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef({ x: 0.5, y: 0.5, active: false });
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;

    let width = 0;
    let height = 0;
    let frame = 0;
    let lastFrame = 0;
    let running = false;
    let animationId = 0;
    let particleSeed = mode.length * 193;
    const particles: Particle[] = [];
    const pointer = pointerRef.current;

    const random = () => {
      particleSeed = (particleSeed * 16807) % 2147483647;
      return (particleSeed - 1) / 2147483646;
    };

    for (let index = 0; index < 180; index += 1) {
      particles.push({
        angle: random() * Math.PI * 2,
        radius: 0.08 + random() * 0.43,
        speed: 0.08 + random() * 0.22,
        size: 0.45 + random() * 1.45,
        phase: random() * Math.PI * 2,
      });
    }

    const drawCurrent = (time: number) => {
      const gradient = context.createLinearGradient(0, 0, width, height * 0.18);
      gradient.addColorStop(0, 'rgba(139, 92, 246, 0.18)');
      gradient.addColorStop(0.48, 'rgba(196, 181, 253, 0.9)');
      gradient.addColorStop(1, 'rgba(103, 232, 249, 0.72)');
      context.lineCap = 'round';
      context.lineWidth = Math.max(0.7, Math.min(width, height) * 0.0022);

      for (let band = 0; band < 23; band += 1) {
        const offset = (band - 11) * height * 0.027;
        context.beginPath();
        for (let step = 0; step <= 100; step += 1) {
          const progress = step / 100;
          const x = progress * width;
          const pointerPull = pointer.active
            ? Math.exp(-Math.pow((progress - pointer.x) * 3.2, 2)) * (pointer.y - 0.5) * height * 0.18
            : 0;
          const y = height * 0.5 + offset
            + Math.sin(progress * 7.2 + time * 0.72 + band * 0.2) * height * 0.105
            + Math.sin(progress * 3.1 - time * 0.43 + band * 0.33) * height * 0.07
            + pointerPull;
          if (step === 0) context.moveTo(x, y);
          else context.lineTo(x, y);
        }
        context.globalAlpha = 0.18 + (1 - Math.abs(band - 11) / 12) * 0.58;
        context.strokeStyle = gradient;
        context.stroke();
      }
      context.globalAlpha = 1;

      for (let index = 0; index < 9; index += 1) {
        const progress = (index / 8 + time * 0.045) % 1;
        const x = progress * width;
        const y = height * 0.5 + Math.sin(progress * 7.2 + time * 0.72) * height * 0.105;
        context.beginPath();
        context.arc(x, y, 1 + (index % 3) * 0.55, 0, Math.PI * 2);
        context.fillStyle = index % 2 ? '#67e8f9' : '#c4b5fd';
        context.globalAlpha = 0.45 + Math.sin(time + index) * 0.2;
        context.fill();
      }
      context.globalAlpha = 1;
    };

    const drawOrbit = (time: number) => {
      const centerX = width * 0.5;
      const centerY = height * 0.5;
      const radius = Math.min(width, height) * 0.27;
      const rotation = time * 0.24 + (pointer.active ? (pointer.x - 0.5) * 0.5 : 0);
      const sphere = context.createRadialGradient(
        centerX - radius * 0.42,
        centerY - radius * 0.45,
        radius * 0.05,
        centerX + radius * 0.1,
        centerY + radius * 0.1,
        radius * 1.3,
      );
      sphere.addColorStop(0, 'rgba(196, 181, 253, 0.26)');
      sphere.addColorStop(0.45, 'rgba(139, 92, 246, 0.11)');
      sphere.addColorStop(1, 'rgba(8, 7, 13, 0)');
      context.beginPath();
      context.arc(centerX, centerY, radius * 1.28, 0, Math.PI * 2);
      context.fillStyle = sphere;
      context.fill();

      context.save();
      context.translate(centerX, centerY);
      context.rotate(rotation);
      context.lineWidth = Math.max(0.65, Math.min(width, height) * 0.0018);
      for (let ring = 0; ring < 9; ring += 1) {
        const latitude = (ring / 8 - 0.5) * Math.PI;
        const ringRadius = Math.cos(latitude) * radius;
        context.beginPath();
        context.ellipse(0, Math.sin(latitude) * radius * 0.74, ringRadius, Math.max(1, ringRadius * 0.19), 0, 0, Math.PI * 2);
        context.strokeStyle = ring % 2 === 0 ? 'rgba(196, 181, 253, 0.43)' : 'rgba(103, 232, 249, 0.22)';
        context.stroke();
      }
      for (let meridian = 0; meridian < 7; meridian += 1) {
        const angle = (meridian / 7) * Math.PI;
        context.beginPath();
        context.ellipse(0, 0, Math.abs(Math.cos(angle + time * 0.34)) * radius, radius, 0, 0, Math.PI * 2);
        context.strokeStyle = meridian % 2 === 0 ? 'rgba(139, 92, 246, 0.7)' : 'rgba(196, 181, 253, 0.24)';
        context.stroke();
      }
      context.restore();

      context.save();
      context.translate(centerX, centerY);
      context.rotate(-rotation * 0.58);
      context.beginPath();
      context.ellipse(0, 0, radius * 1.58, radius * 0.42, -0.25, 0, Math.PI * 2);
      context.strokeStyle = 'rgba(103, 232, 249, 0.56)';
      context.lineWidth = Math.max(0.8, Math.min(width, height) * 0.0024);
      context.stroke();
      context.restore();
    };

    const drawBloom = (time: number) => {
      const centerX = width * 0.5;
      const centerY = height * 0.5;
      const radius = Math.min(width, height) * (0.3 + Math.sin(time * 0.5) * 0.012);
      const rotation = time * 0.11 + (pointer.active ? (pointer.x - 0.5) * 0.34 : 0);
      context.save();
      context.translate(centerX, centerY);
      context.rotate(rotation);
      context.lineWidth = Math.max(0.75, Math.min(width, height) * 0.002);

      for (let petal = 0; petal < 13; petal += 1) {
        context.save();
        context.rotate((petal / 13) * Math.PI * 2);
        context.scale(0.84 + Math.sin(time * 0.64 + petal * 0.48) * 0.08, 0.88 + Math.cos(time * 0.52 + petal * 0.31) * 0.09);
        context.beginPath();
        context.moveTo(0, 0);
        context.bezierCurveTo(-radius * 0.42, -radius * 0.18, -radius * 0.33, -radius * 0.86, 0, -radius);
        context.bezierCurveTo(radius * 0.33, -radius * 0.86, radius * 0.42, -radius * 0.18, 0, 0);
        context.closePath();
        context.fillStyle = petal % 3 === 0 ? 'rgba(139, 92, 246, 0.08)' : 'rgba(196, 181, 253, 0.025)';
        context.fill();
        context.strokeStyle = petal % 3 === 0 ? 'rgba(103, 232, 249, 0.56)' : 'rgba(196, 181, 253, 0.4)';
        context.globalAlpha = 0.48 + (Math.sin(time * 0.7 + petal) + 1) * 0.2;
        context.stroke();
        context.restore();
      }

      context.globalAlpha = 1;
      context.beginPath();
      context.arc(0, 0, radius * 0.075 + Math.sin(time) * radius * 0.008, 0, Math.PI * 2);
      context.fillStyle = '#c4b5fd';
      context.shadowColor = '#8b5cf6';
      context.shadowBlur = radius * 0.5;
      context.fill();
      context.restore();
    };

    const drawSignal = (time: number) => {
      const centerX = width * (0.5 + (pointer.active ? (pointer.x - 0.5) * 0.16 : 0));
      const centerY = height * (0.5 + (pointer.active ? (pointer.y - 0.5) * 0.16 : 0));
      const scale = Math.min(width, height);
      context.lineWidth = Math.max(0.7, scale * 0.0018);

      for (let ring = 1; ring <= 4; ring += 1) {
        const radius = scale * (0.09 + ring * 0.09);
        context.beginPath();
        context.ellipse(centerX, centerY, radius * (1 + Math.sin(time * 0.3 + ring) * 0.018), radius * 0.76, time * 0.035, 0, Math.PI * 2);
        context.strokeStyle = `rgba(196, 181, 253, ${0.12 - ring * 0.012})`;
        context.stroke();
      }

      particles.forEach((particle, index) => {
        const angle = particle.angle + time * particle.speed + Math.sin(time * 0.18 + particle.phase) * 0.14;
        const radius = scale * particle.radius * (0.9 + Math.sin(time * 0.55 + particle.phase) * 0.055);
        const x = centerX + Math.cos(angle) * radius;
        const y = centerY + Math.sin(angle) * radius * 0.76;
        const trailX = centerX + Math.cos(angle - particle.speed * 0.2) * radius;
        const trailY = centerY + Math.sin(angle - particle.speed * 0.2) * radius * 0.76;
        context.beginPath();
        context.moveTo(trailX, trailY);
        context.lineTo(x, y);
        context.strokeStyle = index % 5 === 0 ? 'rgba(103, 232, 249, 0.52)' : 'rgba(196, 181, 253, 0.34)';
        context.stroke();
        context.beginPath();
        context.arc(x, y, particle.size, 0, Math.PI * 2);
        context.fillStyle = index % 7 === 0 ? '#67e8f9' : '#c4b5fd';
        context.globalAlpha = 0.46 + Math.sin(time * 0.8 + particle.phase) * 0.26;
        context.fill();
      });
      context.globalAlpha = 1;
    };

    const draw = (time: number) => {
      if (!width || !height) return;
      context.clearRect(0, 0, width, height);
      context.fillStyle = '#08070d';
      context.fillRect(0, 0, width, height);
      const aura = context.createRadialGradient(width * 0.5, height * 0.48, 0, width * 0.5, height * 0.48, Math.max(width, height) * 0.7);
      aura.addColorStop(0, 'rgba(139, 92, 246, 0.16)');
      aura.addColorStop(0.52, 'rgba(139, 92, 246, 0.045)');
      aura.addColorStop(1, 'rgba(8, 7, 13, 0)');
      context.fillStyle = aura;
      context.fillRect(0, 0, width, height);

      if (mode === 'current') drawCurrent(time);
      if (mode === 'orbit') drawOrbit(time);
      if (mode === 'bloom') drawBloom(time);
      if (mode === 'signal') drawSignal(time);
    };

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      width = bounds.width;
      height = bounds.height;
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.6);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      if (paused || reducedMotion) draw(0);
    };

    const animate = (now: number) => {
      if (!running) return;
      if (now - lastFrame >= 32) {
        draw(now / 1000);
        lastFrame = now;
      }
      animationId = window.requestAnimationFrame(animate);
    };

    const start = () => {
      if (running) return;
      running = true;
      if (paused || reducedMotion) draw(0);
      else animationId = window.requestAnimationFrame(animate);
    };

    const stop = () => {
      running = false;
      window.cancelAnimationFrame(animationId);
    };

    const onPointerMove = (event: PointerEvent) => {
      const bounds = canvas.getBoundingClientRect();
      pointer.x = (event.clientX - bounds.left) / bounds.width;
      pointer.y = (event.clientY - bounds.top) / bounds.height;
      pointer.active = true;
    };
    const onPointerLeave = () => {
      pointer.x = 0.5;
      pointer.y = 0.5;
      pointer.active = false;
    };

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) start();
      else stop();
    }, { threshold: 0.01 });
    const resizeObserver = new ResizeObserver(resize);

    intersectionObserver.observe(canvas);
    resizeObserver.observe(canvas);
    canvas.addEventListener('pointermove', onPointerMove, { passive: true });
    canvas.addEventListener('pointerleave', onPointerLeave, { passive: true });
    resize();

    return () => {
      stop();
      intersectionObserver.disconnect();
      resizeObserver.disconnect();
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [mode, paused, reducedMotion]);

  return <canvas ref={canvasRef} className="visual-motion-canvas" aria-hidden="true" data-label={label} />;
}
