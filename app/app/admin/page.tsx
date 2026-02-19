"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { getSupabase } from "@/app/lib/supabaseClient";

const ADMIN_ALLOWLIST = new Set(["the@unknownshoppers.com"]);

export default function AdminDashboardPage() {
  const router = useRouter();
  const [email, setEmail] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const userLabel = useMemo(() => email ?? "", [email]);

  useEffect(() => {
    let mounted = true;

    getSupabase()
      .auth.getSession()
      .then((res: {
        data: { session: { user?: { email?: string | null } } | null };
        error: unknown | null;
      }) => {
      if (!mounted) return;
      const userEmail = res.data.session?.user?.email?.toLowerCase();

      if (!userEmail) {
        router.replace("/app/login");
        return;
      }

      if (!ADMIN_ALLOWLIST.has(userEmail)) {
        router.replace("/app/client");
        return;
      }

        setEmail(userEmail);
        setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, [router]);

  const onLogout = async () => {
    await getSupabase().auth.signOut();
    router.replace("/app/login");
  };

  if (loading) {
    return <div className="min-h-screen bg-zinc-50" />;
  }

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900">
      <div className="mx-auto w-full max-w-5xl px-6 py-10">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-medium tracking-[0.26em] text-zinc-800">ADMIN</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-800">Dashboard</h1>
            <p className="mt-2 text-sm text-zinc-950">Sesión: {userLabel}</p>
          </div>
          <div className="flex gap-3">
            <a
              href="/"
              className="inline-flex h-10 items-center justify-center rounded-full border border-black/10 bg-white/70 px-4 text-sm font-semibold text-zinc-900 backdrop-blur transition-colors hover:bg-white"
            >
              Sitio
            </a>
            <button
              type="button"
              onClick={onLogout}
              className="inline-flex h-10 items-center justify-center rounded-full bg-zinc-900 px-4 text-sm font-semibold text-zinc-50 transition-colors hover:bg-zinc-800"
            >
              Salir
            </button>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-black/10 bg-white/70 p-6">
            <p className="text-sm font-semibold text-zinc-800">Clientes</p>
            <p className="mt-2 text-sm leading-7 text-zinc-950">
              Aquí verás todos los clientes, podrás crear usuarios y asignar permisos. (Siguiente paso: conectar DB
              y RLS.)
            </p>
          </div>
          <div className="rounded-3xl border border-black/10 bg-white/70 p-6">
            <p className="text-sm font-semibold text-zinc-800">Configuración</p>
            <p className="mt-2 text-sm leading-7 text-zinc-950">
              Gestiona roles, buckets y catálogos. (Siguiente paso.)
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
