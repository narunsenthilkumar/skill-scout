import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { BarChart3, CheckCircle2, Clock, Home, LayoutDashboard, LogOut, Plus, Search, Settings, Users, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Logo } from "@/components/Logo";
import { ThemeToggle } from "@/components/ThemeToggle";
import { supabase } from "@/integrations/supabase/client";

type ProfileRow = { id: string; name: string; email: string | null; created_at: string; company?: string };

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard — SkillVerge" },
      { name: "description", content: "Your SkillVerge candidate dashboard." },
    ],
  }),
  component: Dashboard,
});

type Candidate = {
  id: string;
  name: string;
  assessment: string;
  score: number;
  status: "Passed" | "Failed" | "In progress";
  date: string;
};

const candidates: Candidate[] = [
  { id: "1", name: "Aarav Mehta", assessment: "Delivery Driver Sim", score: 92, status: "Passed", date: "2025-04-18" },
  { id: "2", name: "Sofia Romero", assessment: "Plumbing Diagnostics", score: 78, status: "Passed", date: "2025-04-18" },
  { id: "3", name: "Liam O'Connor", assessment: "Customer Service", score: 54, status: "Failed", date: "2025-04-17" },
  { id: "4", name: "Yuki Tanaka", assessment: "Electrical Safety", score: 88, status: "Passed", date: "2025-04-17" },
  { id: "5", name: "Noor Hassan", assessment: "Delivery Driver Sim", score: 41, status: "Failed", date: "2025-04-16" },
  { id: "6", name: "Marcus Bell", assessment: "Carpentry Basics", score: 71, status: "Passed", date: "2025-04-16" },
  { id: "7", name: "Priya Shah", assessment: "Customer Service", score: 0, status: "In progress", date: "2025-04-19" },
  { id: "8", name: "Diego Alvarez", assessment: "Plumbing Diagnostics", score: 84, status: "Passed", date: "2025-04-15" },
];

