import { useState, type FormEvent } from "react";

export function AssessmentForm() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    stage: "",
    note: "",
  });

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!form.name || !form.email) return;
    setSubmitted(true);
  }

  return (
    <section id="assessment" className="bg-[oklch(0.97_0.015_85)] py-32">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-burgundy">
            The First Step
          </span>
          <h2 className="font-display text-5xl md:text-6xl mt-4 mb-4">
            Discipleship Assessment
          </h2>
          <p className="text-ink/70 max-w-xl mx-auto">
            Five questions to help us understand where you stand and which path of
            the Paul &amp; Timothy curriculum fits your current season.
          </p>
        </div>

        {submitted ? (
          <div className="bg-parchment border border-border-subtle p-12 text-center">
            <p className="font-display italic text-3xl text-burgundy mb-4">
              Thank you, {form.name.split(" ")[0]}.
            </p>
            <p className="text-ink/70">
              Your submission has been received. A mentor from the Center will be in
              touch within 48 hours.
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="bg-parchment border border-border-subtle p-8 md:p-12 grid gap-6"
          >
            <div className="grid md:grid-cols-2 gap-6">
              <Field label="Full Name" required>
                <input
                  required
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full bg-transparent border-b border-ink/20 py-3 focus:border-burgundy focus:outline-none transition-colors font-sans"
                />
              </Field>
              <Field label="Email" required>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full bg-transparent border-b border-ink/20 py-3 focus:border-burgundy focus:outline-none transition-colors font-sans"
                />
              </Field>
            </div>
            <Field label="Life Stage">
              <select
                value={form.stage}
                onChange={(e) => setForm({ ...form, stage: e.target.value })}
                className="w-full bg-transparent border-b border-ink/20 py-3 focus:border-burgundy focus:outline-none transition-colors font-sans"
              >
                <option value="">Select…</option>
                <option>Student (under 25)</option>
                <option>Young Professional (25–35)</option>
                <option>Mid-life Leader (35–55)</option>
                <option>Elder / Mentor (55+)</option>
              </select>
            </Field>
            <Field label="Where are you in your walk with the Word?">
              <textarea
                value={form.note}
                onChange={(e) => setForm({ ...form, note: e.target.value })}
                rows={4}
                className="w-full bg-transparent border-b border-ink/20 py-3 focus:border-burgundy focus:outline-none transition-colors font-sans resize-none"
              />
            </Field>
            <button
              type="submit"
              className="justify-self-start mt-4 px-10 py-4 bg-burgundy text-parchment rounded-full font-mono text-xs uppercase tracking-widest hover:bg-ink transition-colors"
            >
              Submit Assessment
            </button>
          </form>
        )}
      </div>
    </section>
  );
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="font-mono text-[10px] uppercase tracking-widest text-ink/60 block mb-1">
        {label} {required && <span className="text-burgundy">*</span>}
      </span>
      {children}
    </label>
  );
}
