import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { Leaf, Sprout, Users, Radio, GraduationCap, FlaskConical, ShieldCheck, ArrowRight, Sparkles, KeyRound, UserPlus } from "lucide-react";
import { useRole } from "@/components/role-provider";
import { ROLE_META, type Role } from "@/lib/roles";
import hero from "@/assets/hero-rwanda.jpg";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Sign in · IHINGA AI" }] }),
  component: LoginPage,
});

const roleIcons: Record<Role, typeof Sprout> = {
  farmer: Sprout,
  cooperative: Users,
  officer: Radio,
  agronomist: GraduationCap,
  researcher: FlaskConical,
  admin: ShieldCheck,
};

const order: Role[] = ["farmer", "cooperative", "officer", "agronomist", "researcher", "admin"];

function LoginPage() {
  const { setAccount } = useRole();
  const navigate = useNavigate();


  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-sidebar text-sidebar-foreground">
      <img src={hero} alt="" className="absolute inset-0 w-full h-full object-cover opacity-40" />
      <div className="absolute inset-0 bg-gradient-to-br from-sidebar via-sidebar/85 to-transparent" />
      <div className="absolute -top-32 -left-32 w-[520px] h-[520px] rounded-full bg-amber-glow/20 blur-3xl animate-float" />
      <div className="absolute bottom-0 right-0 w-[420px] h-[420px] rounded-full bg-forest/30 blur-3xl animate-glow-pulse" />

      <div className="relative z-10 grid lg:grid-cols-2 min-h-screen">
        {/* Left brand panel */}
        <div className="hidden lg:flex flex-col justify-between p-12 xl:p-16">
          <div className="flex items-center gap-3">
            <div className="grid place-items-center w-12 h-12 rounded-2xl bg-gradient-sunrise shadow-glow">
              <Leaf className="w-6 h-6 text-sidebar" strokeWidth={2.5} />
            </div>
            <div>
              <div className="font-display text-2xl tracking-tight">IHINGA AI</div>
              <div className="text-[11px] text-sidebar-foreground/60 uppercase tracking-widest">
                Rwanda Agricultural Intelligence
              </div>
            </div>
          </div>

          <div className="space-y-6 max-w-lg">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-dark text-[11px] uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5 text-amber-glow" />
              National Climate Operating System
            </div>
            <h1 className="font-display text-5xl xl:text-6xl leading-[1.05] text-balance">
              One platform.<br />
              <span className="text-amber-glow">Every hand</span> on the soil.
            </h1>
            <p className="text-lg text-sidebar-foreground/80 max-w-md text-balance">
              From a single farmer's field in Musanze to the climate command center in Kigali — choose your perspective.
            </p>
          </div>

          <div className="text-xs text-sidebar-foreground/50">
            © IHINGA AI · An agricultural intelligence demonstration
          </div>
        </div>

        {/* Right role-picker panel */}
        <div className="flex items-center justify-center p-6 lg:p-12">
          <div className="w-full max-w-xl">
            <div className="lg:hidden flex items-center gap-3 mb-8">
              <div className="grid place-items-center w-11 h-11 rounded-xl bg-gradient-sunrise">
                <Leaf className="w-5 h-5 text-sidebar" />
              </div>
              <div className="font-display text-xl">IHINGA AI</div>
            </div>

            <h2 className="font-display text-3xl lg:text-4xl">Sign in as</h2>
            <p className="mt-2 text-sm text-sidebar-foreground/70">
              This is a demonstration environment. Choose any role to enter that command surface.
            </p>

            <div className="mt-7 grid sm:grid-cols-2 gap-3">
              {order.map((r) => {
                const Icon = roleIcons[r];
                const meta = ROLE_META[r];
                return (
                  <button
                    key={r}
                    onClick={() => {
                      const demoEmail = `${ROLE_META[r].person.toLowerCase().replace(/\s+/g, ".")}@ihinga.rw`;
                      setAccount(demoEmail, r);
                      navigate({ to: "/", search: { role: r } as any });
                    }}
                    className="group relative text-left p-4 rounded-2xl glass-dark hover:bg-white/10 transition-all duration-300 border border-white/5 hover:border-amber-glow/40 hover:-translate-y-0.5"
                  >
                    <div className="flex items-start gap-3">
                      <div className="grid place-items-center w-10 h-10 rounded-xl bg-gradient-sunrise text-sidebar shrink-0">
                        <Icon className="w-5 h-5" strokeWidth={2.2} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium">{meta.label}</div>
                        <div className="text-[11px] text-sidebar-foreground/60 truncate">
                          {meta.tagline}
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-sidebar-foreground/40 group-hover:text-amber-glow group-hover:translate-x-1 transition-all" />
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-7 grid sm:grid-cols-2 gap-3">
              <Link
                to="/signin"
                className="group flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-amber-glow text-sidebar font-medium hover:shadow-glow transition-all"
              >
                <KeyRound className="w-4 h-4" /> Sign in with credentials
              </Link>
              <Link
                to="/signup"
                className="group flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-white/15 hover:bg-white/10 text-sm font-medium transition-all"
              >
                <UserPlus className="w-4 h-4" /> Create new account
              </Link>
            </div>

            <div className="mt-6 flex items-center gap-3 text-xs text-sidebar-foreground/50">
              <span className="h-px flex-1 bg-white/10" />
              Quick role access · demo mode
              <span className="h-px flex-1 bg-white/10" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}