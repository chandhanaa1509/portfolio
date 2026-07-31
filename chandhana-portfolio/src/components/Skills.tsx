import { skillGroups } from "../data/portfolio";
import Card from "./Card";
import SectionHeading from "./SectionHeading";
import { accentChip } from "../data/accents";

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-24">
      <SectionHeading eyebrow="Toolbox" title="Skills" />
      <div className="flex flex-col gap-6">
        {skillGroups.map((group) => (
          <Card key={group.label} accent={group.accent}>
            <h3 className="font-display text-lg font-semibold text-plum mb-4">{group.label}</h3>
            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className={`font-body text-xs sm:text-sm font-medium px-3 py-1.5 rounded-full border ${accentChip[group.accent]}`}
                >
                  {skill}
                </span>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
