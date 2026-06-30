import { useInView } from "@/hooks/useInView";

export function VisionMission() {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <section
      id="vision"
      ref={ref}
      className={`max-w-7xl mx-auto px-6 py-32 grid md:grid-cols-3 gap-16 ${
        inView ? "animate-fade-up" : "opacity-0"
      }`}
    >
      <div>
        <h3 className="font-mono text-xs uppercase tracking-widest text-burgundy mb-4">
          Our Mandate
        </h3>
        <div className="h-px w-12 bg-burgundy mb-8" />
        <p className="text-sm text-ink/60 max-w-xs leading-relaxed">
          A lineage of mentorship rooted in Scripture, carried from generation to generation.
        </p>
      </div>
      <div className="md:col-span-2 space-y-14">
        <div className="space-y-4">
          <span className="font-display italic text-3xl block text-burgundy">Vision</span>
          <p className="text-2xl md:text-3xl font-light text-pretty leading-snug">
            To see every believer established in the Word and equipped for their
            unique life-mission through personal mentorship.
          </p>
        </div>
        <div className="space-y-4">
          <span className="font-display italic text-3xl block text-burgundy">Mission</span>
          <p className="text-2xl md:text-3xl font-light text-pretty leading-snug">
            Deploying biblical training centers globally to foster deep spiritual
            maturity and generational leadership.
          </p>
        </div>
      </div>
    </section>
  );
}
