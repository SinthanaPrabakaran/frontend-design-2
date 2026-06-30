import { useInView } from "@/hooks/useInView";
import paulPortrait from "@/assets/paul-portrait.jpg";
import timothyPortrait from "@/assets/timothy-portrait.jpg";

export function PaulTimothyDialogue() {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <section id="dialogue" className="border-y border-ink relative">
      <div
        ref={ref}
        className="grid md:grid-cols-2 divide-x divide-ink min-h-[600px] relative"
      >
        {/* Gold connector line */}
        <div
          aria-hidden
          className={`hidden md:block absolute top-1/2 left-1/4 right-1/4 h-px bg-gold origin-left ${
            inView ? "animate-line-grow" : "scale-x-0"
          }`}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 hidden md:block">
          <div className="size-3 rounded-full bg-gold shadow-[0_0_24px_rgba(197,160,89,0.6)]" />
        </div>

        {/* Paul */}
        <div className="p-12 md:p-20 flex flex-col justify-center gap-8 bg-parchment">
          <span className="font-mono text-xs text-burgundy tracking-widest">
            01 — THE MENTOR
          </span>
          <h2 className="font-display text-5xl md:text-6xl">The Way of Paul</h2>
          <p className="text-lg leading-relaxed text-pretty text-ink/80 max-w-md">
            "What you have heard from me in the presence of many witnesses entrust
            to faithful men, who will be able to teach others also."
          </p>
          <p className="font-mono text-[10px] uppercase tracking-widest text-burgundy">
            2 Timothy 2:2
          </p>
          <img
            src={paulPortrait}
            alt="Etched portrait of Paul, the elder mentor"
            loading="lazy"
            width={512}
            height={640}
            className="w-48 aspect-[4/5] object-cover grayscale opacity-80 ring-1 ring-ink/10"
          />
        </div>

        {/* Timothy */}
        <div className="p-12 md:p-20 flex flex-col justify-center gap-8 bg-ink text-parchment">
          <span className="font-mono text-xs text-gold tracking-widest">
            02 — THE DISCIPLE
          </span>
          <h2 className="font-display text-5xl md:text-6xl italic">
            The Heart of Timothy
          </h2>
          <p className="text-lg leading-relaxed text-pretty opacity-80 max-w-md">
            "Let no one despise you for your youth, but set the believers an example
            in speech, in conduct, in love, in faith, in purity."
          </p>
          <p className="font-mono text-[10px] uppercase tracking-widest text-gold">
            1 Timothy 4:12
          </p>
          <img
            src={timothyPortrait}
            alt="Etched portrait of Timothy, the young disciple"
            loading="lazy"
            width={512}
            height={640}
            className="w-48 aspect-[4/5] object-cover ring-1 ring-parchment/15 self-end"
          />
        </div>
      </div>
    </section>
  );
}
