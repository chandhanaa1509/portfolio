import { ReactNode } from "react";
import { Accent, accentBg, accentBorder } from "../data/accents";

type CardProps = {
  accent?: Accent;
  className?: string;
  children: ReactNode;
  as?: "div" | "a";
  href?: string;
};

export default function Card({ accent = "lavender", className = "", children, as = "div", href }: CardProps) {
  const base = `grain-card hover-lift rounded-4xl border ${accentBorder[accent]} ${accentBg[accent]} shadow-card p-6 sm:p-7 ${className}`;

  if (as === "a" && href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={`block ${base}`}>
        {children}
      </a>
    );
  }

  return <div className={base}>{children}</div>;
}
