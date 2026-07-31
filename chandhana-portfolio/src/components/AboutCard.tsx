import { profile } from "../data/portfolio";
import Card from "./Card";

export default function AboutCard() {
  return (
    <Card accent="peach" className="flex flex-col justify-center min-h-[260px]">
      <p className="font-body text-sm uppercase tracking-[0.25em] text-coral-deep font-semibold mb-3">
        About Me
      </p>
      <p className="font-body text-base sm:text-lg text-plum-soft leading-relaxed">
        {profile.about1}<br/>
        {profile.about2}
      </p>
    </Card>
  );
}
