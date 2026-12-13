import { skills } from "../data/skills";

export default function Skills() {
  return (
    <section id="skills" className="bg-[#302e29] px-5 py-24 text-[#eee7dc] sm:px-8 lg:px-12">
      <div className="mx-auto grid max-w-[1500px] gap-12 lg:grid-cols-[0.65fr_1.35fr] lg:items-center lg:gap-20">
        <div>
          <p className="font-mono mb-3 text-[10px] font-medium uppercase tracking-[0.12em] text-[#bdb5a9]">
            Skills
          </p>
          <h2 className="font-display text-4xl tracking-[-0.045em] sm:text-6xl">
            Technologies I've worked with
          </h2>
        </div>

        <ul className="flex flex-wrap gap-3 border-t border-white/20 pt-12 lg:border-l lg:border-t-0 lg:py-8 lg:pl-20">          {skills.map((skill) => (
            <li key={skill} className="font-mono rounded-full border border-white/25 bg-white/5 px-4 py-2 text-[11px]">
              {skill}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}