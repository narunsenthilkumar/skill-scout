import { Link } from "@tanstack/react-router";
import logo from "@/assets/skillverge-logo.jpg";

export function Logo({ className = "", variant = "full" }: { className?: string; variant?: "full" | "mark" }) {
  return (
    <Link to="/" className={`flex items-center gap-2 ${className}`} aria-label="SkillVerge home">
      <img
        src={logo}
        alt="SkillVerge"
        width={32}
        height={32}
        className="h-8 w-8 rounded-lg object-cover"
      />
      {variant === "full" && (
        <span className="font-display text-lg font-bold tracking-tight">SkillVerge</span>
      )}
    </Link>
  );
}
