import { BrainCircuit, Code2, Cpu, Handshake, Palette, type LucideIcon } from "lucide-react";

const icons: Record<string, LucideIcon> = {
  "Web & Software": Code2,
  "AI & Data": BrainCircuit,
  "Hardware / IoT": Cpu,
  "Media & Events": Palette,
  "Public Relations": Handshake,
};

export function CommitteeIcon({ name, size = 22 }: { name: string; size?: number }) {
  const Icon = icons[name] ?? Code2;
  return <Icon size={size} aria-hidden="true" />;
}
