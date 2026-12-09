"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

function SignupInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const code = searchParams.get("invite");
  const supabase = createClient();

  const [podName, setPodName] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [checkEmail, setCheckEmail] = useState(false);

  useEffect(() => {
    if (!code) return;
    supabase
      .rpc("neighborhood_by_invite_code", { _code: code.toUpperCase() })
      .then(({ data, error }) => {
        if (error) {
          console.error("neighborhood_by_invite_code RPC error:", error);
          return;
        }
        setPodName(data?.[0]?.name ?? null);
      });
  }, [code, supabase]);

  async function handleSignUp(e: React.FormEvent) {
    e.preventDefault();

    // Read the checkbox now, before any await (the event is gone afterwards).
    const form = e.currentTarget as HTMLFormElement;
    const wantsEmail =
      (form.elements.namedItem("email_notifications") as HTMLInputElement | null)
        ?.checked ?? true;

    setLoading(true);
    setError(null);

    // The invite code and email choice travel with the account itself. A
    // database trigger (finish_signup, see 02_signup_trigger.sql) joins the pod
    // and applies the notification choice the moment the account is created.
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          display_name: name,
          email_notifications: wantsEmail,
          ...(code ? { invite_code: code.trim().toUpperCase() } : {}),
        },
        emailRedirectTo: `${window.location.origin}/auth/callback?next=%2Fbrowse`,
      },
    });

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    if (data.session) {
      router.push("/browse");
      router.refresh();
    } else {
      setCheckEmail(true);
    }
  }

  if (checkEmail) {
    return (
      <main className="mx-auto flex min-h-screen max-w-sm flex-col justify-center px-6">
        <span className="commons-heading mb-1 self-center text-4xl">
          {podName ? `${podName} Commons` : "commons"}
        </span>
        <div className="commons-card-flat mt-4 p-6 text-center">
          <p className="commons-heading text-xl">Check your email</p>
          <p className="mt-2 text-sm">
            We sent a confirmation link to <strong>{email}</strong>. Click it,
            then come back and sign in
            {code ? (
              <>
                {" "}
                — you&apos;ll already be in{" "}
                {podName ? `${podName} Commons` : "your pod"}
              </>
            ) : null}
            .
          </p>
          <p className="mt-3 font-mono text-xs text-commons-ink/60">
            Using a work or school email? If clicking the link doesn&apos;t
            seem to do anything, your account may already be confirmed — just
            try{" "}
            <a href="/login" className="font-mono font-bold underline">
              signing in
            </a>
            .
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-sm flex-col justify-center px-6">
      <span className="commons-heading mb-1 self-center text-4xl">
        {podName ? `${podName} Commons` : "commons"}
      </span>
      <div className="commons-card-flat mt-4 p-6">
        <p className="mb-6 text-sm">
          Join Commons to share and borrow with your pod.
        </p>

        <form onSubmit={handleSignUp} className="flex flex-col gap-3">
          <input
            type="text"
            required
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="commons-input text-sm"
          />
          <input
            type="email"
            required
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="commons-input text-sm"
          />
          <input
            type="password"
            required
            minLength={6}
            placeholder="Password (6+ characters)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="commons-input text-sm"
          />

          {error && <p className="font-mono text-xs text-commons-brick">{error}</p>}

          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              name="email_notifications"
              defaultChecked
              className="h-4 w-4 border-2 border-commons-ink"
            />
            Email me when something needs my attention
          </label>

          <button
            type="submit"
            disabled={loading}
            className="commons-button text-sm disabled:opacity-50"
          >
            {loading ? "Creating account…" : "Create account"}
          </button>
        </form>

        <p className="mt-4 text-center text-sm">
          Already have an account?{" "}
          <a
            href={code ? `/login?invite=${encodeURIComponent(code)}` : "/login"}
            className="font-mono text-xs font-bold underline"
          >
            Sign in
          </a>
        </p>
      </div>
    </main>
  );
}

export default function SignupPage() {
  return (
    <Suspense fallback={null}>
      <SignupInner />
    </Suspense>
  );
}