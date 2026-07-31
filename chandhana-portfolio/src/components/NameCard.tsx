import { profile } from "../data/portfolio";
import Card from "./Card";

export default function NameCard() {
  return (
    <Card accent="lavender" className="flex flex-col justify-center min-h-[260px]">
      <p className="font-body text-sm uppercase tracking-[0.25em] text-violet-deep font-semibold mb-3">
        Hey, I'm
      </p>
      <h1 className="font-display text-4xl sm:text-5xl font-semibold text-plum leading-tight mb-5">
        {profile.name}
      </h1>
      <div className="flex flex-wrap gap-2">
        {profile.tags.map((tag) => (
          <span
            key={tag}
            className="font-body text-xs sm:text-sm font-medium px-3 py-1.5 rounded-full bg-white/70 border border-lavender-deep text-violet-deep"
          >
            {tag}
          </span>
        ))}
      </div>
    </Card>
  );
}
