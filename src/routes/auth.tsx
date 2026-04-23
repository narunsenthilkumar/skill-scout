import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Logo } from "@/components/Logo";
import { ThemeToggle } from "@/components/ThemeToggle";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { CheckCircle2, Loader2 } from "lucide-react";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Sign up — SkillVerge" },
      { name: "description", content: "Create your SkillVerge account." },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = (data.get("name") as string).trim();
    const email = (data.get("email") as string).trim().toLowerCase();

    if (!name || !email) return;

    setLoading(true);
    const { error } = await supabase.from("users").insert({ name, email });
    setLoading(false);

    if (error) {
      if (error.code === "23505") {
        toast.error("That email is already signed up.");
      } else {
        toast.error(error.message);
      }
      return;
    }

    if (typeof window !== "undefined") {
      localStorage.setItem("sv_user", JSON.stringify({ name, company: "SkillVerge" }));
    }
    setSuccess(true);
    toast.success("You're signed up!");
    setTimeout(() => navigate({ to: "/dashboard" }), 1200);
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-gradient-hero px-4 py-12">
      <div className="absolute right-4 top-4"><ThemeToggle /></div>
      <div className="absolute left-4 top-4"><Logo /></div>

      <Card className="w-full max-w-md bg-gradient-card p-8 shadow-elegant">
        {success ? (
          <div className="py-6 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-success/15 text-success">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <h1 className="font-display text-2xl font-bold">You're in!</h1>
            <p className="mt-2 text-sm text-muted-foreground">Taking you to the dashboard…</p>
          </div>
        ) : (
          <>
            <h1 className="font-display text-2xl font-bold">Create your account</h1>
            <p className="mt-1 text-sm text-muted-foreground">Just a name and email to get started.</p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full name</Label>
                <Input id="name" name="name" required placeholder="Jane Doe" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" name="email" type="email" required placeholder="you@company.com" />
              </div>

              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-primary text-primary-foreground shadow-elegant hover:opacity-90"
              >
                {loading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Signing up…</> : "Sign up"}
              </Button>
            </form>

            <p className="mt-6 text-center text-xs text-muted-foreground">
              <Link to="/" className="hover:text-foreground">← Back to home</Link>
            </p>
          </>
        )}
      </Card>
    </div>
  );
}
