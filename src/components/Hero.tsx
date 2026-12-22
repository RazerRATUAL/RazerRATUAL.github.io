import { SquigglyFrame } from "@/components/SquigglyFrame";

export function Hero() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative px-4 pt-24 pb-6 sm:px-6">
      <div className="mx-auto max-w-[1120px]">
        <SquigglyFrame variant="wave" className="px-9 py-10 sm:px-14 sm:py-11">
          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="relative z-10 max-w-[62ch]">
              <h1
                id="about-title"
                className="font-display m-0 mb-4 text-[clamp(1.75rem,3.6vw,2.65rem)] leading-[1.08] font-bold tracking-[-0.025em] text-[var(--text-primary)]"
              >
                Ioan-Alexandru Petringel
              </h1>

              <p className="text-body-step m-0 text-pretty text-[var(--text-muted)]">
                I am Ioan-Alexandru Petringel, studying Computer Science at the Technical University of Cluj-Napoca. I enjoy funky solutions and I love to build fun software and projects, especially around data and computer vision.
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
                  className="size-36 rounded-[36px_14px_38px_16px] border-[3px] border-white object-cover shadow-[0_10px_24px_rgba(64,130,12,0.28)] outline-2 outline-[#58a614] transition-transform duration-200 ease-out hover:scale-[1.04] sm:size-44"
                />
                <img
                  src="/assets/frutiger/green-butterflies.png"
                  alt=""
                  aria-hidden="true"
                  className="aero-float-bob pointer-events-none absolute -top-4 -right-6 w-24 object-contain opacity-95"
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
