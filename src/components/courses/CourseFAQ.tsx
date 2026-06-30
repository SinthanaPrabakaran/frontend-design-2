import { motion } from "framer-motion";
import { useState } from "react";
import { Plus } from "lucide-react";

const FAQS = [
  {
    q: "Who are these courses for?",
    a: "Believers at every stage — from new disciples seeking foundations, to seasoned leaders deepening their craft, to mentors training the next generation.",
  },
  {
    q: "Are courses online or in person?",
    a: "Both. Most courses run as live online cohorts with optional in-person intensives at our Training Grounds in London, Nairobi, Singapore, and beyond.",
  },
  {
    q: "Do I receive a certificate?",
    a: "Yes. Completed courses are sealed with a Recognition of Merit certificate recognized across the Word-Life Foundation network.",
  },
  {
    q: "Are there live sessions?",
    a: "Every cohort meets weekly with its faculty mentor for live discussion, prayer, and case study work.",
  },
  {
    q: "How do I enroll?",
    a: "Begin with our short Assessment Form. Our admissions team will respond with a recommended track within five working days.",
  },
];

export function CourseFAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="max-w-4xl mx-auto px-6 py-32">
      <div className="text-center mb-20">
        <p className="font-mono text-xs uppercase tracking-widest text-burgundy mb-4">
          Common Questions
        </p>
        <h2 className="font-display text-5xl md:text-6xl leading-[0.95]">
          Before you <span className="italic">begin.</span>
        </h2>
      </div>

      <div className="divide-y divide-ink/15 border-y border-ink/15">
        {FAQS.map((f, i) => {
          const isOpen = open === i;
          return (
            <motion.div
              key={f.q}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.05 }}
            >
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                className="w-full flex items-center justify-between gap-6 py-8 text-left group"
                aria-expanded={isOpen}
              >
                <span className="font-display text-2xl md:text-3xl group-hover:italic transition-all">
                  {f.q}
                </span>
                <Plus
                  size={20}
                  strokeWidth={1.25}
                  className={`shrink-0 text-burgundy transition-transform duration-500 ${
                    isOpen ? "rotate-45" : ""
                  }`}
                />
              </button>
              <motion.div
                initial={false}
                animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden"
              >
                <p className="pb-8 pr-12 text-ink/70 leading-relaxed max-w-2xl">
                  {f.a}
                </p>
              </motion.div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
