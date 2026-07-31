import { ReactNode, AnchorHTMLAttributes } from "react";
import { Accent, accentBg, accentBorder } from "../data/accents";

type CardProps = {
  accent?: Accent;
  className?: string;
  children: ReactNode;
  as?: "div" | "a";
  href?: string;
} & AnchorHTMLAttributes<HTMLAnchorElement>;

export default function Card({
  accent = "lavender",
  className = "",
  children,
  as = "div",
  href,
  ...anchorProps
}: CardProps) {
  const base = `
    grain-card
    hover-lift
    rounded-4xl
    border
    ${accentBorder[accent]}
    ${accentBg[accent]}
    shadow-card
    p-6
    sm:p-7
    w-full
    ${className}
  `;

  if (as === "a" && href) {
    return (
      <a
        href={href}
        className={`block ${base}`}
        target={anchorProps.target ?? "_blank"}
        rel={anchorProps.rel ?? "noopener noreferrer"}
        {...anchorProps}
      >
        {children}
      </a>
    );
  }

  return <div className={base}>{children}</div>;
}