import { involvement } from "../data/portfolio";
import Card from "./Card";
import SectionHeading from "./SectionHeading";

export default function Involvement() {
  return (
    <section id="involvement" className="scroll-mt-24">
      <SectionHeading eyebrow="Beyond the Code" title="Achievements & Involvement" />
      <div className="flex flex-col gap-6">
        {involvement.map((item) => (
          <Card key={item.label} accent={item.accent}>
            <h3 className="font-display text-lg font-semibold text-plum mb-2">{item.label}</h3>
            <p className="font-body text-sm text-plum-soft leading-relaxed">{item.description}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}
