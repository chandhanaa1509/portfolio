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
          <Card key={i} accent="blush" as="a" href={cert.link} className="group">
            <div className="flex items-start justify-between mb-5">
              <div className="w-10 h-10 rounded-2xl bg-white/70 flex items-center justify-center">
                <Award className="w-5 h-5 text-plum" strokeWidth={2} />
              </div>
              <ArrowUpRight className="w-4 h-4 text-plum-soft opacity-60 group-hover:opacity-100 transition-opacity" />
            </div>
            <p className="font-display text-base font-semibold text-plum mb-1">{cert.title}</p>
            <p className="font-body text-sm text-plum-soft">{cert.issuer}</p>
          </Card>
        ))}
      </div>
      <p className="font-body text-xs text-plum-soft mt-4">
        Add your certificate files to <code className="bg-white/60 px-1.5 py-0.5 rounded">public/assets/certs/</code> and
        update the details in <code className="bg-white/60 px-1.5 py-0.5 rounded">src/data/portfolio.ts</code>.
      </p>
    </section>
  );
}
