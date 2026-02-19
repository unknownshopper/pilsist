"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { getSupabase } from "@/app/lib/supabaseClient";

const ADMIN_ALLOWLIST = new Set(["the@unknownshoppers.com"]);

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const emailLower = useMemo(() => email.trim().toLowerCase(), [email]);

  useEffect(() => {
    let mounted = true;

    getSupabase()
      .auth.getSession()
      .then((res: {
        data: { session: { user?: { email?: string | null } } | null };
        error: unknown | null;
      }) => {
      if (!mounted) return;
      if (res.error) return;
      const userEmail = res.data.session?.user?.email?.toLowerCase();
      if (userEmail) {
        router.replace(ADMIN_ALLOWLIST.has(userEmail) ? "/app/admin" : "/app/client");
      }
      });

    return () => {
      mounted = false;
    };
  }, [router]);

  const onLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const supabase = getSupabase();
    const { data, error: signInError } = await supabase.auth.signInWithPassword({
      email: emailLower,
      password,
    });

    setLoading(false);

    if (signInError) {
      setError(signInError.message);
      return;
    }

    const userEmail = data.user?.email?.toLowerCase();
    if (userEmail) {
      router.replace(ADMIN_ALLOWLIST.has(userEmail) ? "/app/admin" : "/app/client");
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900">
      <div className="mx-auto flex w-full max-w-md flex-col gap-8 px-6 py-14">
        <div>
          <p className="text-xs font-medium tracking-[0.26em] text-zinc-800">PILSIST</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-800">Acceso</h1>
          <p className="mt-3 text-sm leading-7 text-zinc-950">
            Ingresa con tu correo y contraseña.
          </p>
        </div>

        <form
          onSubmit={onLogin}
          className="rounded-3xl border border-black/10 bg-white/70 p-6 shadow-[0_24px_80px_-48px_rgba(0,0,0,0.18)]"
        >
          <label className="block">
            <span className="text-xs font-medium text-zinc-800">Correo</span>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              autoComplete="email"
              required
              className="mt-2 h-11 w-full rounded-2xl border border-black/10 bg-white/70 px-4 text-sm text-zinc-900 outline-none transition-colors focus:border-cyan-400/50"
            />
          </label>

          <label className="mt-4 block">
            <span className="text-xs font-medium text-zinc-800">Contraseña</span>
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              autoComplete="current-password"
              required
              className="mt-2 h-11 w-full rounded-2xl border border-black/10 bg-white/70 px-4 text-sm text-zinc-900 outline-none transition-colors focus:border-cyan-400/50"
            />
          </label>

          {error ? (
            <p className="mt-4 rounded-2xl border border-rose-300/40 bg-rose-50 px-4 py-3 text-sm text-rose-900">
              {error}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={loading}
            className="mt-6 inline-flex h-11 w-full items-center justify-center rounded-full bg-zinc-900 px-4 text-sm font-semibold text-zinc-50 transition-colors hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Entrando..." : "Entrar"}
          </button>

          <p className="mt-4 text-xs text-zinc-800">
            Si aún no tienes cuenta, te la creará el admin.
          </p>
        </form>

        <a
          href="/"
          className="text-center text-sm font-medium text-zinc-900 underline decoration-black/20 underline-offset-4"
        >
          Volver al sitio
        </a>
      </div>
    </div>
  );
}
