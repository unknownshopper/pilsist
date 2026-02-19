"use client";

import { useCallback } from "react";

export default function CartaPage() {
  const onPrint = useCallback(() => {
    window.print();
  }, []);

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900">
      <div className="mx-auto w-full max-w-4xl px-6 py-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between print:hidden">
          <div>
            <p className="text-xs font-medium tracking-[0.26em] text-zinc-800">PILSIST</p>
            <h1 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-800">
              Carta de servicios
            </h1>
            <p className="mt-1 text-sm text-zinc-950">
              Versión para imprimir / guardar como PDF.
            </p>
          </div>

          <div className="flex gap-3">
            <a
              href="/"
              className="inline-flex h-10 items-center justify-center rounded-full border border-black/10 bg-white/70 px-4 text-sm font-semibold text-zinc-900 backdrop-blur transition-colors hover:bg-white"
            >
              Volver al sitio
            </a>
            <button
              type="button"
              onClick={onPrint}
              className="inline-flex h-10 items-center justify-center rounded-full bg-zinc-900 px-4 text-sm font-semibold text-zinc-50 transition-colors hover:bg-zinc-800"
            >
              Descargar PDF
            </button>
          </div>
        </div>

        <div className="mt-8 overflow-hidden rounded-3xl border border-black/10 bg-white/70 p-8 shadow-[0_24px_80px_-48px_rgba(0,0,0,0.18)] print:mt-0 print:rounded-none print:border-0 print:bg-white print:p-0 print:shadow-none">
          <div className="flex items-start justify-between gap-6">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight text-zinc-800">PILSIST</h2>
              <p className="mt-2 text-sm text-zinc-950">
                Sistemas de gestión · Certificación · Capacitación · Talento · Software
              </p>
            </div>
            <p className="text-xs font-medium tracking-[0.26em] text-zinc-800">
              CARTA DE SERVICIOS
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6">
            <div className="rounded-2xl border border-black/10 bg-white/70 p-6">
              <p className="text-xs font-medium tracking-[0.26em] text-zinc-800">01</p>
              <h3 className="mt-3 text-lg font-semibold text-zinc-800">
                Desarrollo de Sistema de Gestión
              </h3>
              <p className="mt-2 text-sm leading-7 text-zinc-950">
                Diseño e implementación del sistema: procesos, documentación, indicadores, riesgos y control de
                cambios.
              </p>
            </div>

            <div className="rounded-2xl border border-black/10 bg-white/70 p-6">
              <p className="text-xs font-medium tracking-[0.26em] text-zinc-800">02</p>
              <h3 className="mt-3 text-lg font-semibold text-zinc-800">
                Desarrollo y automatización de sistemas de gestión
              </h3>
              <p className="mt-2 text-sm leading-7 text-zinc-950">
                Workflows, tableros, control de evidencias y reportes para operar el SGC sin fricción.
              </p>
            </div>

            <div className="rounded-2xl border border-black/10 bg-white/70 p-6">
              <p className="text-xs font-medium tracking-[0.26em] text-zinc-800">03</p>
              <h3 className="mt-3 text-lg font-semibold text-zinc-800">
                Certificación (auditorías 1ra y 2da parte)
              </h3>
              <p className="mt-2 text-sm leading-7 text-zinc-950">
                Preparación, ejecución y seguimiento. Evidencia clara, hallazgos accionables y mejora continua.
              </p>
            </div>

            <div className="rounded-2xl border border-black/10 bg-white/70 p-6">
              <p className="text-xs font-medium tracking-[0.26em] text-zinc-800">04</p>
              <h3 className="mt-3 text-lg font-semibold text-zinc-800">Capacitación y competencias</h3>
              <p className="mt-2 text-sm leading-7 text-zinc-950">
                Programas para cerrar brechas, desarrollar habilidades y estandarizar ejecución en equipos.
              </p>
            </div>

            <div className="rounded-2xl border border-black/10 bg-white/70 p-6">
              <p className="text-xs font-medium tracking-[0.26em] text-zinc-800">05</p>
              <h3 className="mt-3 text-lg font-semibold text-zinc-800">
                Psicometría y búsqueda de vacantes
              </h3>
              <p className="mt-2 text-sm leading-7 text-zinc-950">
                Evaluaciones psicométricas, perfiles por puesto y apoyo en atracción de talento con criterios
                objetivos.
              </p>
            </div>

            <div className="rounded-2xl border border-black/10 bg-white/70 p-6">
              <p className="text-xs font-medium tracking-[0.26em] text-zinc-800">06</p>
              <h3 className="mt-3 text-lg font-semibold text-zinc-800">
                Desarrollo de software (operación y administración)
              </h3>
              <p className="mt-2 text-sm leading-7 text-zinc-950">
                Automatizamos procesos y construimos herramientas internas: flujos, tableros, reportes y
                trazabilidad.
              </p>
            </div>
          </div>

          <div className="mt-10 border-t border-black/10 pt-6">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <p className="text-xs text-zinc-800">© {new Date().getFullYear()} PILSIST</p>
              <p className="text-xs text-zinc-800">Carta de servicios</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
