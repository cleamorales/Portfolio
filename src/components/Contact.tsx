import Arrow from "./Arrow";

const contactLink =
  "inline-flex items-center gap-3 border-b border-[#3d382f]/40 pb-2 font-mono text-[11px] font-medium uppercase tracking-[0.1em]";

export default function Contact() {
  return (
    <footer id="contact" className="relative overflow-hidden bg-[#f5f0e8] px-5 pb-8 pt-12 sm:px-8 sm:pt-16 lg:px-12">
      {/* soft glow in the bottom right corner */}
        <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -right-36 h-[500px] w-[500px] rounded-full bg-[#e7ded1] blur-3xl"
        />

      <div className="relative mx-auto max-w-[1500px]">
        <p className="font-mono mb-8 text-[10px] font-medium uppercase tracking-[0.12em]">Contact</p>
        <h2 className="font-display text-[clamp(3rem,6.5vw,7rem)] leading-[0.95] tracking-[-0.06em]">
          Reach out!
        </h2>
        <p className="mt-8 max-w-2xl text-[15px] leading-7 text-[#514c44] sm:text-[17px]">
          Whether you want to talk about a project, tech, or an opportunity, I’m always open to
          new experiences!
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-8">
          <a href="mailto:cleaamorales@gmail.com" className={contactLink}>
            Email me <Arrow diagonal />
          </a>
          <a
            href="https://www.linkedin.com/in/clea-ama-morales"
            target="_blank"
            rel="noreferrer"
            className={contactLink}
          >
            LinkedIn <Arrow diagonal />
          </a>
        </div>

        <div className="font-mono mt-24 flex flex-col gap-6 border-t border-[#3d382f]/25 pt-6 text-[9px] uppercase tracking-[0.1em] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Clea Morales</p>
          <div className="flex gap-7">
            <a className="nav-link" href="https://github.com/cleamorales" target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a className="nav-link" href="https://www.linkedin.com/in/clea-ama-morales" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a className="nav-link" href="mailto:cleaamorales@gmail.com">
              Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}