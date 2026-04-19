import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BarChart3, Check, Gamepad2, ShieldCheck, Sparkles, Users, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import heroImg from "@/assets/hero-dashboard.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SkillVerge — Verify skills before you hire" },
      { name: "description", content: "Gamified, simulation-based skill assessments for gig platforms and HR teams. Hire with confidence." },
      { property: "og:title", content: "SkillVerge — Verify skills before you hire" },
      { property: "og:description", content: "Gamified, simulation-based skill assessments for gig platforms and HR teams." },
    ],
  }),
  component: Landing,
});

const features = [
  { icon: Gamepad2, title: "Gamified assessments", desc: "Interactive simulations that mirror real on-the-job tasks — not boring quizzes." },
  { icon: BarChart3, title: "Skill scoring dashboard", desc: "Accuracy, speed, and pass/fail signals at a glance for every candidate." },
  { icon: Users, title: "Candidate management", desc: "Invite by link, track progress, compare results — all in one place." },
  { icon: ShieldCheck, title: "Trusted verification", desc: "Anti-cheat measures and structured scoring you can defend in any review." },
  { icon: Zap, title: "Mobile-first", desc: "Workers test from their phone in minutes. No app install. No friction." },
  { icon: Sparkles, title: "Hire 3× faster", desc: "Replace gut-feel interviews with objective signal. Onboard the right people." },
];

const tiers = [
  { name: "Starter", price: "$0", desc: "Try SkillVerge with your first hires.", features: ["Up to 25 assessments / mo", "2 skill templates", "Email support"], cta: "Start free" },
  { name: "Growth", price: "$149", desc: "For scaling gig platforms.", features: ["Unlimited assessments", "All skill templates", "Custom branding", "Priority support"], cta: "Start trial", highlight: true },
  { name: "Enterprise", price: "Custom", desc: "Built for staffing at scale.", features: ["SSO & SCIM", "Custom simulations", "Dedicated CSM", "SLA"], cta: "Contact sales" },
];

function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-hero">
        <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-primary/20 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-2 lg:gap-8 lg:py-32">
          <div className="flex flex-col justify-center">
            <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-border/60 bg-card/60 px-4 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-success" /> New: Delivery driver simulations
            </div>
            <h1 className="font-display text-5xl font-bold leading-[1.05] tracking-tight md:text-6xl lg:text-7xl">
              Verify <span className="text-gradient">skills</span><br/> before you hire.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              SkillVerge replaces guesswork with gamified, simulation-based assessments — so gig platforms and HR teams onboard workers who actually deliver.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/auth">
                <Button size="lg" className="bg-gradient-primary text-primary-foreground shadow-elegant transition-smooth hover:shadow-glow">
                  Start free <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <a href="#how">
                <Button size="lg" variant="outline">See how it works</Button>
              </a>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-muted-foreground">
              <div className="flex items-center gap-2"><Check className="h-4 w-4 text-success" /> No credit card</div>
              <div className="flex items-center gap-2"><Check className="h-4 w-4 text-success" /> 5-min setup</div>
              <div className="flex items-center gap-2"><Check className="h-4 w-4 text-success" /> Cancel anytime</div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 -z-10 rounded-3xl bg-gradient-primary opacity-20 blur-3xl" />
            <img
              src={heroImg}
              alt="SkillVerge assessment dashboard preview"
              width={1280}
              height={1024}
              className="rounded-3xl border border-border/60 shadow-elegant"
            />
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-7xl px-6 py-24">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-4xl font-bold md:text-5xl">Everything you need to hire with confidence</h2>
          <p className="mt-4 text-muted-foreground">Stop relying on resumes. Measure what actually matters.</p>
        </div>
        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <Card key={f.title} className="group bg-gradient-card p-6 transition-smooth hover:-translate-y-1 hover:shadow-elegant">
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-primary text-primary-foreground shadow-glow transition-smooth group-hover:scale-110">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="font-display text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="border-y border-border/60 bg-muted/30 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-4xl font-bold md:text-5xl">How it works</h2>
            <p className="mt-4 text-muted-foreground">From invite to verified hire in under an hour.</p>
          </div>
          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {[
              { n: "01", t: "Invite candidates", d: "Send a single link. Works on any phone." },
              { n: "02", t: "They play the simulation", d: "Real-world tasks scored on accuracy and speed." },
              { n: "03", t: "You see verified results", d: "Pass/fail, rating, and time — no guesswork." },
            ].map((s) => (
              <div key={s.n} className="relative">
                <div className="font-display text-6xl font-bold text-gradient">{s.n}</div>
                <h3 className="mt-3 font-display text-xl font-semibold">{s.t}</h3>
                <p className="mt-2 text-muted-foreground">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="mx-auto max-w-7xl px-6 py-24">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-4xl font-bold md:text-5xl">Simple pricing</h2>
          <p className="mt-4 text-muted-foreground">Pick a tier. Scale when you need to.</p>
        </div>
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {tiers.map((t) => (
            <Card key={t.name} className={`relative p-8 transition-smooth ${t.highlight ? "border-primary/50 bg-gradient-card shadow-elegant ring-1 ring-primary/20" : ""}`}>
              {t.highlight && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-primary px-3 py-1 text-xs font-semibold text-primary-foreground shadow-glow">
                  Most popular
                </span>
              )}
              <h3 className="font-display text-xl font-semibold">{t.name}</h3>
              <div className="mt-3 flex items-baseline gap-1">
                <span className="font-display text-4xl font-bold">{t.price}</span>
                {t.price.startsWith("$") && t.price !== "$0" && <span className="text-muted-foreground">/mo</span>}
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{t.desc}</p>
              <ul className="mt-6 space-y-3">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" /> {f}
                  </li>
                ))}
              </ul>
              <Link to="/auth" className="mt-8 block">
                <Button className={`w-full ${t.highlight ? "bg-gradient-primary text-primary-foreground hover:opacity-90" : ""}`} variant={t.highlight ? "default" : "outline"}>
                  {t.cta}
                </Button>
              </Link>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-24">
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl bg-gradient-primary p-12 text-center shadow-elegant md:p-16">
          <div className="absolute inset-0 opacity-30 [background:radial-gradient(circle_at_30%_20%,white,transparent_40%)]" />
          <div className="relative">
            <h2 className="font-display text-4xl font-bold text-primary-foreground md:text-5xl">Ready to hire smarter?</h2>
            <p className="mx-auto mt-4 max-w-xl text-primary-foreground/80">Join teams using SkillVerge to verify skills and cut churn in half.</p>
            <Link to="/auth" className="mt-8 inline-block">
              <Button size="lg" variant="secondary" className="shadow-lg">
                Get started free <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
