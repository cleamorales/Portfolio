import { useState } from "react";
import ProjectCard from "./ProjectCard";
import { projects } from "../data/projects";
import Arrow from "./Arrow";

export default function Projects() {
  const [index, setIndex] = useState(0);
  const total = projects.length;

  return (
    <section id="work" className="bg-[#302e29] px-5 py-24 text-[#eee7dc] sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1500px]">
        <p className="font-mono mb-3 text-[10px] font-medium uppercase tracking-[0.12em] text-[#bdb5a9]">
          Projects
        </p>
        <h2 className="font-display mb-10 text-4xl tracking-[-0.045em] sm:text-6xl border-b border-white/20 pb-5">
          Things I've built
        </h2>

        <div className="mx-auto max-w-5xl">
          <ProjectCard
            project={projects[index]}
            index={index}
            total={total}
            onPrevious={() => setIndex((index - 1 + total) % total)}
            onNext={() => setIndex((index + 1) % total)}
          />
        </div>
        <div className="mt-12 flex justify-center">
        <a
            href="https://github.com/cleamorales"
            target="_blank"
            rel="noreferrer"
            className="font-mono group inline-flex items-center gap-3 border border-[#eee7dc]/35 px-6 py-3 text-[10px] font-medium uppercase tracking-[0.1em] transition-colors hover:bg-[#f5f0e8] hover:text-[#292621]"
        >
            More on GitHub
            <span className="transition-transform group-hover:translate-x-1">
            <Arrow diagonal />
            </span>
        </a>
        </div>
      </div>
    </section>
  );
}