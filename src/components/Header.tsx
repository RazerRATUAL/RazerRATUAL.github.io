import * as React from "react";
import { Menu, X } from "lucide-react";
import { generateOrganicRadii } from "@/lib/organic-shapes";

const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#showcase", label: "Showcase" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = React.useState(false);

  const capsuleRadius = React.useMemo(
    () => generateOrganicRadii(26, 44).outer,
    [],
  );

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
      style={{ borderRadius: capsuleRadius }}
    >
      <div className="relative flex items-center justify-between gap-3 px-3.5 py-2 sm:px-6 sm:py-3">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 top-1 h-[42%] rounded-full"
          style={{
            background:
              "linear-gradient(180deg, rgba(255, 255, 255, 0.56) 0%, rgba(255, 255, 255, 0.04) 100%)",
          }}
        />

        <a
          href="#top"
          onClick={() => setOpen(false)}
          className="font-display relative z-10 truncate text-[13px] tracking-[0.01em] text-[var(--text-primary)] no-underline sm:text-lg"
        >
          Ioan-Alexandru Petringel
        </a>

        <nav aria-label="Primary navigation" className="relative z-10 hidden items-center gap-6 md:flex lg:gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm-step rounded-full px-3 py-1 font-semibold text-[var(--text-primary)] whitespace-nowrap no-underline transition-colors duration-150 hover:bg-[var(--row-hover)] hover:text-[var(--text-accent)]"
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
          className="relative z-10 inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/85 bg-[#9ce62a]/45 text-[var(--text-primary)] shadow-[inset_0_1px_0_rgba(255,255,255,0.75)] transition-colors duration-150 hover:bg-[#9ce62a]/70 md:hidden"
        >
          {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="absolute top-full right-0 left-0 mt-2 rounded-2xl border border-white/80 bg-[var(--bg-sky)]/88 px-4 py-3 shadow-[0_14px_34px_rgba(88,166,20,0.22)] backdrop-blur-xl md:hidden"
        >
          <ul className="m-0 flex list-none flex-col gap-1 p-0">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="text-body-step block rounded-xl px-3 py-2.5 font-semibold text-[var(--text-primary)] no-underline transition-colors duration-150 hover:bg-[var(--row-hover)] hover:text-[var(--text-accent)]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
