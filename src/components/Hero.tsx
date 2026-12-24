import * as React from "react";
import { SquigglyFrame } from "@/components/SquigglyFrame";
import { generateOrganicRadii } from "@/lib/organic-shapes";

export function Hero() {
  const portraitRadius = React.useMemo(
    () => generateOrganicRadii(26, 48).outer,
    [],
  );

  return (
    <section id="about" aria-labelledby="about-title" className="relative px-3.5 pt-2.5 pb-4 sm:px-6 sm:pt-4 sm:pb-6">
      <div className="mx-auto max-w-[1120px]">
        <SquigglyFrame variant="wave" float className="px-4 py-5 sm:px-10 sm:py-9 lg:px-14 lg:py-11">
          {/* Subtle atmospheric bubble stream inside Hero */}
          <img
            src="/assets/frutiger/bubble-stream.png"
            alt=""
            aria-hidden="true"
            className="aero-float-bob pointer-events-none absolute -top-4 right-1/3 z-0 hidden w-28 opacity-28 mix-blend-screen sm:block"
          />

          <div className="relative flex flex-col items-start justify-between gap-5 sm:gap-8 lg:flex-row lg:items-center">
            <div className="relative z-10 max-w-[62ch]">
              <h1
                id="about-title"
                className="font-display m-0 mb-2.5 text-[clamp(1.25rem,3.6vw,2.25rem)] leading-[1.15] tracking-[0.01em] text-balance text-[var(--text-primary)] sm:mb-4"
              >
                Who am I?
              </h1>

              <p className="text-body-step m-0 text-pretty text-[var(--text-muted)]">
                I am Ioan-Alexandru Petringel, studying Computer Science at the Technical University of Cluj-Napoca, in my third year of my bachelors degree. I enjoy funky solutions and I love to build fun software and projects, especially around data and computer vision.
              </p>
            </div>

            <div className="relative z-10 flex shrink-0 items-center gap-4 self-center lg:self-auto">
              <img
                src="/assets/frutiger/crystal-globe.png"
                alt=""
                aria-hidden="true"
                className="aero-sway-float hidden size-20 object-contain sm:block"
              />
              <div className="aero-float-bob relative" style={{ animationDelay: "-1.2s" }}>
                <div
                  aria-hidden="true"
                  className="aero-react-glow pointer-events-none absolute -inset-7 rounded-full opacity-90"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(255,255,255,0.85) 0%, rgba(168,248,255,0.48) 42%, rgba(156,230,42,0.28) 64%, transparent 76%)",
                  }}
                />
                <img
                  src="/assets/frutiger/about-dog.jpg"
                  alt="Frutiger Aero dog in a crystal bubble"
                  className="relative size-28 border-[3px] border-white object-cover shadow-[0_14px_32px_rgba(64,130,12,0.3)] outline-2 outline-[#58a614] transition-transform duration-200 ease-out hover:scale-[1.04] sm:size-44"
                  style={{ borderRadius: portraitRadius }}
                />
                <img
                  src="/assets/frutiger/green-butterflies.png"
                  alt=""
                  aria-hidden="true"
                  className="aero-sway-float pointer-events-none absolute -top-3 -right-3 w-16 object-contain opacity-95 sm:-top-4 sm:-right-6 sm:w-24"
                  style={{ animationDelay: "-2.2s" }}
                />
                <img
                  src="/assets/frutiger/glass-sphere.png"
                  alt=""
                  aria-hidden="true"
                  className="aero-float-bob pointer-events-none absolute -bottom-3 -left-4 hidden size-12 object-contain opacity-90 sm:block"
                  style={{ animationDelay: "-3.6s" }}
                />
              </div>
            </div>
          </div>
        </SquigglyFrame>
      </div>
    </section>
  );
}
