import { motion } from "framer-motion";

const REASONS = [
  { num: "01", title: "Bible-Centered Curriculum", desc: "Every course returns, finally, to Scripture as its first and last authority." },
  { num: "02", title: "Experienced Mentors", desc: "Faculty drawn from decades of pastoral, missional, and academic service." },
  { num: "03", title: "Practical Ministry Application", desc: "Theology that meets the parish, the kitchen table, and the marketplace." },
  { num: "04", title: "Community-Based Learning", desc: "Cohorts that pray together, study together, and stay in touch for years." },
  { num: "05", title: "Certificates of Completion", desc: "Sealed credentials recognized across the Word-Life Foundation network." },
];

export function WhyLearnHere() {
  return (
    <section className="bg-ink text-parchment py-32">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-12 gap-16">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="md:col-span-5"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-gold mb-8">
            Why Learn Here
          </p>
          <h2 className="font-display text-5xl md:text-6xl leading-[0.95] mb-8">
            Not a platform. <br />
            <span className="italic text-gold">A tradition.</span>
          </h2>
          <p className="opacity-60 leading-relaxed max-w-sm">
            We were not built to scale fast. We were built to last across
            generations — like the mentorship that gave us our name.
          </p>
        </motion.div>

        <div className="md:col-span-7 divide-y divide-parchment/15">
          {REASONS.map((r, i) => (
            <motion.div
              key={r.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.7, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="py-6 grid grid-cols-[auto_1fr] gap-6 items-baseline"
            >
              <span className="font-mono text-[10px] text-gold tracking-widest">
                {r.num}
              </span>
              <div>
                <h3 className="font-display text-2xl md:text-3xl mb-2">
                  {r.title}
                </h3>
                <p className="opacity-60 text-sm leading-relaxed max-w-md">
                  {r.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
