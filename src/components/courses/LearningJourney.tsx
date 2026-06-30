import { motion } from "framer-motion";
import { Compass, BookMarked, Hammer, Users, HandHeart } from "lucide-react";

const STAGES = [
  { icon: Compass, label: "Discover", desc: "Find the calling beneath the curriculum." },
  { icon: BookMarked, label: "Learn", desc: "Sit beneath Scripture and seasoned teachers." },
  { icon: Hammer, label: "Practice", desc: "Apply truth in the workshop of daily life." },
  { icon: Users, label: "Mentor", desc: "Walk alongside the next believer." },
  { icon: HandHeart, label: "Serve", desc: "Give your formed life away in ministry." },
];

export function LearningJourney() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-32">
      <div className="text-center mb-24 max-w-2xl mx-auto">
        <p className="font-mono text-xs uppercase tracking-widest text-burgundy mb-4">
          The Learning Journey
        </p>
        <h2 className="font-display text-5xl md:text-6xl leading-[0.95]">
          Five movements of a <span className="italic">formed life.</span>
        </h2>
      </div>

      <div className="relative">
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformOrigin: "left center" }}
          className="hidden md:block absolute left-0 right-0 top-8 h-px bg-gold/60"
        />
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 md:gap-6 relative">
          {STAGES.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="text-center"
              >
                <div className="size-16 mx-auto mb-6 rounded-full border border-gold bg-parchment flex items-center justify-center relative z-10">
                  <Icon size={22} strokeWidth={1.25} className="text-burgundy" />
                </div>
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] opacity-50 mb-2">
                  Stage 0{i + 1}
                </p>
                <h3 className="font-display italic text-2xl mb-3">{s.label}</h3>
                <p className="text-sm text-ink/60 leading-relaxed max-w-[18ch] mx-auto">
                  {s.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
