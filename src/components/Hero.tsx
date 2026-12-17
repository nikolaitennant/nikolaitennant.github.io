"use client";

import Link from "next/link";
import Image from "next/image";
import React, { useEffect, useRef, useState, useCallback } from "react";
import { ArrowDown, ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import { createNoise3D } from "simplex-noise";
import { personalInfo } from "@/data/portfolio";
import GhostGuide from "@/components/ghost/GhostGuide";

// ── Layer 1: Wavy Canvas Background ──────────────────────────────
const WavyCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const noise = createNoise3D();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    ctx.filter = "blur(14px)";
    let nt = 0;
    let frameId = 0;

    const isDark = () => document.documentElement.classList.contains("dark");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = true;
    let pageColour = "";
    const darkColors = ["#1a1a2e", "#16213e", "#0f3460", "#1a1a2e", "#1b1b3a"];
    const lightColors = ["#e8dcc5", "#e5ddca", "#e8decd", "#e6d9c4", "#e9e0ce"];

    const handleResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      ctx.filter = "blur(14px)";
      if (reducedMotion.matches) render();
    };
    window.addEventListener("resize", handleResize);

    const render = () => {
      frameId = 0;
      if (reducedMotion.matches) ctx.clearRect(0, 0, w, h);
      const dark = isDark();
      ctx.fillStyle = pageColour;
      ctx.globalAlpha = 0.4;
      ctx.fillRect(0, 0, w, h);
      nt += 0.0005;

      for (let i = 0; i < 5; i++) {
        ctx.beginPath();
        ctx.lineWidth = 60;
        const colors = dark ? darkColors : lightColors;
        ctx.strokeStyle = colors[i];
        // Keep the blurred stroke ends outside the visible canvas.
        for (let x = -60; x <= w + 60; x += 5) {
          const y = noise(x / 900, 0.3 * i, nt) * 120;
          ctx.lineTo(x, y + h * 0.5);
        }
        ctx.stroke();
        ctx.closePath();
      }
      if (visible && !reducedMotion.matches) frameId = requestAnimationFrame(render);
    };
    function refresh() {
      cancelAnimationFrame(frameId);
      // The page colour comes from the theme, so the sky never disagrees with the rest of the page.
      pageColour = "hsl(" + getComputedStyle(document.documentElement).getPropertyValue("--background").trim() + ")";
      render();
    }

    refresh();
    const themeObserver = new MutationObserver(refresh);
    themeObserver.observe(document.documentElement, { attributeFilter: ["class"] });
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !frameId) refresh();
    });
    visibility.observe(canvas);
    reducedMotion.addEventListener("change", refresh);

    return () => {
      cancelAnimationFrame(frameId);
      themeObserver.disconnect();
      visibility.disconnect();
      reducedMotion.removeEventListener("change", refresh);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 z-0 h-full w-full opacity-45" aria-hidden="true" />;
};

// ── Layer 2: Interactive Particle Field ──────────────────────────
interface Particle {
  x: number;
  y: number;
  originX: number;
  originY: number;
  vx: number;
  vy: number;
  size: number;
}

