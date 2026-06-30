import { useState } from "react";
import founderPoster from "@/assets/founder-video-poster.jpg";

export function Hero() {
  const [playing, setPlaying] = useState(false);

  return (
    <section id="top" className="max-w-7xl mx-auto px-6 pt-24 pb-32 text-center">
      <div className="animate-ink [animation-delay:200ms]">
        <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-burgundy mb-8">
          A Ministry of the Word-Life Foundation
        </p>
        <h1 className="font-display text-6xl md:text-8xl leading-[0.9] text-balance mb-12">
          Passing the Torch <br />
          <span className="italic text-burgundy">Through the Ages</span>
        </h1>
        <p className="max-w-xl mx-auto text-lg text-ink/70 leading-relaxed mb-16">
          Bible-centered teachings, mentorship, and training for every life stage —
          from the apprentice to the elder.
        </p>
      </div>

      <div className="relative group max-w-5xl mx-auto animate-scroll-open [animation-delay:600ms]">
        <div className="w-full aspect-video bg-ink/5 ring-1 ring-ink/10 rounded-sm flex items-center justify-center overflow-hidden relative">
          {!playing ? (
            <>
              <img
                src={founderPoster}
                alt="The founder of Paul and Timothy Center speaking in a library"
                className="absolute inset-0 w-full h-full object-cover"
                width={1280}
                height={720}
              />
              <div className="absolute inset-0 bg-ink/20" />
              <button
                type="button"
                onClick={() => setPlaying(true)}
                aria-label="Play founder video"
                className="absolute inset-0 flex items-center justify-center"
              >
                <span className="size-20 rounded-full border border-gold flex items-center justify-center bg-parchment/10 backdrop-blur-sm group-hover:scale-110 transition-transform duration-500">
                  <span className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[15px] border-l-gold border-b-[10px] border-b-transparent ml-1" />
                </span>
              </button>
              <span className="absolute bottom-4 right-4 text-[10px] font-mono uppercase tracking-[0.3em] text-parchment/70">
                Foundation Address — 03:00
              </span>
            </>
          ) : (
            <iframe
              className="absolute inset-0 w-full h-full"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&rel=0"
              title="A message from our founder"
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          )}
        </div>
        <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-parchment px-8 py-2 border border-border-subtle font-mono text-[10px] uppercase tracking-widest">
          Open the Scroll
        </div>
      </div>
    </section>
  );
}
