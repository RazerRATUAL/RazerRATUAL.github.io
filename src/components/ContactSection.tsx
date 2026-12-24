import { Mail, ArrowUpRight, ArrowUp } from "lucide-react";
import { SquigglyFrame, SquigglyDivider } from "@/components/SquigglyFrame";
import { ScrollZoom } from "@/components/ScrollZoom";

export function ContactSection() {
  return (
    <>
      <section id="contact" aria-labelledby="contact-title" className="py-8 pb-8 sm:py-16 sm:pb-12">
        <ScrollZoom className="mx-auto max-w-[1120px] px-3.5 sm:px-6">
          <SquigglyFrame variant="wobble" float className="px-4 py-6 sm:px-10 sm:py-11 lg:px-14 lg:py-12">
            {/* Overloaded Frutiger Aero Collage */}
            <img
              src="/assets/frutiger/water-splash.png"
              alt=""
              aria-hidden="true"
              className="aero-float-bob pointer-events-none absolute -right-4 -bottom-2 z-0 w-44 opacity-26 sm:w-76 sm:opacity-45"
            />
            <img
              src="/assets/frutiger/water-droplets.png"
              alt=""
              aria-hidden="true"
              className="aero-sway-float pointer-events-none absolute top-4 right-10 z-0 hidden w-28 opacity-36 sm:block"
              style={{ animationDelay: "-2.1s" }}
            />
            <img
              src="/assets/frutiger/bubble-stream.png"
              alt=""
              aria-hidden="true"
              className="aero-float-bob pointer-events-none absolute bottom-0 left-1/2 z-0 hidden w-28 opacity-28 mix-blend-screen sm:block"
              style={{ animationDelay: "-4.2s" }}
            />
            <img
              src="/assets/frutiger/green-butterflies.png"
              alt=""
              aria-hidden="true"
              className="aero-sway-float pointer-events-none absolute top-8 right-28 z-0 hidden w-28 opacity-40 sm:block"
              style={{ animationDelay: "-1.4s" }}
            />

            <div className="relative z-10">
              <h2 id="contact-title" className="text-heading-step mb-3 text-balance text-[var(--text-primary)]">
                Let&apos;s build something together
              </h2>
              <p className="text-body-step mb-6 max-w-[56ch] text-pretty text-[var(--text-muted)]">
                Open to software engineering internships, data and computer vision projects, hackathons, and fun collaborations.
              </p>

              <div className="relative mb-7 inline-block">
                <div
                  aria-hidden="true"
                  className="aero-react-glow pointer-events-none absolute -inset-6 rounded-full opacity-85"
                  style={{
                    background:
                      "radial-gradient(ellipse at center, rgba(166,245,110,0.58) 0%, rgba(124,232,255,0.32) 48%, transparent 74%)",
                  }}
                />
                <a href="mailto:iapetringel@gmail.com" className="aero-cta relative">
                  <Mail className="size-4" aria-hidden="true" />
                  Send an email
                </a>
              </div>

              <SquigglyDivider />

              <ul
                aria-label="External profiles"
                className="m-0 flex list-none flex-wrap gap-4 p-0 pt-5 sm:gap-7"
              >
                <li>
                  <a
                    href="https://github.com/RazerRATUAL"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-body-step inline-flex min-h-[40px] items-center gap-1 py-1 font-semibold text-[var(--text-primary)] no-underline transition-colors duration-150 hover:text-[var(--link-accent)]"
                  >
                    GitHub
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com/in/alex-petringel/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-body-step inline-flex min-h-[40px] items-center gap-1 py-1 font-semibold text-[var(--text-primary)] no-underline transition-colors duration-150 hover:text-[var(--link-accent)]"
                  >
                    LinkedIn
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://docs.google.com/document/d/1JJ0NeaN5uf2FK2F25Nl7sxPCT5d3tJ-S/edit?usp=drivesdk&ouid=115099278657017384178&rtpof=true&sd=true"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-body-step inline-flex min-h-[40px] items-center gap-1 py-1 font-semibold text-[var(--text-primary)] no-underline transition-colors duration-150 hover:text-[var(--link-accent)]"
                  >
                    CV
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.instagram.com/nolimitalex.16/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-body-step inline-flex min-h-[40px] items-center gap-1 py-1 font-semibold text-[var(--text-primary)] no-underline transition-colors duration-150 hover:text-[var(--link-accent)]"
                  >
                    Instagram
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>
          </SquigglyFrame>
        </ScrollZoom>
      </section>

      <div
        className="relative z-10 flex justify-center px-4 pt-2 pb-[calc(5rem+env(safe-area-inset-bottom,0px))] sm:pb-[calc(2.75rem+env(safe-area-inset-bottom,0px))]"
      >
        <div className="relative inline-flex items-center justify-center">
          <div
            aria-hidden="true"
            className="aero-react-glow pointer-events-none absolute -inset-6 rounded-full opacity-85"
            style={{
              background:
                "radial-gradient(ellipse at center, rgba(168,248,255,0.55) 0%, rgba(166,245,110,0.38) 48%, transparent 74%)",
            }}
          />
          <a href="#top" className="aero-glass-pill relative" aria-label="Scroll back to top">
            <ArrowUp className="size-4" aria-hidden="true" />
            <span>Back to top</span>
          </a>
        </div>
      </div>
    </>
  );
}
