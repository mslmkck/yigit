import type { Project } from "@/data/projects";
import { MapPin } from "lucide-react";
import Image from "next/image";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group overflow-hidden rounded-lg border border-white/10 bg-white/[0.045] text-white shadow-2xl shadow-black/10">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={project.image}
          alt={project.alt}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent" />
        <span className="absolute left-5 top-5 bg-gold px-3 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-navy">
          {project.status}
        </span>
      </div>
      <div className="p-6">
        <div className="flex flex-wrap items-center gap-3 text-sm text-white/60">
          <span>{project.category}</span>
          <span className="size-1 bg-gold" />
          <span className="inline-flex items-center gap-1">
            <MapPin size={15} /> {project.location}
          </span>
        </div>
        <h3 className="mt-4 font-heading text-2xl font-semibold">
          {project.title}
        </h3>
        <p className="mt-3 leading-7 text-white/70">{project.description}</p>
      </div>
    </article>
  );
}
