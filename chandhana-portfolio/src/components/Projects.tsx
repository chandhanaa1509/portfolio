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
            target="_blank"
            rel="noopener noreferrer"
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

              <ArrowUpRight className="w-6 h-6 text-plum-soft group-hover:opacity-100 opacity-60" />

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