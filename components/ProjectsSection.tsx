import ProjectCard from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import { projects } from "@/data/projects";
import { ArrowRight } from "lucide-react";

export default function ProjectsSection() {
  return (
    <section id="projeler" className="section-padding bg-navy text-white">
      <div className="container-wide">
        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="Projelerimiz"
            title="Her proje, güven ve kalite anlayışımızın bir yansımasıdır."
            description="Devam eden ve tamamlanan projelerimizde estetik, dayanıklılık ve fonksiyonelliği bir araya getiriyoruz."
            light
          />
          <Reveal>
            <a
              href="#iletisim"
              className="inline-flex items-center gap-3 border border-gold/50 px-6 py-4 font-semibold text-gold-soft transition hover:bg-gold hover:text-navy"
            >
              Tüm Projeleri Gör <ArrowRight size={18} />
            </a>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {projects.map((project, index) => (
            <Reveal key={project.title} delay={index * 0.06}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
