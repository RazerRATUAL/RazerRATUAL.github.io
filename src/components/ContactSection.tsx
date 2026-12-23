import { Mail, ArrowUpRight } from "lucide-react";
import { SquigglyFrame, SquigglyDivider } from "@/components/SquigglyFrame";
import { ScrollZoom } from "@/components/ScrollZoom";

export function ContactSection() {
  return (
    <>
      <section id="contact" aria-labelledby="contact-title" className="py-8 pb-14 sm:py-16 sm:pb-24">
        <ScrollZoom className="mx-auto max-w-[1120px] px-3 sm:px-6">
          <SquigglyFrame variant="wobble" className="px-5 py-8 sm:px-10 sm:py-11 lg:px-14 lg:py-12">
            <img
              src="/assets/frutiger/water-splash.png"
              alt=""
              aria-hidden="true"
              className="aero-float-bob pointer-events-none absolute -right-4 -bottom-2 w-44 opacity-25 sm:w-76 sm:opacity-45"
            />

            <div className="relative z-10">
              <h2 id="contact-title" className="text-heading-step mb-3 text-balance text-[var(--text-primary)]">
                Let&apos;s build something together
              </h2>
              <p className="text-body-step mb-6 max-w-[56ch] text-pretty text-[var(--text-muted)]">
                Open to software engineering internships, data and computer vision projects, hackathons, and fun collaborations.
              </p>

              <div className="mb-7">
                <a href="mailto:iapetringel@gmail.com" className="aero-cta">
                  <Mail className="size-4" aria-hidden="true" />
                  Send an email
                </a>
              </div>

              <SquigglyDivider />

              <ul
                aria-label="External profiles"
                className="m-0 flex list-none flex-wrap gap-5 p-0 pt-5 sm:gap-7"
              >
                <li>
                  <a
                    href="https://github.com/RazerRATUAL"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-body-step inline-flex items-center gap-1 py-1 font-semibold text-[var(--text-primary)] no-underline transition-colors duration-150 hover:text-[#0e72a6]"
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
                    className="text-body-step inline-flex items-center gap-1 py-1 font-semibold text-[var(--text-primary)] no-underline transition-colors duration-150 hover:text-[#0e72a6]"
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
                    className="text-body-step inline-flex items-center gap-1 py-1 font-semibold text-[var(--text-primary)] no-underline transition-colors duration-150 hover:text-[#0e72a6]"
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
                    className="text-body-step inline-flex items-center gap-1 py-1 font-semibold text-[var(--text-primary)] no-underline transition-colors duration-150 hover:text-[#0e72a6]"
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

      <footer
        className="relative z-10 border-t border-white/60 bg-[#62ac16]/85 pt-5 text-white sm:pt-6"
        style={{ paddingBottom: "calc(1.25rem + env(safe-area-inset-bottom, 0px))" }}
      >
        <div className="mx-auto flex max-w-[1120px] items-center justify-center overflow-hidden px-4 text-center font-medium sm:px-6">
          <p className="m-0 whitespace-nowrap text-xs tracking-wide sm:text-sm">
            __̴ı̴̴̡̡̡ ̡͌l̡̡̡ ̡͌l̡*̡̡ ̴̡ı̴̴̡ ̡̡͡|̲̲̲͡͡͡ ̲▫̲͡ ̲̲̲͡͡π̲̲͡͡ ̲̲͡▫̲̲͡͡ ̲|̡̡̡ ̡ ̴̡ı̴̡̡ ̡͌l̡̡̡̡.___
          </p>
        </div>
      </footer>
    </>
  );
}