function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState<{ name: string; company: string }>({ name: "Recruiter", company: "SkillVerge" });
  const [query, setQuery] = useState("");
  const [signups, setSignups] = useState<ProfileRow[]>([]);
  const [loadingSignups, setLoadingSignups] = useState(true);

  // Auth gate + load profile
  useEffect(() => {
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session) {
        navigate({ to: "/auth" });
      }
    });

    supabase.auth.getSession().then(async ({ data }) => {
      if (!data.session) {
        navigate({ to: "/auth" });
        return;
      }
      const { data: profile } = await supabase
        .from("profiles")
        .select("name, company")
        .eq("id", data.session.user.id)
        .maybeSingle();
      if (profile) {
        setUser((u) => ({
          name: profile.name || u.name,
          company: profile.company || u.company,
        }));
      }
    });

    return () => { sub.subscription.unsubscribe(); };
  }, [navigate]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const { data, error } = await supabase
        .from("profiles")
        .select("id, name, email, created_at")
        .order("created_at", { ascending: false })
        .limit(50);
      if (cancelled) return;
      if (!error && data) setSignups(data as ProfileRow[]);
      setLoadingSignups(false);
    })();
    return () => { cancelled = true; };
  }, []);

  const filtered = candidates.filter(
    (c) => c.name.toLowerCase().includes(query.toLowerCase()) || c.assessment.toLowerCase().includes(query.toLowerCase())
  );

  const completed = candidates.filter((c) => c.status !== "In progress");
  const avg = Math.round(completed.reduce((a, c) => a + c.score, 0) / completed.length);
  const passRate = Math.round((completed.filter((c) => c.status === "Passed").length / completed.length) * 100);

  const stats = [
    { label: "Total assessments", value: candidates.length.toString(), icon: BarChart3, change: "+12%" },
    { label: "Average score", value: `${avg}`, icon: CheckCircle2, change: "+4.2" },
    { label: "Pass rate", value: `${passRate}%`, icon: Users, change: "+6%" },
    { label: "Avg. time", value: "8m 24s", icon: Clock, change: "-1m" },
  ];

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate({ to: "/" });
  };

  const navItems = [
    { icon: LayoutDashboard, label: "Overview", active: true },
    { icon: Users, label: "Candidates" },
    { icon: BarChart3, label: "Assessments" },
    { icon: Settings, label: "Settings" },
  ];

  return (
    <div className="flex min-h-screen bg-muted/30">
      {/* Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-sidebar-border bg-sidebar md:flex">
        <div className="flex h-16 items-center border-b border-sidebar-border px-6">
          <Logo />
        </div>
        <nav className="flex-1 space-y-1 p-4">
          {navItems.map((item) => (
            <button
              key={item.label}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-smooth ${
                item.active
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground"
              }`}
            >
              <item.icon className="h-4 w-4" /> {item.label}
            </button>
          ))}
        </nav>
        <div className="space-y-2 border-t border-sidebar-border p-4">
          <Link to="/" className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-sidebar-foreground/70 transition-smooth hover:bg-sidebar-accent/60 hover:text-sidebar-foreground">
            <Home className="h-4 w-4" /> Back to site
          </Link>
          <Button
            onClick={handleLogout}
            variant="destructive"
            className="w-full justify-start gap-2"
          >
            <LogOut className="h-4 w-4" /> Log out
          </Button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1">
        <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-border bg-background/70 px-6 backdrop-blur-xl">
          <div>
            <p className="text-xs text-muted-foreground">{user.company}</p>
            <h1 className="font-display text-lg font-semibold">Welcome back, {user.name.split(" ")[0]}</h1>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button size="sm" className="bg-gradient-primary text-primary-foreground shadow-elegant hover:opacity-90">
              <Plus className="mr-1.5 h-4 w-4" /> Invite candidate
            </Button>
          </div>
        </header>

        <div className="space-y-8 p-6 lg:p-8">
          {/* Stats */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s) => (
              <Card key={s.label} className="bg-gradient-card p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{s.label}</p>
                    <p className="mt-2 font-display text-3xl font-bold">{s.value}</p>
                  </div>
                  <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                    <s.icon className="h-4 w-4" />
                  </div>
                </div>
                <p className="mt-3 text-xs text-success">{s.change} vs last week</p>
              </Card>
            ))}
          </div>

          {/* Recent signups (live from Lovable Cloud) */}
          <Card className="overflow-hidden">
            <div className="flex items-center justify-between border-b border-border p-5">
              <div>
                <h2 className="font-display text-lg font-semibold">Recent signups</h2>
                <p className="text-sm text-muted-foreground">Live from your Lovable Cloud database</p>
              </div>
              <span className="rounded-full bg-accent px-2.5 py-1 text-xs font-medium text-accent-foreground">
                {signups.length} total
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-muted/50 text-xs uppercase tracking-wide text-muted-foreground">
                  <tr>
                    <th className="px-5 py-3 text-left font-medium">Name</th>
                    <th className="px-5 py-3 text-left font-medium">Email</th>
                    <th className="px-5 py-3 text-left font-medium">Joined</th>
                  </tr>
                </thead>
                <tbody>
                  {loadingSignups ? (
                    <tr><td colSpan={3} className="px-5 py-8 text-center text-muted-foreground">Loading…</td></tr>
                  ) : signups.length === 0 ? (
                    <tr><td colSpan={3} className="px-5 py-8 text-center text-muted-foreground">No signups yet. Try the form on /auth.</td></tr>
                  ) : signups.map((u) => (
                    <tr key={u.id} className="border-t border-border transition-smooth hover:bg-muted/40">
                      <td className="px-5 py-3 font-medium">{u.name}</td>
                      <td className="px-5 py-3 text-muted-foreground">{u.email}</td>
                      <td className="px-5 py-3 text-muted-foreground">{new Date(u.created_at).toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          {/* Candidates table */}
          <Card className="overflow-hidden">
            <div className="flex flex-col gap-3 border-b border-border p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="font-display text-lg font-semibold">Candidates</h2>
                <p className="text-sm text-muted-foreground">Latest assessment results</p>
              </div>
              <div className="relative w-full sm:w-72">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search candidates..."
                  className="pl-9"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-muted/50 text-xs uppercase tracking-wide text-muted-foreground">
                  <tr>
                    <th className="px-5 py-3 text-left font-medium">Candidate</th>
                    <th className="px-5 py-3 text-left font-medium">Assessment</th>
                    <th className="px-5 py-3 text-left font-medium">Score</th>
                    <th className="px-5 py-3 text-left font-medium">Status</th>
                    <th className="px-5 py-3 text-left font-medium">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((c) => (
                    <tr key={c.id} className="border-t border-border transition-smooth hover:bg-muted/40">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-primary text-xs font-semibold text-primary-foreground">
                            {c.name.split(" ").map((n) => n[0]).join("")}
                          </div>
                          <span className="font-medium">{c.name}</span>
                        </div>
                      </td>
                      <td className="px-5 py-4 text-muted-foreground">{c.assessment}</td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <div className="h-1.5 w-24 overflow-hidden rounded-full bg-muted">
                            <div
                              className="h-full bg-gradient-primary"
                              style={{ width: `${c.score}%` }}
                            />
                          </div>
                          <span className="font-medium tabular-nums">{c.score}</span>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <StatusBadge status={c.status} />
                      </td>
                      <td className="px-5 py-4 text-muted-foreground">{c.date}</td>
                    </tr>
                  ))}
                  {filtered.length === 0 && (
                    <tr>
                      <td colSpan={5} className="px-5 py-12 text-center text-muted-foreground">No candidates match your search.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
}

function StatusBadge({ status }: { status: Candidate["status"] }) {
  if (status === "Passed") {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-success/10 px-2.5 py-1 text-xs font-medium text-success">
        <CheckCircle2 className="h-3 w-3" /> Passed
      </span>
    );
  }
  if (status === "Failed") {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-destructive/10 px-2.5 py-1 text-xs font-medium text-destructive">
        <XCircle className="h-3 w-3" /> Failed
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-warning/15 px-2.5 py-1 text-xs font-medium text-warning-foreground">
      <Clock className="h-3 w-3" /> In progress
    </span>
  );
}
