import { SquigglyFrame } from "@/components/SquigglyFrame";

export function Hero() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative px-3 pt-20 pb-4 sm:px-6 sm:pt-24 sm:pb-6">
      <div className="mx-auto max-w-[1120px]">
        <SquigglyFrame variant="wave" className="px-5 py-7 sm:px-10 sm:py-9 lg:px-14 lg:py-11">
          <div className="relative flex flex-col items-start justify-between gap-6 sm:gap-8 lg:flex-row lg:items-center">
            <div className="relative z-10 max-w-[62ch]">
              <h1
                id="about-title"
                className="font-display m-0 mb-3 text-[clamp(1.4rem,3.6vw,2.25rem)] leading-[1.15] tracking-[0.01em] text-balance text-[var(--text-primary)] sm:mb-4"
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
                className="aero-float-bob hidden size-20 object-contain sm:block"
              />
              <div className="relative">
                <img
                  src="/assets/frutiger/about-dog.jpg"
                  alt="Frutiger Aero dog in a crystal bubble"
                  className="size-32 rounded-[32px_12px_34px_14px] border-[3px] border-white object-cover shadow-[0_10px_24px_rgba(64,130,12,0.28)] outline-2 outline-[#58a614] transition-transform duration-200 ease-out hover:scale-[1.04] sm:size-44 sm:rounded-[36px_14px_38px_16px]"
                />
                <img
                  src="/assets/frutiger/green-butterflies.png"
                  alt=""
                  aria-hidden="true"
                  className="aero-float-bob pointer-events-none absolute -top-3 -right-3 w-20 object-contain opacity-95 sm:-top-4 sm:-right-6 sm:w-24"
                  style={{ animationDelay: "-2.2s" }}
                />
              </div>
            </div>
          </div>
        </SquigglyFrame>
      </div>
    </section>
  );
}
