import { motion } from "framer-motion";

export function CoursesCTA() {
  return (
    <section className="bg-parchment border-t border-border-subtle py-40">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-mono text-xs uppercase tracking-[0.3em] text-burgundy mb-8"
        >
          The Threshold
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-6xl md:text-8xl leading-[0.9] mb-10"
        >
          Begin your <br />
          <span className="italic text-burgundy">journey.</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="text-lg text-ink/70 leading-relaxed max-w-xl mx-auto mb-14"
        >
          Grow in wisdom, strengthen your faith, and prepare to serve with
          confidence.
        </motion.p>
        <motion.a
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.25 }}
          href="#featured"
          className="inline-block px-12 py-4 bg-ink text-parchment rounded-full font-mono text-xs uppercase tracking-widest hover:bg-burgundy transition-colors"
        >
          Explore All Courses
        </motion.a>
      </div>
    </section>
  );
}
