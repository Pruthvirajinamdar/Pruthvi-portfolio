import { useState } from 'react';
import { motion } from 'motion/react';
import { Code2, Database, GitBranch, Globe } from 'lucide-react';
import { SKILLS, SkillCategory } from '../data/portfolioData';

type FilterTab = 'All' | SkillCategory;

const FILTER_TABS: FilterTab[] = ['All', 'Languages', 'Web & Frontend', 'Database & Tooling'];

function getCategoryIcon(category: SkillCategory) {
  switch (category) {
    case 'Languages':
      return <Code2 className="h-4 w-4 text-blue-400" aria-hidden="true" />;
    case 'Web & Frontend':
      return <Globe className="h-4 w-4 text-blue-400" aria-hidden="true" />;
    case 'Database & Tooling':
      return <Database className="h-4 w-4 text-blue-400" aria-hidden="true" />;
  }
}

export default function SkillsSection() {
  const [activeTab, setActiveTab] = useState<FilterTab>('All');

  const filteredSkills =
    activeTab === 'All' ? SKILLS : SKILLS.filter((skill) => skill.category === activeTab);

  return (
    <section id="skills" className="border-b border-white/[0.07] py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-medium text-blue-400">Technical Skills</p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Core languages, frameworks, and tools.
            </h2>
          </div>

          {/* Interactive Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-white/[0.08] bg-[#0F1218] p-1 self-start md:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab)}
                  className={`min-h-[36px] rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#2563EB] text-white'
                      : 'text-zinc-400 hover:text-white hover:bg-white/[0.04]'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Skills Grid */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {filteredSkills.map((skill, index) => (
            <motion.article
              key={skill.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, delay: index * 0.03, ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#0F1218] p-5 transition-colors duration-150 hover:border-blue-500/40 hover:bg-[#131822]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-zinc-500">{skill.category}</span>
                  {skill.id === 'git' || skill.id === 'github' ? (
                    <GitBranch className="h-4 w-4 text-blue-400" aria-hidden="true" />
                  ) : (
                    getCategoryIcon(skill.category)
                  )}
                </div>

                <h3 className="mt-4 font-display text-xl font-semibold text-white">
                  {skill.name}
                </h3>
                <p className="mt-1 text-xs font-medium text-blue-400">{skill.focus}</p>
              </div>

              <p className="mt-4 border-t border-white/[0.06] pt-3.5 text-xs leading-relaxed text-zinc-400">
                {skill.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
