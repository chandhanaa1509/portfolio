import { ArrowUpRight } from "lucide-react";
import { projects } from "../data/portfolio";
import Card from "./Card";
import SectionHeading from "./SectionHeading";
import { accentChip } from "../data/accents";

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-24">
      <SectionHeading eyebrow="Selected Work" title="Projects" />

      <div className="flex flex-col gap-6">
        {projects.map((project) => (
          <Card
            key={project.title}
            accent={project.accent}
            as="a"
            href={project.link}
            className="group"
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <h2 className="font-display text-3xl font-semibold text-plum">
                  {project.title}
                </h2>

                <p className="text-plum-soft mt-1">
                  {project.tagline}
                </p>
              </div>

              <div className="flex items-center gap-1 text-plum-soft opacity-70 group-hover:opacity-100 transition-opacity">
                <span className="font-body text-sm underline underline-offset-2">
                  Open
                </span>
                <ArrowUpRight className="w-5 h-5" />
              </div>
            </div>

            <p className="leading-8 text-plum-soft mb-6">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <span
                  key={tech}
                  className={`px-3 py-1 rounded-full border ${accentChip[project.accent]}`}
                >
                  {tech}
                </span>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}