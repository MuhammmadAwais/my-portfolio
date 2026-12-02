import { Code2, Layers, Palette, ShieldCheck, Sparkles } from "lucide-react";
import { FadeIn } from "@/components/ui/fade-in";
import { ThemeToggle } from "@/components/ui/theme-toggle";

const STACK = [
  { name: "Next.js 16 (App Router)", icon: Layers },
  { name: "TypeScript (Strict)", icon: Code2 },
  { name: "Tailwind CSS v4", icon: Palette },
  { name: "Motion & Lucide Icons", icon: Sparkles },
  { name: "Proprietary License", icon: ShieldCheck },
] as const;

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <header className="border-border bg-surface/80 border-b backdrop-blur-sm">
        <div className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between px-6">
          <span className="font-mono text-sm font-medium tracking-tight">
            muhammad-awais-latif
          </span>
          <ThemeToggle />
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center px-6 py-20">
        <FadeIn className="max-w-2xl space-y-6">
          <div className="border-border bg-surface text-muted-foreground inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Portfolio Foundation Ready
          </div>

          <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            Muhammad Awais Latif
          </h1>

          <p className="text-muted-foreground text-base leading-relaxed sm:text-lg">
            Flagship portfolio workspace initialized with Next.js App Router,
            strict TypeScript, Tailwind CSS v4, dark/light theme support, and
            Motion animations.
          </p>

          <ul className="grid gap-3 pt-2 sm:grid-cols-2">
            {STACK.map(({ name, icon: Icon }) => (
              <li
                key={name}
                className="border-border bg-surface flex items-center gap-3 rounded-xl border px-4 py-3 text-sm font-medium"
              >
                <Icon
                  className="text-muted-foreground h-4 w-4 shrink-0"
                  aria-hidden="true"
                />
                <span>{name}</span>
              </li>
            ))}
          </ul>
        </FadeIn>
      </main>

      <footer className="border-border border-t py-6">
        <div className="text-muted-foreground mx-auto flex w-full max-w-5xl flex-col gap-2 px-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            Copyright &copy; 2026 Muhammad Awais Latif. All Rights Reserved.
          </p>
          <p className="font-mono">
            Proprietary &amp; Confidential Source Code
          </p>
        </div>
      </footer>
    </div>
  );
}