const ParticleField: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const readingAreas = useRef<DOMRect[]>([]);
  const mouseRef = useRef({ x: -1000, y: -1000, isActive: false });
  const frameIdRef = useRef<number>(0);

  const initParticles = useCallback((width: number, height: number) => {
    const count = Math.floor(width * height * 0.00006);
    const particles: Particle[] = [];
    for (let i = 0; i < count; i++) {
      const x = Math.random() * width;
      const y = Math.random() * height;
      particles.push({
        x, y, originX: x, originY: y,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        size: Math.random() * 1.5 + 0.3,
      });
    }
    particlesRef.current = particles;
  }, []);

  const animate = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Clear backing pixels even when browser zoom puts the pixel ratio below one.
    ctx.save();
    ctx.resetTransform();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.restore();
    const mouse = mouseRef.current;
    const time = Date.now() * 0.0002;
    const dark = document.documentElement.classList.contains("dark");
    ctx.fillStyle = dark ? "rgba(255, 255, 255, 0.3)" : "rgba(0, 0, 0, 0.15)";

    for (const p of particlesRef.current) {
      const dx = mouse.x - p.x;
      const dy = mouse.y - p.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (mouse.isActive && dist > 0 && dist < 150) {
        const force = (150 - dist) / 150;
        p.vx -= (dx / dist) * force * 4;
        p.vy -= (dy / dist) * force * 4;
      }

      // Gentle ambient drift — origins slowly wander
      const driftX = Math.sin(time + p.originX * 0.01) * 0.15;
      const driftY = Math.cos(time + p.originY * 0.01) * 0.15;
      p.vx += driftX;
      p.vy += driftY;

      p.vx += (p.originX - p.x) * 0.02;
      p.vy += (p.originY - p.y) * 0.02;
      p.vx *= 0.96;
      p.vy *= 0.96;
      p.x += p.vx;
      p.y += p.vy;

      if (readingAreas.current.some(r => p.x >= r.left && p.x <= r.right && p.y >= r.top && p.y <= r.bottom)) continue;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    }

    frameIdRef.current = requestAnimationFrame(animate);
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    const hero = container?.closest("#hero");
    if (!container || !canvas || !hero) return;

    // Measure at layout changes, never in the animation loop.
    const measure = () => {
      const { width, height, left, top } = container.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      const w = Math.round(width * dpr), h = Math.round(height * dpr);
      if (canvas.width !== w || canvas.height !== h || !particlesRef.current.length) {
        canvas.width = w;
        canvas.height = h;
        canvas.getContext("2d")?.setTransform(dpr, 0, 0, dpr, 0, 0);
        initParticles(width, height);
      }
      const selector = hero.querySelector('[data-thread="true"]')
        ? ".hero-intro, .ghost-guide"
        : ".hero-intro, .ghost-guide-controls, .ghost-flight-hint, .pip-sound-switch";
      readingAreas.current = Array.from(hero.querySelectorAll(selector), el => {
        const r = el.getBoundingClientRect();
        return new DOMRect(r.left - left - 12, r.top - top - 12, r.width + 24, r.height + 24);
      });
    };
    const layout = new ResizeObserver(measure);
    layout.observe(container);
    hero.querySelectorAll(".hero-intro, .ghost-guide, .ghost-guide-controls").forEach(el => layout.observe(el));
    const conversation = new MutationObserver(measure);
    conversation.observe(hero, { subtree: true, attributeFilter: ["data-thread"] });
    window.addEventListener("resize", measure);
    measure();
    return () => {
      layout.disconnect();
      conversation.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [initParticles]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;

    function syncAnimation() {
      cancelAnimationFrame(frameIdRef.current);
      if (visible && !reducedMotion.matches) {
        frameIdRef.current = requestAnimationFrame(animate);
      } else if (visible) {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext("2d");
        if (canvas && ctx) {
          ctx.save();
          ctx.resetTransform();
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          ctx.restore();
        }
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncAnimation();
    });
    observer.observe(container);
    reducedMotion.addEventListener("change", syncAnimation);
    return () => {
      cancelAnimationFrame(frameIdRef.current);
      observer.disconnect();
      reducedMotion.removeEventListener("change", syncAnimation);
    };
  }, [animate]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top, isActive: true };
  };

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 z-[1]"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => { mouseRef.current.isActive = false; }}
    >
      <canvas ref={canvasRef} className="block w-full h-full" aria-hidden="true" />
    </div>
  );
};

