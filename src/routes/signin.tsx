import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Leaf, Mail, Lock, ArrowRight, Sparkles, Loader2, Zap } from "lucide-react";
import { useRole } from "@/components/role-provider";
import { ROLE_META, ALL_ROLES, type Role } from "@/lib/roles";
import hero from "@/assets/hero-rwanda.jpg";

export const Route = createFileRoute("/signin")({
  head: () => ({ meta: [{ title: "Sign in · IHINGA AI" }] }),
  component: SignInPage,
});

const DEMO_PASSWORD = "pass123";

function SignInPage() {
  const { setAccount } = useRole();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [selectedRole, setSelectedRole] = useState<Role>("farmer");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);


  const submit = (demo: boolean) => {
    setError(null);
    if (!demo) {
      if (!email.trim()) return setError("Enter your email or phone");
      if (password !== DEMO_PASSWORD) return setError("Invalid demo password");
    }
    setLoading(true);
    setTimeout(() => {
      setAccount(email.trim() || `demo.${selectedRole}@ihinga.rw`, selectedRole);
      navigate({ to: "/", search: { role: selectedRole } as any });
    }, 700);
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-sidebar text-sidebar-foreground">
      <img src={hero} alt="" className="absolute inset-0 w-full h-full object-cover opacity-35" />
      <div className="absolute inset-0 bg-gradient-to-br from-sidebar via-sidebar/85 to-transparent" />
      <div className="absolute -top-32 -left-32 w-[520px] h-[520px] rounded-full bg-amber-glow/20 blur-3xl animate-float" />
      <div className="absolute bottom-0 right-0 w-[420px] h-[420px] rounded-full bg-forest/30 blur-3xl animate-glow-pulse" />
      <div className="absolute inset-0 bg-gradient-glow pointer-events-none" />

      <div className="relative z-10 grid lg:grid-cols-2 min-h-screen">
        {/* Left cinematic panel */}
        <div className="hidden lg:flex flex-col justify-between p-12 xl:p-16">
          <Link to="/login" className="flex items-center gap-3 group">
            <div className="grid place-items-center w-12 h-12 rounded-2xl bg-gradient-sunrise shadow-glow">
              <Leaf className="w-6 h-6 text-sidebar" strokeWidth={2.5} />
            </div>
            <div>
              <div className="font-display text-2xl tracking-tight">IHINGA AI</div>
              <div className="text-[11px] text-sidebar-foreground/60 uppercase tracking-widest">
                Agricultural Intelligence
              </div>
            </div>
          </Link>

          <div className="space-y-6 max-w-lg">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-dark text-[11px] uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5 text-amber-glow" /> Secure operator login
            </div>
            <h1 className="font-display text-5xl xl:text-6xl leading-[1.05] text-balance">
              Welcome back<br />
              <span className="text-amber-glow">to the network.</span>
            </h1>
            <p className="text-lg text-sidebar-foreground/80 max-w-md">
              Stations, satellites and 412,000 fields are waiting for your next decision.
            </p>
          </div>

          <div className="text-xs text-sidebar-foreground/50">
            Demo password: <span className="text-amber-glow/90 font-mono">pass123</span>
          </div>
        </div>

        {/* Right form */}
        <div className="flex items-center justify-center p-6 lg:p-12">
          <div className="w-full max-w-md glass-dark rounded-3xl p-8 lg:p-10 shadow-luxe border border-white/10">
            <div className="lg:hidden flex items-center gap-3 mb-6">
              <div className="grid place-items-center w-11 h-11 rounded-xl bg-gradient-sunrise">
                <Leaf className="w-5 h-5 text-sidebar" />
              </div>
              <div className="font-display text-xl">IHINGA AI</div>
            </div>

            <h2 className="font-display text-3xl">Sign in</h2>
            <p className="mt-1.5 text-sm text-sidebar-foreground/70">
              Use your demo credentials to enter the platform.
            </p>

            <form
              onSubmit={(e) => { e.preventDefault(); submit(false); }}
              className="mt-6 space-y-4"
            >
              <Field icon={Mail} label="Email or phone">
                <input
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="jean@ihinga.rw"
                  className="w-full bg-transparent outline-none text-sm placeholder:text-sidebar-foreground/40"
                />
              </Field>

              <Field icon={Lock} label="Password">
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="pass123"
                  className="w-full bg-transparent outline-none text-sm placeholder:text-sidebar-foreground/40"
                />
              </Field>

              <div>
                <label className="text-[11px] uppercase tracking-widest text-sidebar-foreground/60">
                  Sign in as
                </label>
                <select
                  value={selectedRole}
                  onChange={(e) => setSelectedRole(e.target.value as Role)}
                  className="mt-1.5 w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm outline-none focus:border-amber-glow/50 transition"
                >
                  {ALL_ROLES.map((r) => (
                    <option key={r} value={r} className="bg-sidebar">
                      {ROLE_META[r].label}
                    </option>
                  ))}
                </select>
              </div>

              {error && (
                <div className="text-xs text-clay bg-clay/10 border border-clay/30 rounded-lg px-3 py-2 animate-fade-in">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-sunrise text-sidebar font-semibold shadow-glow hover:shadow-luxe transition-all disabled:opacity-60"
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <ArrowRight className="w-4 h-4" />}
                Sign in
              </button>

              <button
                type="button"
                onClick={() => submit(true)}
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl border border-white/15 hover:bg-white/10 text-sm font-medium transition"
              >
                <Zap className="w-4 h-4 text-amber-glow" /> Continue with Demo Access
              </button>
            </form>

            <div className="mt-6 flex items-center justify-between text-xs text-sidebar-foreground/60">
              <Link to="/forgot" className="hover:text-amber-glow transition">Forgot password?</Link>
              <Link to="/signup" className="hover:text-amber-glow transition">Create account →</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({ icon: Icon, label, children }: { icon: any; label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="text-[11px] uppercase tracking-widest text-sidebar-foreground/60">{label}</label>
      <div className="mt-1.5 flex items-center gap-3 rounded-xl bg-white/5 border border-white/10 px-4 py-3 focus-within:border-amber-glow/50 transition">
        <Icon className="w-4 h-4 text-amber-glow/80 shrink-0" />
        {children}
      </div>
    </div>
  );
}