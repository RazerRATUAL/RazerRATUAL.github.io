import * as React from "react";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#showcase", label: "Showcase" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header
      className="aero-glass-header"
      style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}
    >
      <div className="mx-auto flex max-w-[1120px] items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-3.5">
        <a
          href="#top"
          onClick={() => setOpen(false)}
          className="font-display truncate text-base font-bold tracking-[-0.02em] text-[var(--text-primary)] no-underline sm:text-xl"
        >
          Ioan-Alexandru Petringel
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-6 md:flex lg:gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm-step rounded-full px-3 py-1 font-semibold text-[var(--text-primary)] whitespace-nowrap no-underline transition-colors duration-150 hover:bg-white/65 hover:text-[#3f8509]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="mobile-nav-menu"
          className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border-2 border-white bg-white/60 text-[var(--text-primary)] outline-1 outline-[#58a614]/65 transition-colors duration-150 hover:bg-white/85 md:hidden"
        >
          {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="border-t border-[#58a614]/25 bg-white/80 px-4 py-3 backdrop-blur-md md:hidden"
        >
          <ul className="m-0 flex list-none flex-col gap-1 p-0">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="text-body-step block rounded-xl px-3 py-2.5 font-semibold text-[var(--text-primary)] no-underline transition-colors duration-150 hover:bg-[#e8f8bd]/70 hover:text-[#3f8509]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}

      {/* Squiggly Frutiger Aero bottom edge */}
      <svg
        viewBox="0 0 1000 10"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none block h-2 w-full"
      >
        <path
          d="M 0,5 C 85,1 165,9 250,5 C 335,1 415,9 500,5 C 585,1 665,9 750,5 C 835,1 915,9 1000,5"
          fill="none"
          stroke="rgba(255,255,255,0.95)"
          strokeWidth="4.5"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M 0,5 C 85,1 165,9 250,5 C 335,1 415,9 500,5 C 585,1 665,9 750,5 C 835,1 915,9 1000,5"
          fill="none"
          stroke="#58a614"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </header>
  );
}
