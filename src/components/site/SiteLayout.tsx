import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { ArrowUpRight, Code2, Mail, Menu, Moon, Sun, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/hooks/use-theme";

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/committees", label: "Committees" },
  { to: "/events", label: "Events" },
  { to: "/recommendations", label: "For You" },
  { to: "/workshops", label: "Workshops" },
  { to: "/members", label: "Members" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
] as const;

function Brand() {
  return (
    <span className="flex items-center gap-2.5">
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
        <Code2 size={20} strokeWidth={2.5} aria-hidden="true" />
      </span>
      <span className="font-display text-xl font-bold tracking-tight">
        E<span className="text-primary">club</span>
      </span>
    </span>
  );
}

export function SiteLayout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const themeLabel = theme === "dark" ? "Switch to light mode" : "Switch to dark mode";

  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <header className="sticky top-0 z-50 border-b border-border/80 bg-background/90 backdrop-blur-xl">
        <div className="container-site grid h-[4.5rem] grid-cols-[minmax(0,1fr)_auto] items-center gap-3 min-[1400px]:flex min-[1400px]:justify-between">
          <Link
            to="/"
            onClick={() => setOpen(false)}
            aria-label="E club home"
            className="w-fit min-w-0"
          >
            <Brand />
          </Link>
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-0.5 min-[1400px]:flex"
          >
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="nav-link"
                activeProps={{ className: "nav-link-active" }}
                activeOptions={{ exact: item.to === "/" }}
              >
                {item.label}
              </Link>
            ))}
            <Link to="/register" className="btn-primary ml-2">
              Join us <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </nav>
          <div className="flex shrink-0 items-center gap-1.5">
            <Button
              variant="ghost"
              size="icon"
              className="h-11 w-11 rounded-xl"
              aria-label={themeLabel}
              title={themeLabel}
              onClick={toggleTheme}
            >
              {theme === "dark" ? <Sun /> : <Moon />}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-11 w-11 rounded-xl min-[1400px]:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-navigation"
              onClick={() => setOpen((current) => !current)}
            >
              {open ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
        {open && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="container-site flex max-h-[calc(100dvh-4.5rem)] flex-col gap-1 overflow-y-auto border-t border-border py-3 min-[1400px]:hidden"
          >
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="nav-link"
                activeProps={{ className: "nav-link-active" }}
                activeOptions={{ exact: item.to === "/" }}
              >
                {item.label}
              </Link>
            ))}
            <Link to="/register" onClick={() => setOpen(false)} className="btn-primary mt-2">
              Join E club <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </nav>
        )}
      </header>

      <main id="main-content" className="min-w-0 flex-1">
        {children}
      </main>

      <footer className="bg-ink text-ink-foreground">
        <div className="container-site grid gap-10 py-12 md:grid-cols-[1.2fr_1fr_1.2fr] md:py-16">
          <div>
            <Link to="/" aria-label="E club home" className="inline-flex">
              <Brand />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-foreground/70">
              A student community for building useful technology, learning together, and turning
              ideas into real projects.
            </p>
            <p className="mt-5 font-display text-xs font-bold uppercase tracking-[0.18em] text-accent">
              Build · Learn · Innovate
            </p>
          </div>
          <div>
            <p className="font-display text-sm font-bold">Explore</p>
            <div className="mt-3 grid grid-cols-2 gap-x-4 text-sm">
              {nav.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="flex min-h-10 items-center text-ink-foreground/70 transition-colors hover:text-accent"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          <div className="text-sm text-ink-foreground/70">
            <p className="font-display text-sm font-bold text-ink-foreground">
              Borg El Arab Technological University
            </p>
            <p className="mt-3">Web Development I — Course Project</p>
            <p>Instructor: Dr. Ashraf Abdelaziz</p>
            <a
              href="mailto:amigomomen@gmail.com"
              className="mt-4 flex min-h-10 w-fit items-center gap-2 break-all transition-colors hover:text-accent"
            >
              <Mail size={16} className="shrink-0" aria-hidden="true" />
              amigomomen@gmail.com
            </a>
            <p className="mt-3">© 2026 E club</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