// ── Layer 3: Glitch Decode + Spring Anaglyph ────────────────────
const GlitchText: React.FC<{ text: string; className?: string; delay?: number }> = ({
  text, className = "", delay = 0,
}) => {
  const [display, setDisplay] = useState(text);
  const h1Ref = useRef<HTMLHeadingElement>(null);
  const lastMouse = useRef({ x: 0, y: 0, t: 0 });
  const target = useRef({ x: 3, y: -1.5 });
  const current = useRef({ x: 3, y: -1.5 });
  const frameRef = useRef<number>(0);
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%&";

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let interval: ReturnType<typeof setInterval>;
    const timeout = setTimeout(() => {
      let iteration = 0;
      interval = setInterval(() => {
        setDisplay(
          text.split("").map((char, idx) =>
            idx < iteration || /\s/.test(char) ? char : chars[Math.floor(Math.random() * chars.length)]
          ).join("")
        );
        if (iteration >= text.length) clearInterval(interval);
        iteration += 0.8;
      }, 68);
    }, delay);
    return () => { clearTimeout(timeout); clearInterval(interval); };
  }, [text, delay]);

  useEffect(() => () => cancelAnimationFrame(frameRef.current), []);

  function animateShadow() {
    if (frameRef.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    function tick() {
      frameRef.current = 0;
      const dx = target.current.x - current.current.x;
      const dy = target.current.y - current.current.y;
      const settled = Math.abs(dx) + Math.abs(dy) < 0.1;
      current.current.x = settled ? target.current.x : current.current.x + dx * 0.16;
      current.current.y = settled ? target.current.y : current.current.y + dy * 0.16;
      h1Ref.current?.style.setProperty("--glitch-x", `${current.current.x}px`);
      h1Ref.current?.style.setProperty("--glitch-y", `${current.current.y}px`);
      if (!settled) frameRef.current = requestAnimationFrame(tick);
    }
    frameRef.current = requestAnimationFrame(tick);
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    const now = Date.now();
    const dt = Math.max(1, now - lastMouse.current.t);
    const vx = (e.clientX - lastMouse.current.x) / dt * 16;
    const vy = (e.clientY - lastMouse.current.y) / dt * 16;
    lastMouse.current = { x: e.clientX, y: e.clientY, t: now };

    const speed = Math.sqrt(vx * vx + vy * vy);
    const force = Math.min(speed * 0.6, 8);

    if (speed > 0.3) {
      target.current = { x: (vx / speed) * force, y: (vy / speed) * force };
      animateShadow();
    }
  };

  const handleMouseLeave = () => {
    target.current = { x: 3, y: -1.5 };
    animateShadow();
  };

  return (
    <div className="select-none">
      <h1
        ref={h1Ref}
        className={`hero-glitch font-bold tracking-tighter ${className}`}
        aria-label={text.replace(/\s+/g, " ")}
        onMouseEnter={(e) => { lastMouse.current = { x: e.clientX, y: e.clientY, t: Date.now() }; }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {display}
      </h1>
    </div>
  );
};

export default function Hero() {
  return (
    <section data-pip-view="about" id="hero" data-ghost-world aria-label="About Nikolai Tennant" className="hero-home relative isolate overflow-hidden bg-background">
      <WavyCanvas />
      <ParticleField />
      <div className="absolute inset-x-0 bottom-0 z-[2] h-[32%] bg-gradient-to-t from-background to-transparent pointer-events-none" />

      <div className="hero-home-grid relative z-10 mx-auto grid max-w-6xl items-center">
        <div id="about" className="hero-intro">
          <div className="hero-identity">
            <Image src="/nikolai-tennant-portrait.webp" alt="" width={42} height={42} priority />
            <p className="hero-location">{personalInfo.title} <span aria-hidden="true">/</span> {personalInfo.location}</p>
          </div>
          <GlitchText text={personalInfo.name.replace(" ", "\n").toUpperCase()} className="hero-name" delay={105} />
          <p className="hero-specialty">{personalInfo.subtitle}</p>
          <p className="hero-bio">I like taking a question from the first experiment to working software. At AlphaX, I built a multi-agent system that helps investors map where companies operate. In my research at Brown, I’ve used machine learning to explore what a single cell can tell us about ageing.</p>
          <div className="hero-credentials"><Link className="hero-paper" href="/research/">Co-first author · <i>Scientific Reports</i> (2026) <ArrowRight size={15} aria-hidden="true" /></Link>
            <Link className="hero-degree" href="/experience/#brown-masters">MSc in Data Science, Brown University <ArrowRight size={13} aria-hidden="true" /></Link></div>

          <div className="hero-actions">
            <Link href="/about/" className="hero-primary">
              About me <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link href="/#selected-work" className="hero-secondary">Explore my work <ArrowDown size={16} aria-hidden="true" /></Link>
          </div>

          <div className="hero-socials">
            {[
              { icon: Github, href: personalInfo.github, label: "GitHub" },
              { icon: Linkedin, href: personalInfo.linkedin, label: "LinkedIn" },
              { icon: Mail, href: `mailto:${personalInfo.email}`, label: "Email" },
            ].map(({ icon: Icon, href, label }) => (
              <a key={href} href={href} aria-label={label} className="hover:text-foreground">
                <Icon size={17} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <GhostGuide homeBird />
      </div>
    </section>
  );
}
