export default function About() {
  return (
    <section id="about" className="bg-[#f5f0e8] px-5 py-24 text-[#292621] sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1500px]">
        <p className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-[#686158]">
          About me
        </p>

        <h2 className="font-display mt-10 text-[clamp(3rem,5.8vw,6.5rem)] leading-[1] tracking-[-0.055em]">
          Hi <span className="text-accent">I'm Cléa</span>
        </h2>

        <div className="mt-14 flex flex-col items-center gap-12 border-t border-[#3d382f]/25 pt-8 lg:flex-row lg:items-start lg:justify-center lg:gap-20">          <div className="flex max-w-md flex-col gap-6">
            <p className="text-[15px] leading-7 text-[#514c44]">
              A Computer Science student passionate about software engineering, web development, and
              building full-stack applications. I enjoy working on projects that require both
              analytical thinking and creativity, from designing algorithms and data structures to
              developing interactive and responsive web experiences. Currently, I’m exploring machine
              learning and advanced web technologies to broaden my skill set and deepen my
              understanding of the field. Feel free to connect with me.
            </p>
            <p className="font-mono text-[10px] uppercase leading-7 tracking-[0.08em] text-[#686158]">
              Beyond work and school, I’m into learning new languages (human and code), reading
              psychology, and traveling whenever I can to see new places and perspectives.
            </p>
          </div>

          <div className="relative max-w-[260px] shrink-0 border border-[#3d382f]/35 p-2">
            <span aria-hidden="true" className="absolute -right-2 -top-2 h-8 w-8 border-r border-t border-accent" />
            <span aria-hidden="true" className="absolute -bottom-2 -left-2 h-8 w-8 border-b border-l border-accent" />
            <img src="/about-portrait.jpg" alt="Portrait of Cléa" className="aspect-[2/3] w-full object-cover object-top" />
          </div>
        </div>
      </div>
    </section>
  );
}