import type { ReactNode } from "react";

interface SectionCardProps {
  icon: ReactNode;
  title: string;
  children: ReactNode;
}

export default function SectionCard({ icon, title, children }: SectionCardProps) {
  return (
    <div className="glass-card p-4">
      <div className="flex items-center gap-2 mb-3">
        <span className="text-purple-400">{icon}</span>
        <h3 className="text-sm font-semibold text-purple-300">{title}</h3>
      </div>
      {children}
    </div>
  );
}
