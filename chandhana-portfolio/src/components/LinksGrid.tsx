import { Linkedin, Github, FileDown, ArrowUpRight } from "lucide-react";
import { profile } from "../data/portfolio";
import Card from "./Card";

const links = [
  {
    label: "LinkedIn",
    sub: "Let's connect professionally",
    href: profile.linkedin,
    icon: Linkedin,
    accent: "mint" as const,
  },
  {
    label: "GitHub",
    sub: "View all my projects",
    href: profile.github,
    icon: Github,
    accent: "blush" as const,
  },
  {
    label: "Resume",
    sub: "View / Download Resume",
    href: profile.resumeUrl,
    icon: FileDown,
    accent: "lavender" as const,
  },
];

export default function LinksGrid() {
  return (
    <section className="flex flex-col gap-6">
      {links.map(({ label, sub, href, icon: Icon, accent }) => (
        <Card
          key={label}
          accent={accent}
          as="a"
          href={href}
          className="group"
        >
          <div className="flex items-start justify-between mb-6">
            <div className="w-12 h-12 rounded-2xl bg-white/70 flex items-center justify-center">
              <Icon className="w-5 h-5 text-plum" />
            </div>

              <div className="flex items-center gap-1 text-plum-soft opacity-70 group-hover:opacity-100 transition-opacity">
                <span className="font-body text-sm underline underline-offset-2">
                  Open
                </span>
                <ArrowUpRight className="w-5 h-5" />
              </div>
          </div>

          <h3 className="font-display text-2xl font-semibold text-plum">
            {label}
          </h3>

          <p className="mt-2 text-plum-soft">
            {sub}
          </p>
        </Card>
      ))}
    </section>
  );
}