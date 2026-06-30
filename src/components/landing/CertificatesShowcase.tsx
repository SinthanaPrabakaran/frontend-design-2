const CERTS = [
  { color: "gold", num: "No. 001-A", title: "Biblical Exegesis", tier: "Foundation Certificate", tilt: "-rotate-2" },
  { color: "burgundy", num: "No. 084-B", title: "Mentor Leadership", tier: "Advanced Practitioner", tilt: "rotate-1" },
  { color: "ink", num: "No. 112-C", title: "Church Planting", tier: "Strategic Missions", tilt: "-rotate-1" },
] as const;

export function CertificatesShowcase() {
  return (
    <section id="certificates" className="max-w-7xl mx-auto px-6 py-32">
      <div className="text-center mb-24">
        <h2 className="font-display text-5xl md:text-6xl mb-4">Recognition of Merit</h2>
        <p className="font-mono text-xs uppercase tracking-widest opacity-60">
          The Imprimatur of Completion
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-12">
        {CERTS.map((c) => (
          <div
            key={c.num}
            className={`relative p-1 bg-parchment border border-border-subtle shadow-sm group transition-all duration-500 ${c.tilt} hover:rotate-0 hover:-translate-y-3 hover:shadow-xl`}
          >
            <div className="border border-border-subtle p-8 aspect-[3/4] flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <div
                  className={`size-12 rounded-full flex items-center justify-center font-display italic text-sm border ${
                    c.color === "gold"
                      ? "border-gold text-gold"
                      : c.color === "burgundy"
                        ? "border-burgundy text-burgundy"
                        : "border-ink text-ink"
                  }`}
                >
                  WLF
                </div>
                <span className="font-mono text-[8px] uppercase tracking-tighter opacity-60">
                  {c.num}
                </span>
              </div>
              <div className="text-center">
                <div className="w-16 h-px bg-ink/10 mx-auto mb-6" />
                <h5 className="font-display text-2xl mb-2">{c.title}</h5>
                <p className="text-[10px] font-mono opacity-50 uppercase tracking-widest">
                  {c.tier}
                </p>
              </div>
              <div className="flex items-end justify-between">
                <span className="font-mono text-[8px] opacity-40">MMXXIV</span>
                <span className="font-display italic text-sm opacity-60">Sealed</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
