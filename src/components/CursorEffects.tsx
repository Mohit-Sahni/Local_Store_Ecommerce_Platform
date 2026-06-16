import { useEffect, useRef, useState } from 'react';
import { useTheme } from '../context/ThemeContext';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  hue: number;
}

export default function CursorEffects() {
  const { isDark } = useTheme();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const cursorDotRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const cursorPosRef = useRef({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(false);
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const particlesRef = useRef<Particle[]>([]);
  const animFrameRef = useRef<number>(0);
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768 || 'ontouchstart' in window);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  // Main cursor animation loop
  useEffect(() => {
    if (isMobile) return;

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };

      // Check if hovering interactive element
      const target = e.target as HTMLElement;
      const interactive = target.closest('a, button, input, select, textarea, [role="button"]');
      setIsHoveringInteractive(!!interactive);

      // Spawn trail particles
      if (Math.random() > 0.5) {
        particlesRef.current.push({
          x: e.clientX,
          y: e.clientY,
          vx: (Math.random() - 0.5) * 2,
          vy: (Math.random() - 0.5) * 2,
          life: 1,
          maxLife: 1,
          size: Math.random() * 3 + 1,
          hue: Math.random() * 60 + 200, // blue-ish range
        });
      }
      // Keep particles limited
      if (particlesRef.current.length > 30) {
        particlesRef.current = particlesRef.current.slice(-30);
      }
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    // Animation loop for smooth cursor following
    const animate = () => {
      const lerp = 0.15;
      cursorPosRef.current.x += (mouseRef.current.x - cursorPosRef.current.x) * lerp;
      cursorPosRef.current.y += (mouseRef.current.y - cursorPosRef.current.y) * lerp;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${cursorPosRef.current.x - 20}px, ${cursorPosRef.current.y - 20}px)`;
      }
      if (cursorDotRef.current) {
        cursorDotRef.current.style.transform = `translate(${mouseRef.current.x - 4}px, ${mouseRef.current.y - 4}px)`;
      }
      if (spotlightRef.current) {
        spotlightRef.current.style.background = `radial-gradient(600px circle at ${mouseRef.current.x}px ${mouseRef.current.y}px, ${isDark ? 'rgba(37,99,235,0.04)' : 'rgba(37,99,235,0.03)'}, transparent 40%)`;
      }

      animFrameRef.current = requestAnimationFrame(animate);
    };
    animFrameRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      cancelAnimationFrame(animFrameRef.current);
    };
  }, [isMobile, isDark]);

  // Canvas particle rendering
  useEffect(() => {
    if (isMobile) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    let frame: number;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particlesRef.current = particlesRef.current.filter(p => {
        p.life -= 0.025;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.02; // subtle gravity

        if (p.life <= 0) return false;

        const alpha = p.life * 0.6;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 80%, 60%, ${alpha})`;
        ctx.fill();
        return true;
      });

      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(frame);
    };
  }, [isMobile]);

  if (isMobile) return null;

  return (
    <>
      {/* Spotlight following cursor */}
      <div
        ref={spotlightRef}
        className="fixed inset-0 pointer-events-none z-[9998] transition-opacity duration-300"
      />

      {/* Canvas for particle trail */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-[9999]"
      />

      {/* Outer cursor ring */}
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 pointer-events-none z-[10000] mix-blend-difference"
        style={{ willChange: 'transform' }}
      >
        <div
          className={`rounded-full border-2 transition-all duration-200 ease-out ${
            isClicking
              ? 'w-8 h-8 border-emerald bg-emerald/20'
              : isHoveringInteractive
              ? 'w-12 h-12 border-electric bg-electric/10'
              : 'w-10 h-10 border-white/50'
          }`}
          style={{
            boxShadow: isHoveringInteractive
              ? '0 0 20px rgba(37,99,235,0.4), 0 0 40px rgba(37,99,235,0.1)'
              : isClicking
              ? '0 0 20px rgba(16,185,129,0.5)'
              : '0 0 10px rgba(255,255,255,0.1)',
          }}
        />
      </div>

      {/* Inner cursor dot */}
      <div
        ref={cursorDotRef}
        className="fixed top-0 left-0 pointer-events-none z-[10001]"
        style={{ willChange: 'transform' }}
      >
        <div
          className={`rounded-full transition-all duration-100 ${
            isClicking
              ? 'w-3 h-3 bg-emerald'
              : isHoveringInteractive
              ? 'w-2 h-2 bg-electric'
              : 'w-2 h-2 bg-white'
          }`}
          style={{
            boxShadow: `0 0 8px ${isHoveringInteractive ? 'rgba(37,99,235,0.8)' : isClicking ? 'rgba(16,185,129,0.8)' : 'rgba(255,255,255,0.5)'}`,
          }}
        />
      </div>

      {/* Hide default cursor globally */}
      <style>{`
        * { cursor: none !important; }
      `}</style>
    </>
  );
}
