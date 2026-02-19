"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

function ServiceIcon({
  name,
  className,
}: {
  name:
    | "sgc"
    | "automation"
    | "audit"
    | "training"
    | "psy"
    | "software";
  className?: string;
}) {
  const base = className ?? "";

  if (name === "sgc") {
    return (
      <svg viewBox="0 0 24 24" className={base} fill="none" aria-hidden="true">
        <path
          d="M8 3h7l3 3v15a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <path
          d="M15 3v4a1 1 0 0 0 1 1h4"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <path
          d="M9 12h6M9 16h6"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (name === "automation") {
    return (
      <svg viewBox="0 0 24 24" className={base} fill="none" aria-hidden="true">
        <path
          d="M7 7h10v10H7V7Z"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <path
          d="M4 12h3M17 12h3M12 4v3M12 17v3"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (name === "audit") {
    return (
      <svg viewBox="0 0 24 24" className={base} fill="none" aria-hidden="true">
        <path
          d="M12 3l7 4v6c0 5-3.5 8.5-7 9-3.5-.5-7-4-7-9V7l7-4Z"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <path
          d="M9.5 12l1.7 1.7L14.8 10"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (name === "training") {
    return (
      <svg viewBox="0 0 24 24" className={base} fill="none" aria-hidden="true">
        <path
          d="M4 6l8-3 8 3-8 3-8-3Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M6 10v6c0 1 4 3 6 3s6-2 6-3v-6"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (name === "psy") {
    return (
      <svg viewBox="0 0 24 24" className={base} fill="none" aria-hidden="true">
        <path
          d="M12 3a7 7 0 0 0-7 7c0 3.2 2.1 5.9 5 6.7V21h4v-4.3c2.9-.8 5-3.5 5-6.7a7 7 0 0 0-7-7Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M9.5 10.5c.3-.9 1.1-1.5 2.1-1.5 1.2 0 2.2 1 2.2 2.2 0 1.6-2 1.7-2 3"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" className={base} fill="none" aria-hidden="true">
      <path
        d="M8 17l-4-5 4-5M16 7l4 5-4 5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14 6l-4 12"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function TerminalDemo() {
  const lines = useMemo(
    () => [
      "> git checkout -b feature/ops-admin-suite",
      "> npm run dev",
      "[pilsist] boot: ops-admin suite",
      "[dev] watch: app/(public) · api · workflows",
      "// src/domain/sgc/types.ts",
      "export type Hallazgo = {",
      "  id: string;",
      "  severidad: 'menor' | 'mayor';",
      "  criterio: string;",
      "  evidenciaIds: string[];",
      "};",
      "// src/workflows/cierre-mes.ts",
      "import { auditoria } from '@/services/auditoria';",
      "import { kpi } from '@/services/kpi';",
      "import { competencias } from '@/services/competencias';",
      "import { psicometria } from '@/services/psicometria';",
      "export async function cerrarMes(ctx: { orgId: string; mes: string }) {",
      "  const evidencia = await auditoria.generarEvidencia(ctx);",
      "  const indicadores = await kpi.calcular(ctx);",
      "  const matriz = await competencias.actualizar(ctx);",
      "  await psicometria.sincronizarPerfiles(ctx);",
      "  return { evidencia, indicadores, matriz };",
      "}",
      "",
      "// src/services/auditoria.ts",
      "export const auditoria = {",
      "  async generarEvidencia({ orgId, mes }) {",
      "    return { orgId, mes, checksum: crypto.randomUUID() };",
      "  },",
      "};",
      "",
      "// src/services/kpi.ts",
      "export const kpi = {",
      "  async calcular({ orgId, mes }) {",
      "    return { orgId, mes, cumplimiento: 0.92, noConformidades: 2 };",
      "  },",
      "};",
      "",
      "// src/services/competencias.ts",
      "export const competencias = {",
      "  async actualizar({ orgId }) {",
      "    return { orgId, gaps: ['auditor-interno', 'analisis-causa-raiz'] };",
      "  },",
      "};",
      "",
      "// src/api/sgc/hallazgos/route.ts",
      "export async function POST(req: Request) {",
      "  const payload = await req.json();",
      "  return Response.json({ ok: true, id: crypto.randomUUID(), ...payload });",
      "}",
      "",
      "> npm test",
      " PASS  src/workflows/cierre-mes.test.ts",
      "  cerrarMes()",
      "    ✓ genera evidencia y calcula KPIs (42ms)",
      "    ✓ actualiza matriz de competencias (19ms)",
      "    ✓ sincroniza perfiles psicométricos (23ms)",
      "",
      "Test Suites: 1 passed, 1 total",
      "Tests:       3 passed, 3 total",
      "Time:        0.79 s",
      "",
      "[audit] generarEvidencia(): ok · checksum=...",
      "[kpi] calcular(): cumplimiento=0.92 · nc=2",
      "[sgc] hallazgos: POST /api/sgc/hallazgos 201",
    ],
    [],
  );

  const windowSize = 12;
  const [count, setCount] = useState(1);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let i = 1;
    const id = window.setInterval(() => {
      i += 1;
      if (i > lines.length) i = 1;
      setCount(i);
    }, 420);

    return () => window.clearInterval(id);
  }, [lines.length]);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTop = el.scrollHeight;
  }, [count]);

  const visibleLines = useMemo(() => {
    const lastIndex = count - 1;
    const size = Math.min(windowSize, lines.length);
    const start = lastIndex - (size - 1);

    return Array.from({ length: size }, (_, i) => {
      let idx = start + i;
      while (idx < 0) idx += lines.length;
      idx = idx % lines.length;
      return { idx, text: lines[idx] };
    });
  }, [count, lines, windowSize]);

  return (
    <div className="flex h-full w-full flex-col bg-zinc-950/90 text-zinc-100">
      <div className="flex items-center justify-between border-b border-white/10 bg-zinc-950/60 px-5 py-4">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-300/80" />
        </div>
        <p className="text-[11px] font-medium tracking-[0.2em] text-zinc-400">PILSIST · OPS CONSOLE</p>
        <div className="w-10" />
      </div>

      <div className="min-h-0 flex-1 px-5 py-5">
        <div
          ref={scrollRef}
          className="h-full overflow-y-auto font-mono text-[11px] leading-5 text-zinc-200"
        >
          {visibleLines.map(({ idx, text }) => (
            <div key={`${idx}-${text}`} className="whitespace-pre-wrap">
              <span className={text.startsWith(">") ? "text-emerald-300" : ""}>{text}</span>
            </div>
          ))}
          <div className="whitespace-pre-wrap">
            <span className="text-zinc-300">$</span>
            <span className="ml-2 inline-block h-4 w-2 translate-y-[2px] bg-zinc-200/70" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CinematicLanding() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const sceneOverlayRef = useRef<HTMLDivElement | null>(null);
  const heroRef = useRef<HTMLElement | null>(null);
  const servicesRef = useRef<HTMLElement | null>(null);
  const capabilitiesRef = useRef<HTMLElement | null>(null);
  const processRef = useRef<HTMLElement | null>(null);
  const contactRef = useRef<HTMLElement | null>(null);

  const sectionRefs = useMemo(
    () => [servicesRef, capabilitiesRef, processRef, contactRef],
    [],
  );

  useEffect(() => {
    if (!rootRef.current) return;

    const cleanupFns: Array<() => void> = [];

    if (typeof window !== "undefined") {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduceMotion) return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const overlay = sceneOverlayRef.current;
      if (overlay) {
        gsap.set(overlay, {
          opacity: 1,
        });
      }

      const parallaxEls = Array.from(
        rootRef.current?.querySelectorAll("[data-parallax]") ?? [],
      ) as HTMLElement[];

      parallaxEls.forEach((el) => {
        const direction = el.dataset.parallax === "down" ? 1 : -1;
        gsap.to(el, {
          y: 16 * direction,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        });
      });

      if (heroRef.current) {
        gsap.to(heroRef.current, {
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "+=120%",
            pin: true,
            scrub: 0.8,
            anticipatePin: 1,
          },
        });

        const heroTitle = heroRef.current.querySelector("[data-hero-title]");
        const heroKicker = heroRef.current.querySelector("[data-hero-kicker]");
        const heroBody = heroRef.current.querySelector("[data-hero-body]");
        const heroCard = heroRef.current.querySelector("[data-hero-card]");
        const heroGlow = heroRef.current.querySelector("[data-hero-glow]");

        if (heroGlow) {
          gsap.fromTo(
            heroGlow,
            { opacity: 0.65, filter: "blur(60px)" },
            {
              opacity: 1,
              filter: "blur(90px)",
              ease: "none",
              scrollTrigger: {
                trigger: heroRef.current,
                start: "top top",
                end: "+=120%",
                scrub: 1,
              },
            },
          );
        }

        if (heroKicker) {
          gsap.fromTo(
            heroKicker,
            { opacity: 0, y: 12 },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              ease: "power3.out",
              scrollTrigger: {
                trigger: heroRef.current,
                start: "top 80%",
                end: "top 30%",
                scrub: true,
              },
            },
          );
        }

        if (heroTitle) {
          gsap.fromTo(
            heroTitle,
            { opacity: 0, y: 24 },
            {
              opacity: 1,
              y: 0,
              duration: 1,
              ease: "power3.out",
              scrollTrigger: {
                trigger: heroRef.current,
                start: "top 80%",
                end: "top 25%",
                scrub: true,
              },
            },
          );
        }

        if (heroBody) {
          gsap.fromTo(
            heroBody,
            { opacity: 0, y: 18 },
            {
              opacity: 1,
              y: 0,
              duration: 0.9,
              ease: "power3.out",
              scrollTrigger: {
                trigger: heroRef.current,
                start: "top 70%",
                end: "top 20%",
                scrub: true,
              },
            },
          );
        }

        if (heroCard) {
          gsap.fromTo(
            heroCard,
            { opacity: 0, y: 28, rotateX: 10 },
            {
              opacity: 1,
              y: 0,
              rotateX: 0,
              transformPerspective: 900,
              duration: 1.2,
              ease: "power3.out",
              scrollTrigger: {
                trigger: heroRef.current,
                start: "top 65%",
                end: "top 15%",
                scrub: true,
              },
            },
          );

          gsap.to(heroCard, {
            y: -16,
            ease: "none",
            scrollTrigger: {
              trigger: heroRef.current,
              start: "top top",
              end: "+=120%",
              scrub: 1.1,
            },
          });
        }
      }

      ScrollTrigger.matchMedia({
        "(min-width: 768px)": () => {
          sectionRefs.forEach((ref) => {
            if (!ref.current) return;
            const section = ref.current;

            if (section === contactRef.current) return;

            ScrollTrigger.create({
              trigger: section,
              start: "top top",
              end: "+=55%",
              pin: true,
              pinSpacing: true,
              anticipatePin: 1,
            });
          });
        },
      });

      sectionRefs.forEach((ref) => {
        if (!ref.current) return;
        const section = ref.current;

        gsap.set(section, { opacity: 1 });

        const children = section.querySelectorAll("[data-reveal]");
        if (children.length > 0) {
          gsap.fromTo(
            children,
            { opacity: 0, y: 28, filter: "blur(8px)" },
            {
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
              ease: "power3.out",
              duration: 0.9,
              stagger: 0.08,
              scrollTrigger: {
                trigger: section,
                start: "top 78%",
                end: "top 30%",
                scrub: true,
              },
            },
          );
        }

        if (overlay) {
          let color = "rgba(16,185,129,0.22)";
          let color2 = "rgba(34,211,238,0.18)";

          if (section === servicesRef.current) {
            color = "rgba(34,211,238,0.20)";
            color2 = "rgba(99,102,241,0.14)";
          } else if (section === capabilitiesRef.current) {
            color = "rgba(16,185,129,0.20)";
            color2 = "rgba(34,211,238,0.12)";
          } else if (section === processRef.current) {
            color = "rgba(99,102,241,0.18)";
            color2 = "rgba(244,63,94,0.10)";
          } else if (section === contactRef.current) {
            color = "rgba(244,63,94,0.12)";
            color2 = "rgba(34,211,238,0.10)";
          }

          ScrollTrigger.create({
            trigger: section,
            start: "top 65%",
            end: "bottom 35%",
            onEnter: () => {
              gsap.to(overlay, {
                duration: 0.8,
                ease: "power2.out",
                background: `radial-gradient(800px circle at 15% 20%, ${color}, rgba(0,0,0,0) 55%), radial-gradient(900px circle at 85% 75%, ${color2}, rgba(0,0,0,0) 60%)`,
              });
            },
            onEnterBack: () => {
              gsap.to(overlay, {
                duration: 0.8,
                ease: "power2.out",
                background: `radial-gradient(800px circle at 15% 20%, ${color}, rgba(0,0,0,0) 55%), radial-gradient(900px circle at 85% 75%, ${color2}, rgba(0,0,0,0) 60%)`,
              });
            },
          });
        }

        gsap.fromTo(
          section,
          { backgroundColor: "rgba(255,255,255,0)" },
          {
            backgroundColor: "rgba(255,255,255,0.02)",
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top 70%",
              end: "top 20%",
              scrub: true,
            },
          },
        );
      });

      if (servicesRef.current) {
        const services = servicesRef.current;
        const cards = Array.from(
          services.querySelectorAll("[data-service-card]"),
        ) as HTMLElement[];
        const grid = services.querySelector(
          "[data-services-grid]",
        ) as HTMLElement | null;
        const pulse = services.querySelector(
          "[data-services-pulse]",
        ) as HTMLElement | null;

        if (cards.length > 0 && grid) {
          const setActive = (activeIndex: number) => {
            cards.forEach((el, i) => {
              const isActive = i === activeIndex;
              gsap.to(el, {
                duration: 0.35,
                ease: "power2.out",
                opacity: isActive ? 1 : 0.78,
                y: isActive ? -2 : 0,
                borderColor: isActive
                  ? "rgba(34, 211, 238, 0.30)"
                  : "rgba(255,255,255,0.10)",
                boxShadow: isActive
                  ? "0 0 0 1px rgba(34, 211, 238, 0.18), 0 24px 90px rgba(0,0,0,0.45)"
                  : "none",
              });
            });

            if (pulse) {
              const el = cards[Math.max(0, Math.min(cards.length - 1, activeIndex))];
              const top = el.offsetTop;
              const left = el.offsetLeft;
              const width = el.offsetWidth;
              const height = el.offsetHeight;

              gsap.to(pulse, {
                duration: 0.45,
                ease: "power2.out",
                opacity: 1,
                top: top - 14,
                left: left - 14,
                width: width + 28,
                height: height + 28,
              });
            }
          };

          setActive(0);

          const tl = gsap.timeline({ paused: true, repeat: -1 });
          const stepDuration = 1.2;
          cards.forEach((_, i) => {
            tl.add(() => setActive(i)).to({}, { duration: stepDuration });
          });

          ScrollTrigger.create({
            trigger: services,
            start: "top 70%",
            end: "bottom 30%",
            onEnter: () => tl.play(),
            onEnterBack: () => tl.play(),
            onLeave: () => tl.pause(),
            onLeaveBack: () => tl.pause(),
          });

          if (typeof window !== "undefined") {
            const canHover = window.matchMedia("(hover: hover)").matches;
            if (canHover) {
              cards.forEach((el, i) => {
                const onEnter = () => {
                  tl.pause();
                  setActive(i);
                };
                const onLeave = () => {
                  tl.play();
                };

                el.addEventListener("mouseenter", onEnter);
                el.addEventListener("mouseleave", onLeave);
                cleanupFns.push(() => {
                  el.removeEventListener("mouseenter", onEnter);
                  el.removeEventListener("mouseleave", onLeave);
                });
              });
            }
          }
        }
      }

      if (capabilitiesRef.current) {
        const cap = capabilitiesRef.current;
        const counters = Array.from(
          cap.querySelectorAll("[data-count-value]"),
        ) as HTMLElement[];

        if (counters.length > 0) {
          ScrollTrigger.create({
            trigger: cap,
            start: "top 70%",
            once: true,
            onEnter: () => {
              counters.forEach((el) => {
                const toRaw = el.getAttribute("data-count-to") ?? "0";
                const to = Number(toRaw);
                const prefix = el.getAttribute("data-count-prefix") ?? "";
                const suffix = el.getAttribute("data-count-suffix") ?? "";
                const decimals = Number(el.getAttribute("data-count-decimals") ?? "0");

                const state = { value: 0 };
                gsap.to(state, {
                  value: to,
                  duration: 2.2,
                  ease: "power1.out",
                  onUpdate: () => {
                    const formatted =
                      decimals > 0
                        ? state.value.toFixed(decimals)
                        : Math.round(state.value).toString();
                    el.textContent = `${prefix}${formatted}${suffix}`;
                  },
                });
              });
            },
          });
        }
      }

      if (processRef.current) {
        const process = processRef.current;
        const steps = Array.from(
          process.querySelectorAll("[data-process-step]"),
        ) as HTMLElement[];
        const progress = process.querySelector(
          "[data-process-progress]",
        ) as HTMLElement | null;
        const dot = process.querySelector(
          "[data-process-dot]",
        ) as HTMLElement | null;
        const rail = process.querySelector(
          "[data-process-rail]",
        ) as HTMLElement | null;
        const detail = process.querySelector(
          "[data-process-detail]",
        ) as HTMLElement | null;
        const detailTitle = process.querySelector(
          "[data-process-detail-title]",
        ) as HTMLElement | null;
        const detailBody = process.querySelector(
          "[data-process-detail-body]",
        ) as HTMLElement | null;
        const detailMeta = process.querySelector(
          "[data-process-detail-meta]",
        ) as HTMLElement | null;

        if (progress) gsap.set(progress, { scaleY: 0, transformOrigin: "top" });
        if (dot) gsap.set(dot, { y: 0 });

        const details = [
          {
            title: "Diagnóstico",
            body: "Levantamiento rápido: contexto, brechas, riesgos, indicadores y evidencia disponible. Definimos alcance realista y un plan de trabajo.",
            meta: "Salida: mapa + backlog priorizado",
          },
          {
            title: "Diseño",
            body: "Diseñamos el sistema (procesos, documentación, métricas, responsables) y, si aplica, automatizamos flujos y reportes para operar con evidencia.",
            meta: "Salida: blueprint + plantillas",
          },
          {
            title: "Implementación",
            body: "Acompañamiento en campo: capacitación, despliegue de herramientas y ejecución de auditorías 1ra/2da parte. Cerramos brechas con acciones concretas.",
            meta: "Salida: evidencias + acciones",
          },
          {
            title: "Sostenimiento",
            body: "Seguimiento periódico: revisiones, mejora continua y fortalecimiento de competencias. El sistema se mantiene vivo y medible.",
            meta: "Salida: ciclos de revisión + KPIs",
          },
        ];

        const setActive = (activeIndex: number) => {
          steps.forEach((el, i) => {
            const isActive = i === activeIndex;
            gsap.to(el, {
              duration: 0.28,
              ease: "power2.out",
              backgroundColor: isActive ? "rgba(255,255,255,0.85)" : "rgba(255,255,255,0.65)",
              borderColor: isActive
                ? "rgba(34, 211, 238, 0.35)"
                : "rgba(0,0,0,0.10)",
              boxShadow: isActive
                ? "0 0 0 1px rgba(34, 211, 238, 0.14), 0 28px 90px rgba(0,0,0,0.18)"
                : "none",
              y: isActive ? -2 : 0,
              opacity: isActive ? 1 : 0.9,
            });
          });

          if (detail && detailTitle && detailBody && detailMeta) {
            const d = details[Math.max(0, Math.min(details.length - 1, activeIndex))];
            gsap.to(detail, {
              duration: 0.18,
              ease: "power2.out",
              opacity: 0,
              y: 8,
              onComplete: () => {
                detailTitle.textContent = d.title;
                detailBody.textContent = d.body;
                detailMeta.textContent = d.meta;
                gsap.to(detail, {
                  duration: 0.28,
                  ease: "power2.out",
                  opacity: 1,
                  y: 0,
                });
              },
            });
          }
        };

        const progressTo = progress
          ? gsap.quickTo(progress, "scaleY", { duration: 0.18, ease: "none" })
          : null;
        const dotTo = dot ? gsap.quickTo(dot, "y", { duration: 0.18, ease: "none" }) : null;

        let currentIndex = -1;
        let resumeTimeout: number | null = null;

        const setProgress = (p: number) => {
          if (progressTo) progressTo(p);
          if (dotTo && rail) dotTo(rail.clientHeight * p);
        };

        if (steps.length > 0) {
          currentIndex = 0;
          setActive(0);
          setProgress(0);
        }

        const stepCount = steps.length;

        const processTl = gsap.timeline({ paused: true, repeat: -1 });
        const stepDuration = 1.4;

        if (stepCount > 0) {
          steps.forEach((_, i) => {
            processTl
              .add(() => {
                currentIndex = i;
                setActive(i);
                const p = stepCount <= 1 ? 0 : i / (stepCount - 1);
                setProgress(p);
              })
              .to({}, { duration: stepDuration });
          });

          processTl.add(() => {
            currentIndex = 0;
            setActive(0);
            setProgress(0);
          });
        }

        if (typeof window !== "undefined" && steps.length > 0) {
          const canHover = window.matchMedia("(hover: hover)").matches;

          const activateManual = (idx: number) => {
            currentIndex = idx;
            setActive(idx);
            const p = steps.length <= 1 ? 0 : idx / (steps.length - 1);
            setProgress(p);
          };

          const resumeLoop = () => {
            if (resumeTimeout) {
              window.clearTimeout(resumeTimeout);
              resumeTimeout = null;
            }

            processTl.play();
          };

          const pauseLoop = () => {
            if (resumeTimeout) {
              window.clearTimeout(resumeTimeout);
              resumeTimeout = null;
            }

            processTl.pause();
          };

          steps.forEach((el, i) => {
            const onClick = () => {
              pauseLoop();
              activateManual(i);
              resumeTimeout = window.setTimeout(() => {
                resumeTimeout = null;
                resumeLoop();
              }, 2200);
            };
            el.addEventListener("click", onClick);

            let onEnter: (() => void) | null = null;
            let onLeave: (() => void) | null = null;
            if (canHover) {
              onEnter = () => {
                pauseLoop();
                activateManual(i);
              };
              onLeave = () => resumeLoop();
              el.addEventListener("mouseenter", onEnter);
              el.addEventListener("mouseleave", onLeave);
            }

            cleanupFns.push(() => {
              el.removeEventListener("click", onClick);
              if (onEnter) el.removeEventListener("mouseenter", onEnter);
              if (onLeave) el.removeEventListener("mouseleave", onLeave);
            });
          });
        }

        ScrollTrigger.create({
          trigger: process,
          start: "top 70%",
          end: "bottom 30%",
          onEnter: () => processTl.play(),
          onEnterBack: () => processTl.play(),
          onLeave: () => processTl.pause(),
          onLeaveBack: () => processTl.pause(),
        });

        cleanupFns.push(() => {
          if (resumeTimeout && typeof window !== "undefined") {
            window.clearTimeout(resumeTimeout);
          }
        });
      }

      ScrollTrigger.refresh();
    }, rootRef);

    return () => {
      cleanupFns.forEach((fn) => fn());
      ctx.revert();
    };
  }, [sectionRefs]);

  return (
    <div ref={rootRef} className="min-h-screen bg-zinc-50 text-zinc-900">
      <div
        ref={sceneOverlayRef}
        className="pointer-events-none fixed inset-0 -z-0 opacity-0"
        style={{
          background:
            "radial-gradient(900px circle at 15% 20%, rgba(34,211,238,0.20), rgba(255,255,255,0) 55%), radial-gradient(1100px circle at 85% 75%, rgba(16,185,129,0.16), rgba(255,255,255,0) 60%)",
          mixBlendMode: "multiply",
        }}
      />

      <header className="mx-auto flex w-full max-w-6xl items-center justify-between rounded-3xl border border-black/10 bg-white/70 px-6 py-6 shadow-[0_0_0_1px_rgba(0,0,0,0.04),0_24px_80px_-24px_rgba(0,0,0,0.18)] backdrop-blur">
        <div className="flex items-center gap-3">
          <div className="rounded-3xl border border-black/10 bg-white/60 px-4 py-3 backdrop-blur">
            <p className="text-sm font-semibold tracking-[0.22em] text-zinc-900">PILSIST</p>
            <p className="mt-1 text-[11px] tracking-[0.18em] text-zinc-800">SISTEMAS · COMPETENCIAS</p>
          </div>
        </div>

        <nav className="hidden items-center gap-8 text-sm text-zinc-800 md:flex">
          <a className="transition-colors hover:text-zinc-900" href="#servicios">
            Servicios
          </a>
          <a className="transition-colors hover:text-zinc-900" href="#capacidades">
            Enfoque
          </a>
          <a className="transition-colors hover:text-zinc-900" href="#proceso">
            Proceso
          </a>
          <a className="transition-colors hover:text-zinc-900" href="#contacto">
            Contacto
          </a>
          <a className="transition-colors hover:text-zinc-900" href="/app/login">
            Acceso
          </a>
        </nav>

        <a
          href="#contacto"
          className="inline-flex h-12 items-center justify-center rounded-full bg-zinc-900 px-6 text-sm font-semibold text-zinc-50 transition-colors hover:bg-zinc-800"
        >
          Agenda una llamada
        </a>
        <a
          href="/app/login"
          className="ml-3 hidden h-12 items-center justify-center rounded-full border border-black/10 bg-white/60 px-6 text-sm font-semibold text-zinc-900 backdrop-blur transition-colors hover:bg-white md:inline-flex"
        >
          Clientes / Admin
        </a>
      </header>

      <main>
        <section ref={heroRef} className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0">
            <div
              data-hero-glow
              className="absolute left-1/2 top-[-240px] h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-cyan-400/10 blur-3xl"
            />
            <div className="absolute bottom-[-260px] right-[-120px] h-[520px] w-[520px] rounded-full bg-emerald-400/10 blur-3xl" />
          </div>

          <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-12 px-6 pb-20 pt-14 md:grid-cols-2 md:pb-28 md:pt-20">
            <div className="flex flex-col justify-center">
              <p data-hero-kicker className="text-xs font-medium tracking-[0.26em] text-zinc-800">
                SISTEMAS DE GESTIÓN · CERTIFICACIÓN · CAPACITACIÓN · TALENTO - SOFTWARE PARA OPERACIÓN Y ADMINISTRACIÓN
              </p>
              <h1
                data-hero-title
                className="mt-6 text-balance text-4xl font-semibold leading-tight tracking-tight text-zinc-800 md:text-6xl"
              >
                Orden.
                <span className="block bg-gradient-to-r from-cyan-200 via-emerald-200 to-zinc-50 bg-clip-text text-transparent">
                  Evidencia.
                </span>
                Competencia real.
              </h1>
              <p data-hero-body className="mt-6 max-w-xl text-pretty text-lg leading-8 text-zinc-950">
                Ayudamos a organizaciones a implementar sistemas de gestión, preparar auditorías, desarrollar
                competencias y evaluar talento con herramientas objetivas.
              </p>

              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#contacto"
                  className="inline-flex h-12 items-center justify-center rounded-full bg-zinc-900 px-6 text-sm font-semibold text-zinc-50 transition-colors hover:bg-zinc-800"
                >
                  Solicitar diagnóstico
                </a>
                <a
                  href="#servicios"
                  className="inline-flex h-12 items-center justify-center rounded-full border border-black/10 bg-white/60 px-6 text-sm font-semibold text-zinc-900 backdrop-blur transition-colors hover:bg-white"
                >
                  Ver servicios
                </a>
              </div>

              <div className="mt-12 flex flex-wrap items-center gap-3 text-xs text-zinc-950">
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">
                  Implementación guiada
                </span>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">
                  Auditoría y cumplimiento
                </span>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">
                  Evidencia y métricas
                </span>
              </div>
            </div>

            <div className="relative flex items-center justify-center">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-b from-white/5 to-transparent" />
              <div
                data-hero-card
                className="relative flex w-full overflow-hidden rounded-3xl border border-black/10 bg-white/70 backdrop-blur md:h-[420px]"
              >
                <span className="pointer-events-none absolute right-5 top-5 rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1 text-xs text-emerald-200">
                  LIVE
                </span>
                <TerminalDemo />
              </div>
            </div>
          </div>
        </section>

        <section
          id="servicios"
          ref={servicesRef}
          className="relative mx-auto w-full max-w-6xl px-6 py-20 md:min-h-screen md:py-28"
        >
          <div data-reveal className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.26em] text-zinc-800">SERVICIOS</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-zinc-800 md:text-4xl">
              Una oferta integral para gestión, auditoría y talento
            </h2>
            <p className="mt-4 text-lg leading-8 text-zinc-950">
              Te acompañamos desde el diseño del sistema hasta la evidencia en auditoría y la evaluación de
              competencias.
            </p>
          </div>

          <div data-services-grid className="relative mt-10">
            <div
              data-services-pulse
              className="pointer-events-none absolute rounded-[40px] bg-gradient-to-r from-cyan-300/12 via-emerald-300/10 to-transparent opacity-0 blur-2xl"
              style={{ top: 0, left: 0, width: 0, height: 0 }}
            />

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
              <div
                data-service-card
                data-reveal
                data-parallax="down"
                className="rounded-3xl border border-black/10 bg-white/70 p-6 transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="flex items-start gap-4">
                  <span className="rounded-2xl border border-black/10 bg-white/70 p-3.5 text-cyan-700">
                    <ServiceIcon name="sgc" className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-zinc-800">Desarrollo de Sistema de Gestión</h3>
                    <p className="mt-2 text-sm leading-7 text-zinc-950">
                      Diseño e implementación: procesos, documentación, indicadores, riesgos y control de cambios.
                    </p>
                  </div>
                </div>
              </div>

              <div
                data-service-card
                data-reveal
                data-parallax="up"
                className="rounded-3xl border border-black/10 bg-white/70 p-6 transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="flex items-start gap-4">
                  <span className="rounded-2xl border border-black/10 bg-white/70 p-3.5 text-emerald-700">
                    <ServiceIcon name="automation" className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-zinc-800">
                      Desarrollo y automatización de sistemas de gestión
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-zinc-950">
                      Workflows, tableros, control de evidencias y reportes para operar el SGC sin fricción.
                    </p>
                  </div>
                </div>
              </div>

              <div
                data-service-card
                data-reveal
                data-parallax="down"
                className="rounded-3xl border border-black/10 bg-white/70 p-6 transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="flex items-start gap-4">
                  <span className="rounded-2xl border border-black/10 bg-white/70 p-3.5 text-indigo-700">
                    <ServiceIcon name="audit" className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-zinc-800">
                      Certificación (auditorías 1ra y 2da parte)
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-zinc-950">
                      Preparación, ejecución y seguimiento. Evidencia clara, hallazgos accionables y mejora
                      continua.
                    </p>
                  </div>
                </div>
              </div>

              <div
                data-service-card
                data-reveal
                data-parallax="up"
                className="rounded-3xl border border-black/10 bg-white/70 p-6 transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="flex items-start gap-4">
                  <span className="rounded-2xl border border-black/10 bg-white/70 p-3.5 text-amber-700">
                    <ServiceIcon name="training" className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-zinc-800">Capacitación y competencias</h3>
                    <p className="mt-2 text-sm leading-7 text-zinc-950">
                      Programas para cerrar brechas, desarrollar habilidades y estandarizar ejecución en equipos.
                    </p>
                  </div>
                </div>
              </div>

              <div
                data-service-card
                data-reveal
                data-parallax="down"
                className="rounded-3xl border border-black/10 bg-white/70 p-6 transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="flex items-start gap-4">
                  <span className="rounded-2xl border border-black/10 bg-white/70 p-3.5 text-fuchsia-700">
                    <ServiceIcon name="psy" className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-zinc-800">Psicometría y búsqueda de vacantes</h3>
                    <p className="mt-2 text-sm leading-7 text-zinc-950">
                      Evaluaciones psicométricas, perfiles por puesto y apoyo en atracción de talento con criterios
                      objetivos.
                    </p>
                  </div>
                </div>
              </div>

              <div
                data-service-card
                data-reveal
                data-parallax="up"
                className="rounded-3xl border border-black/10 bg-white/70 p-6 transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="flex items-start gap-4">
                  <span className="rounded-2xl border border-black/10 bg-white/70 p-3.5 text-slate-800">
                    <ServiceIcon name="software" className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-zinc-800">
                      Desarrollo de software (operación y administración)
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-zinc-950">
                      Automatizamos procesos y construimos herramientas internas: flujos, tableros, reportes y
                      trazabilidad.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="capacidades"
          ref={capabilitiesRef}
          className="relative mx-auto w-full max-w-6xl px-6 py-20 md:min-h-screen md:py-28"
        >
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
            <div data-reveal>
              <p className="text-xs font-medium tracking-[0.26em] text-zinc-800">ENFOQUE</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-zinc-800 md:text-4xl">
                Rigor, evidencia y mejora continua
              </h2>
              <p className="mt-4 text-lg leading-8 text-zinc-950">
                Metodologías claras. Entregables medibles. Implementación que se sostiene.
              </p>

              <div data-reveal className="mt-8 rounded-3xl border border-black/10 bg-white/70 p-6">
                <div className="flex items-center justify-between gap-6">
                  <p className="text-xs font-medium tracking-[0.26em] text-zinc-800">
                    MINI DASHBOARD (EJEMPLO)
                  </p>
                  <span className="rounded-full border border-black/10 bg-white/70 px-3 py-1 text-[11px] font-medium text-zinc-800">
                    último corte: hoy
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-4">
                  <div className="rounded-2xl border border-black/10 bg-white/70 p-4">
                    <p className="text-xs text-zinc-800">Cumplimiento</p>
                    <div className="mt-2 flex items-end justify-between gap-3">
                      <p className="text-2xl font-semibold text-zinc-800">
                        <span data-count-value data-count-to="92" data-count-suffix="%">
                          92%
                        </span>
                      </p>
                      <span className="rounded-full border border-emerald-400/30 bg-emerald-400/15 px-2 py-1 text-[11px] font-medium text-emerald-800">
                        +4.1%
                      </span>
                    </div>
                    <div className="mt-3 h-2 w-full rounded-full bg-black/5">
                      <div className="h-2 w-[92%] rounded-full bg-gradient-to-r from-emerald-400/70 via-cyan-400/60 to-emerald-300/60" />
                    </div>
                  </div>

                  <div className="rounded-2xl border border-black/10 bg-white/70 p-4">
                    <p className="text-xs text-zinc-800">Hallazgos críticos</p>
                    <div className="mt-2 flex items-end justify-between gap-3">
                      <p className="text-2xl font-semibold text-zinc-800">
                        <span data-count-value data-count-to="8">8</span>
                      </p>
                      <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-2 py-1 text-[11px] font-medium text-cyan-900">
                        -40%
                      </span>
                    </div>
                    <p className="mt-3 text-[11px] text-zinc-800">target: &lt;= 10</p>
                  </div>

                  <div className="rounded-2xl border border-black/10 bg-white/70 p-4">
                    <p className="text-xs text-zinc-800">Procesos estandarizados</p>
                    <div className="mt-2 flex items-end justify-between gap-3">
                      <p className="text-2xl font-semibold text-zinc-800">
                        <span
                          data-count-value
                          data-count-to="83"
                          data-count-prefix="+"
                          data-count-suffix="%"
                        >
                          +30%
                        </span>
                      </p>
                      <span className="rounded-full border border-indigo-400/30 bg-indigo-400/10 px-2 py-1 text-[11px] font-medium text-indigo-900">
                        estable
                      </span>
                    </div>
                    <p className="mt-3 text-[11px] text-zinc-800">cambios controlados · evidencia lista</p>
                  </div>

                  <div className="rounded-2xl border border-black/10 bg-white/70 p-4">
                    <p className="text-xs text-zinc-800">Competencias</p>
                    <div className="mt-2 flex items-end justify-between gap-3">
                      <p className="text-2xl font-semibold text-zinc-800">
                        <span data-count-value data-count-to="8">8</span>
                        <span className="text-zinc-800">/10</span>
                      </p>
                      <span className="rounded-full border border-amber-400/30 bg-amber-400/15 px-2 py-1 text-[11px] font-medium text-amber-900">
                        +2
                      </span>
                    </div>
                    <p className="mt-3 text-[11px] text-zinc-800">brechas: auditor interno, RCA</p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  <span className="rounded-full border border-black/10 bg-white/70 px-3 py-1 text-[11px] font-medium text-zinc-800">
                    auditoría: lista
                  </span>
                  <span className="rounded-full border border-black/10 bg-white/70 px-3 py-1 text-[11px] font-medium text-zinc-800">
                    evidencias: 126
                  </span>
                  <span className="rounded-full border border-black/10 bg-white/70 px-3 py-1 text-[11px] font-medium text-zinc-800">
                    capacitación: en curso
                  </span>
                </div>

                <div className="mt-6 overflow-hidden rounded-2xl border border-black/10 bg-white/70">
                  <div className="border-b border-black/10 px-4 py-3">
                    <p className="text-[11px] font-medium tracking-[0.22em] text-zinc-800">
                      ACTIVITY FEED
                    </p>
                  </div>
                  <div className="space-y-2 px-4 py-4 text-[11px] text-zinc-800">
                    <div className="flex items-center justify-between gap-4">
                      <span className="truncate">[audit] evidencia generada · cierre-mes</span>
                      <span className="shrink-0 text-zinc-800">hoy</span>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="truncate">[kpi] cumplimiento recalculado: 0.92</span>
                      <span className="shrink-0 text-zinc-800">hoy</span>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="truncate">[training] matriz de competencias actualizada</span>
                      <span className="shrink-0 text-zinc-800">ayer</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6">
              <div
                data-reveal
                className="rounded-3xl border border-black/10 bg-gradient-to-br from-white/70 to-white/40 p-6 shadow-[0_24px_80px_-48px_rgba(0,0,0,0.20)] transition-transform duration-300 hover:-translate-y-0.5"
              >
                <div className="flex items-start gap-4">
                  <span className="rounded-2xl border border-black/10 bg-white/70 p-3 text-cyan-700">
                    <ServiceIcon name="automation" className="h-6 w-6" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-zinc-800">Sistema que opera</p>
                    <p className="mt-2 text-sm leading-7 text-zinc-950">
                      Roles, indicadores y ciclos de revisión claros.
                    </p>
                  </div>
                </div>
              </div>
              <div
                data-reveal
                className="rounded-3xl border border-black/10 bg-gradient-to-br from-white/70 to-white/40 p-6 shadow-[0_24px_80px_-48px_rgba(0,0,0,0.20)] transition-transform duration-300 hover:-translate-y-0.5"
              >
                <div className="flex items-start gap-4">
                  <span className="rounded-2xl border border-black/10 bg-white/70 p-3 text-indigo-700">
                    <ServiceIcon name="audit" className="h-6 w-6" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-zinc-800">Auditoría útil</p>
                    <p className="mt-2 text-sm leading-7 text-zinc-950">
                      Evidencia organizada y hallazgos accionables.
                    </p>
                  </div>
                </div>
              </div>
              <div
                data-reveal
                className="rounded-3xl border border-black/10 bg-gradient-to-br from-white/70 to-white/40 p-6 shadow-[0_24px_80px_-48px_rgba(0,0,0,0.20)] transition-transform duration-300 hover:-translate-y-0.5"
              >
                <div className="flex items-start gap-4">
                  <span className="rounded-2xl border border-black/10 bg-white/70 p-3 text-fuchsia-700">
                    <ServiceIcon name="psy" className="h-6 w-6" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-zinc-800">Talento con criterio</p>
                    <p className="mt-2 text-sm leading-7 text-zinc-950">
                      Psicometría y competencias para decidir con objetividad.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="proceso"
          ref={processRef}
          className="relative mx-auto w-full max-w-6xl px-6 py-20 md:min-h-screen md:py-28"
        >
          <div data-reveal className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.26em] text-zinc-800">PROCESO</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-zinc-800 md:text-4xl">
              De diagnóstico a resultados, sin humo
            </h2>
            <p className="mt-4 text-lg leading-8 text-zinc-950">
              Un flujo claro, con entregables y evidencia. Avanza por etapas, sin perder trazabilidad.
            </p>
          </div>

          <div className="relative mt-12 grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
            <div className="relative md:col-span-5">
              <div
                data-process-rail
                className="pointer-events-none absolute left-4 top-4 hidden h-[calc(100%-32px)] w-px bg-black/10 md:block"
              />
              <div
                data-process-progress
                className="pointer-events-none absolute left-4 top-4 hidden h-[calc(100%-32px)] w-px bg-gradient-to-b from-cyan-400/70 via-emerald-400/50 to-transparent md:block"
              />
              <div
                data-process-dot
                className="pointer-events-none absolute left-[9px] top-4 hidden h-3 w-3 rounded-full bg-cyan-400 shadow-[0_0_0_6px_rgba(34,211,238,0.18)] md:block"
              />

              <div className="space-y-4">
                {[
                  {
                    n: "01",
                    t: "Diagnóstico",
                    d: "Contexto, brechas, riesgos y objetivos.",
                  },
                  {
                    n: "02",
                    t: "Diseño",
                    d: "Procesos, documentación, métricas y automatización.",
                  },
                  {
                    n: "03",
                    t: "Implementación",
                    d: "Acompañamiento, capacitación y auditoría.",
                  },
                  {
                    n: "04",
                    t: "Sostenimiento",
                    d: "Revisión, mejora continua y competencias.",
                  },
                ].map((s) => (
                  <div
                    key={s.n}
                    data-reveal
                    data-process-step
                    className="rounded-3xl border border-black/10 bg-white/70 p-6"
                  >
                    <div className="flex items-start justify-between gap-6">
                      <div>
                        <p className="text-xs font-medium text-zinc-800">{s.n}</p>
                        <p className="mt-3 text-base font-semibold text-zinc-800">{s.t}</p>
                        <p className="mt-2 text-sm leading-7 text-zinc-950">{s.d}</p>
                      </div>
                      <span className="mt-1 rounded-2xl border border-black/10 bg-white/70 p-3 text-zinc-800">
                        <ServiceIcon
                          name={
                            s.n === "01"
                              ? "sgc"
                              : s.n === "02"
                                ? "automation"
                                : s.n === "03"
                                  ? "audit"
                                  : "training"
                          }
                          className="h-6 w-6"
                        />
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="md:col-span-7">
              <div className="rounded-3xl border border-black/10 bg-gradient-to-br from-white/70 to-white/40 p-6 shadow-[0_24px_80px_-48px_rgba(0,0,0,0.18)]">
                <div data-process-detail>
                  <p data-process-detail-title className="text-lg font-semibold text-zinc-800">
                    Diagnóstico
                  </p>
                  <p data-process-detail-body className="mt-3 text-sm leading-7 text-zinc-950">
                    Levantamiento rápido: contexto, brechas, riesgos, indicadores y evidencia disponible. Definimos
                    alcance realista y un plan de trabajo.
                  </p>
                  <p
                    data-process-detail-meta
                    className="mt-5 text-xs font-medium tracking-[0.14em] text-zinc-800"
                  >
                    Salida: mapa + backlog priorizado
                  </p>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  {[
                    "Evidencia",
                    "KPIs",
                    "Competencias",
                    "Auditoría",
                  ].map((label) => (
                    <span
                      key={label}
                      className="rounded-full border border-black/10 bg-white/70 px-3 py-2 text-[11px] font-medium tracking-[0.12em] text-zinc-800"
                    >
                      {label}
                    </span>
                  ))}
                </div>

                <div className="mt-6 overflow-hidden rounded-2xl border border-black/10 bg-white/70">
                  <div className="border-b border-black/10 px-4 py-3">
                    <p className="text-[11px] font-medium tracking-[0.22em] text-zinc-800">
                      ENTREGABLES
                    </p>
                  </div>
                  <div className="px-4 py-4 text-sm leading-7 text-zinc-950">
                    <p>
                      Checklist de evidencia, plan de auditoría, matriz de competencias y tablero de seguimiento.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="contacto"
          ref={contactRef}
          className="relative mx-auto w-full max-w-6xl px-6 pb-28 pt-20 md:min-h-screen md:pb-32 md:pt-28"
        >
          <div className="rounded-3xl border border-black/10 bg-white/70 p-8 md:p-12">
            <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
              <div data-reveal className="max-w-2xl">
                <p className="text-xs font-medium tracking-[0.26em] text-zinc-800">CONTACTO</p>
                <h2 className="mt-4 text-3xl font-semibold tracking-tight text-zinc-800 md:text-4xl">
                  Hablemos de tu organización
                </h2>
                <p className="mt-4 text-lg leading-8 text-zinc-950">
                  Cuéntame qué necesitas y te propongo una ruta clara: alcance, tiempos y siguiente paso.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  data-reveal
                  className="inline-flex h-12 items-center justify-center rounded-full bg-zinc-900 px-6 text-sm font-semibold text-zinc-50 transition-colors hover:bg-zinc-800"
                  href="mailto:contacto@pilsist.com"
                >
                  Escribir correo
                </a>
                <a
                  data-reveal
                  className="inline-flex h-12 items-center justify-center rounded-full border border-black/10 bg-white/60 px-6 text-sm font-semibold text-zinc-900 backdrop-blur transition-colors hover:bg-white"
                  href="https://wa.me/52?text=Hola%20PILSIST"
                  target="_blank"
                  rel="noreferrer"
                >
                  WhatsApp
                </a>
              </div>
            </div>

            <div
              data-reveal
              className="mt-10 grid grid-cols-1 items-center gap-3 border-t border-black/10 pt-6 md:grid-cols-3"
            >
              <p className="text-xs text-zinc-800">© {new Date().getFullYear()} PILSIST</p>
              <p className="text-center text-xs text-zinc-800">
                Powered by{" "}
                <a
                  className="font-medium text-zinc-900 underline decoration-black/20 underline-offset-4 transition-colors hover:text-zinc-950"
                  href="https://unknownshoppers.com"
                  target="_blank"
                  rel="noreferrer"
                >
                  The Unknown Shopper
                </a>
              </p>
              <p className="text-xs text-zinc-800 md:text-right">
                Sistemas de gestión · Auditoría · Competencias
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
