import { education } from "../data/portfolio";
import Card from "./Card";
import SectionHeading from "./SectionHeading";

export default function Education() {
  return (
    <section id="education" className="scroll-mt-24">
      <SectionHeading eyebrow="Academics" title="Education" />
      <div className="flex flex-col gap-6">
        {education.map((item, i) => (
          <Card key={item.institution} accent={i === 0 ? "mint" : "butter"}>
            <p className="font-body text-xs uppercase tracking-[0.2em] text-plum-soft font-semibold mb-2">
              {item.years}
            </p>
            <h3 className="font-display text-xl font-semibold text-plum mb-1">{item.degree}</h3>
            <p className="font-body text-sm text-plum-soft mb-3">{item.institution}</p>
            <span className="inline-block font-body text-sm font-semibold px-3 py-1 rounded-full bg-white/70 text-plum">
              {item.score}
            </span>
          </Card>
        ))}
      </div>
    </section>
  );
}
