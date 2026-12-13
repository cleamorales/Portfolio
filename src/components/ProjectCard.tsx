import type { Project } from "../data/projects";

type Props = {
  project: Project;
  index: number;
  total: number;
  onPrevious: () => void;
  onNext: () => void;
};

export default function ProjectCard({ project, index, total, onPrevious, onNext }: Props) {
    const arrow = "shrink-0 cursor-pointer px-1 text-4xl text-black transition-transform hover:scale-125 sm:px-3";
      
  return (
    <article className="project-card flex items-center gap-1 px-3 py-6 text-[#292621] sm:gap-3 sm:py-10">
        <button type="button" aria-label="Previous project" onClick={onPrevious} className={arrow}>
        ←
      </button>

      <div className="grid min-w-0 flex-1 lg:grid-cols-[3fr_2fr]">
        {/* picture side */}
        <div className="flex flex-col justify-center lg:pr-8">
          <div className="project-image-shell aspect-[16/10] bg-[#f5f0e8]/60">
            <img src={project.image} alt={project.alt} className="h-full w-full object-cover" />
          </div>
        </div>

        {/* text side, with the dividing line */}
        <div className="mt-6 flex flex-col justify-center border-t border-[#3d382f]/35 pt-6 lg:mt-0 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
          <div className="font-mono flex justify-between gap-4 text-[10px] uppercase tracking-[0.12em]">
            <span>{project.type}</span>
            <span>{index + 1} / {total}</span>
          </div>
          <h3 className="font-display mt-3 text-3xl tracking-[-0.045em] sm:text-4xl">{project.title}</h3>
          <p className="mt-4 text-sm font-semibold">{project.stack.join(" · ")}</p>
          <p className="mt-4 text-[14px] leading-6">{project.description}</p>
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="font-mono mt-6 self-start border-b border-[#3d382f]/50 pb-2 text-[10px] font-medium uppercase tracking-[0.1em]"
          >
            View project ↗
          </a>
        </div>
      </div>

      <button type="button" aria-label="Next project" onClick={onNext} className={arrow}>
        →
      </button>
    </article>
  );
}