import { useState } from "react";
import Arrow from "./Arrow";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#3d382f]/10 bg-[#f5f0e8]/85 backdrop-blur-md">
      <div className="mx-auto flex h-[76px] max-w-[1500px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <a href="#top" className="font-display text-[19px] tracking-[-0.035em]" onClick={closeMenu}>
          Cléa Morales
        </a>

        <nav className="font-mono hidden items-center gap-10 text-[10px] font-medium uppercase tracking-[0.12em] md:flex">
          <a className="nav-link" href="#about">About</a>
          <a className="nav-link" href="#work">Projects</a>
          <a className="nav-link" href="#skills">Skills</a>
          <a className="nav-link" href="#contact">Contact</a>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="border border-[#3d382f]/35 px-4 py-2 transition-colors hover:bg-[#292621] hover:text-[#f5f0e8]"
          >
            Resume
          </a>
        </nav>

        <button
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
          className="relative h-10 w-10 md:hidden"
        >
          <span
            className={`absolute left-2 top-[15px] h-px w-6 bg-current transition-transform ${menuOpen ? "translate-y-[5px] rotate-45" : ""}`}
          />
          <span
            className={`absolute left-2 top-[25px] h-px w-6 bg-current transition-transform ${menuOpen ? "-translate-y-[5px] -rotate-45" : ""}`}
          />
        </button>
      </div>

      {/* mobile menu */}
      <div
        className={`grid bg-[#f5f0e8] transition-[grid-template-rows] duration-500 md:hidden ${menuOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
      >
        <nav className="overflow-hidden">
          <div className="font-display flex flex-col px-5 pb-8 pt-3 text-3xl">
            {["about", "work", "skills", "contact"].map((item) => (
              <a
                key={item}
                href={`#${item}`}
                onClick={closeMenu}
                className="border-t border-[#3d382f]/15 py-4 capitalize"
              >
                {item}
              </a>
            ))}
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              onClick={closeMenu}
              className="mt-4 flex items-center justify-between border border-[#3d382f]/30 px-4 py-4 text-xl"
            >
              Resume
              <Arrow diagonal />
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}