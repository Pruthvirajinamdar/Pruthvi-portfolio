import { motion } from 'motion/react';
import { GraduationCap, MapPin } from 'lucide-react';
import { INTEREST_AREAS, PROFILE } from '../data/portfolioData';

export default function AboutSection() {
  return (
    <section id="about" className="border-b border-white/[0.07] py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Education & Biography */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-sm font-medium text-blue-400">About Me</p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Grounded in computer science, focused on AI &amp; software craft.
            </h2>

            <p className="mt-6 text-base leading-relaxed text-zinc-400">
              I am currently pursuing my Bachelor of Technology in Computer Science and
              Engineering with a specialization in Artificial Intelligence &amp; Machine Learning at
              REVA University in Bengaluru.
            </p>

            <p className="mt-4 text-base leading-relaxed text-zinc-400">
              My academic and hands-on engineering work centers on uniting clean frontend
              experiences with dependable backend logic and relational databases. Whether designing
              a hostel management portal or structuring an auditable donation ledger, I care deeply
              about clarity, maintainability, and real-world utility.
            </p>

            {/* Clean Education Block (flat surface, hairline border, no nested box clutter) */}
            <div className="mt-8 rounded-xl border border-white/[0.08] bg-[#0F1218] p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-600/10 text-blue-400">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-base font-semibold text-white">
                    {PROFILE.degree}
                  </h3>
                  <p className="mt-1 text-sm text-zinc-300">{PROFILE.university}</p>
                  <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-zinc-500">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{PROFILE.location}</span>
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Engineering Interests (Editorial List separated by hairline dividers) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="border-t border-white/[0.08]">
              {INTEREST_AREAS.map((area) => (
                <div
                  key={area.index}
                  className="border-b border-white/[0.08] py-7 first:pt-6 last:pb-6"
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:gap-6">
                    <span className="font-mono text-xs font-medium tabular-nums text-blue-400 shrink-0">
                      {area.index}.
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-semibold text-white">
                        {area.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-zinc-400 sm:text-base">
                        {area.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
