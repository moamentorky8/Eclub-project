import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/hooks/use-theme";

const nav = [
  { to: "/", label: "Home" }, { to: "/about", label: "About" }, { to: "/committees", label: "Committees" },
  { to: "/events", label: "Events" }, { to: "/workshops", label: "Workshops" }, { to: "/members", label: "Members" },
  { to: "/gallery", label: "Gallery" }, { to: "/contact", label: "Contact" },
] as const;

export function SiteLayout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const themeLabel = theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur">
        <div className="container-site flex h-16 items-center justify-between">
          <Link to="/" className="font-display text-xl font-bold">E<span className="text-primary">club</span></Link>
          <nav className="hidden items-center gap-1 lg:flex">
            {nav.map((n) => (
              <Link key={n.to} to={n.to} className="nav-link" activeProps={{ className: "nav-link-active" }} activeOptions={{ exact: n.to === "/" }}>{n.label}</Link>
            ))}
            <Link to="/register" className="btn-primary ml-2">Register</Link>
          </nav>
          <div className="flex shrink-0 items-center gap-2">
            <Button variant="ghost" size="icon" aria-label={themeLabel} title={themeLabel} onClick={toggleTheme}>
              {theme === "dark" ? <Sun /> : <Moon />}
            </Button>
            <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</Button>
          </div>
        </div>
        {open && (
          <nav className="container-site flex flex-col gap-1 pb-4 lg:hidden">
            {nav.map((n) => <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="nav-link" activeProps={{ className: "nav-link-active" }} activeOptions={{ exact: n.to === "/" }}>{n.label}</Link>)}
            <Link to="/register" onClick={() => setOpen(false)} className="btn-primary mt-2 text-center">Register</Link>
          </nav>
        )}
      </header>
      <main className="flex-1">{children}</main>
      <footer className="bg-ink text-ink-foreground">
        <div className="container-site grid gap-8 py-12 md:grid-cols-3">
          <div>
            <p className="font-display text-xl font-bold">E<span className="text-primary">club</span></p>
            <p className="mt-2 text-sm opacity-70">Tech & innovation club at Borg El Arab Technological University.</p>
          </div>
          <div className="grid grid-cols-2 gap-2 text-sm">
            {nav.map((n) => <Link key={n.to} to={n.to} className="opacity-70 hover:opacity-100">{n.label}</Link>)}
          </div>
          <div className="text-sm opacity-70">
            <p>Web Development I — Course Project</p>
            <p>Instructor: Dr. Ashraf Abdelaziz</p>
            <p className="mt-2">© 2026 E club</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
