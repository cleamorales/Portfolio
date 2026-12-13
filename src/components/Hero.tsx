export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[100svh] overflow-hidden bg-[#f5f0e8] pt-[76px]"
    >
      {/* background image */}
      <div className="absolute inset-0 top-[76px] bg-[url('/petal-texture.png')] bg-cover bg-center opacity-90" />

      {/* fades */}
      <div className="absolute inset-0 top-[76px] bg-linear-to-b from-[#f8f3ec]/5 via-[#f5f0e8]/10 to-[#f5f0e8]" />
      <div className="absolute inset-x-0 bottom-0 h-[44%] bg-linear-to-t from-[#f5f0e8] via-[#f5f0e8]/85 to-transparent" />

      {/* name and subtitle */}
      <div className="relative mx-auto flex min-h-[calc(100svh-76px)] max-w-[1500px] flex-col justify-end px-5 pb-[clamp(7rem,16vh,10rem)] sm:px-8 lg:px-12">
        <div className="grid items-end gap-8 lg:grid-cols-[1fr_300px]">
          <h1 className="font-display max-w-5xl text-[clamp(4.2rem,9vw,9rem)] leading-[0.9] tracking-[-0.065em]">
            Cléa <span className="text-accent">Morales</span>
          </h1>
          <p className="font-mono flex items-center gap-3 pb-1 text-[10px] font-medium uppercase tracking-[0.12em] lg:pb-3">
            <span className="h-px w-9 bg-current" />
            Aspiring Software Engineer
          </p>
        </div>
      </div>
    </section>
  );
}