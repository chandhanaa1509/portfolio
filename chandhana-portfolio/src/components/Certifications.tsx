import { Award, ArrowUpRight } from "lucide-react";
import { certifications } from "../data/portfolio";
import Card from "./Card";
import SectionHeading from "./SectionHeading";

export default function Certifications() {
  return (
    <section id="certifications" className="scroll-mt-24">
      <SectionHeading eyebrow="Credentials" title="Certifications" />

      <div className="flex flex-col gap-6">
        {certifications.map((cert, i) => (
          <Card
            key={i}
            accent="butter"
            as="a"
            href={cert.link}
            className="group"
          >
            <div className="flex items-start justify-between mb-5">
              <div className="w-11 h-11 rounded-2xl bg-white/70 flex items-center justify-center">
                <Award
                  className="w-5 h-5 text-plum"
                  strokeWidth={2}
                />
              </div>

              <div className="flex items-center gap-1 text-plum-soft opacity-70 group-hover:opacity-100 transition-opacity">
                <span className="font-body text-sm underline underline-offset-2">
                  Open
                </span>
                <ArrowUpRight className="w-5 h-5" />
              </div>
            </div>

            <h3 className="font-display text-2xl font-semibold text-plum mb-2">
              {cert.title}
            </h3>

            <p className="font-body text-sm font-semibold text-violet-deep mb-3">
              {cert.issuer}
            </p>

            <p className="font-body text-sm leading-7 text-plum-soft">
              {cert.description}
            </p>
          </Card>
        ))}
      </div>
    </section>
  );
}