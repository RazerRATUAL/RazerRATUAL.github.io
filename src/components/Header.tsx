export function Header() {
  return (
    <header
      className="encarta-topbar fixed top-0 left-0 right-0 z-50"
      style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}
    >
      <div className="mx-auto flex max-w-[1120px] items-center justify-between gap-4 px-5 py-3.5 sm:px-6">
        <a
          href="#top"
          className="font-display text-lg font-bold tracking-[-0.02em] text-white whitespace-nowrap no-underline drop-shadow-[0_1px_2px_rgba(20,54,4,0.45)] sm:text-xl"
        >
          Ioan-Alexandru Petringel
        </a>
        <nav aria-label="Primary navigation" className="flex items-center gap-4 sm:gap-7">
          <a
            href="#about"
            className="text-sm-step font-semibold text-white/95 whitespace-nowrap no-underline transition-colors duration-150 hover:text-[#e9ffba]"
          >
            About
          </a>
          <a
            href="#showcase"
            className="text-sm-step font-semibold text-white/95 whitespace-nowrap no-underline transition-colors duration-150 hover:text-[#e9ffba]"
          >
            Showcase
          </a>
          <a
            href="#projects"
            className="text-sm-step font-semibold text-white/95 whitespace-nowrap no-underline transition-colors duration-150 hover:text-[#e9ffba]"
          >
            Projects
          </a>
          <a
            href="#contact"
            className="text-sm-step font-semibold text-white/95 whitespace-nowrap no-underline transition-colors duration-150 hover:text-[#e9ffba]"
          >
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}
