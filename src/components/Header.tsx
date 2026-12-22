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
      className="encarta-topbar fixed top-0 left-0 right-0 z-50"
      style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}
    >
      <div className="mx-auto flex max-w-[1120px] items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-3.5">
        <a
          href="#top"
          onClick={() => setOpen(false)}
          className="font-display truncate text-base font-bold tracking-[-0.02em] text-white no-underline drop-shadow-[0_1px_2px_rgba(20,54,4,0.45)] sm:text-xl"
        >
          Ioan-Alexandru Petringel
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-6 md:flex lg:gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm-step font-semibold text-white/95 whitespace-nowrap no-underline transition-colors duration-150 hover:text-[#e9ffba]"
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
          className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-white/60 bg-white/15 text-white transition-colors duration-150 hover:bg-white/25 md:hidden"
        >
          {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="border-t border-white/35 bg-[#53980c]/95 px-4 py-3 backdrop-blur-md md:hidden"
        >
          <ul className="m-0 flex list-none flex-col gap-1 p-0">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="text-body-step block rounded-xl px-3 py-2.5 font-semibold text-white no-underline transition-colors duration-150 hover:bg-white/15 hover:text-[#e9ffba]"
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
