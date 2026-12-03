import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Layers } from 'lucide-react';
import { PROJECTS, ProjectCategory, ProjectItem } from '../data/portfolioData';
import ProjectModal from './ProjectModal';

type ProjectFilter = 'All' | ProjectCategory;

const PROJECT_FILTERS: ProjectFilter[] = ['All', 'Full-Stack', 'Frontend', 'Database Systems'];

export default function ProjectsSection() {
  const [filter, setFilter] = useState<ProjectFilter>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleProjects =
    filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section id="projects" className="border-b border-white/[0.07] py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-medium text-blue-400">Selected Projects</p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Engineered applications &amp; database systems.
            </h2>
          </div>

          {/* Interactive Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-white/[0.08] bg-[#0F1218] p-1 self-start md:self-auto"
          >
            {PROJECT_FILTERS.map((tab) => {
              const isActive = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(tab)}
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

        {/* 2x2 Project Card Showcase */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {visibleProjects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0F1218] transition-colors duration-200 hover:border-blue-500/40"
            >
              {/* 4:3 Image Container with Measured Scrim and Zero-Broken-Image Fallback */}
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                className="relative aspect-[4/3] w-full overflow-hidden bg-[#0B0E14] text-left cursor-pointer focus-visible:outline-none"
                aria-label={`Inspect ${project.title} details`}
              >
                {!failedImages[project.id] ? (
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => handleImageError(project.id)}
                    className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#131926] to-[#0B0E14] p-6 text-center">
                    <Layers className="h-8 w-8 text-blue-400" aria-hidden="true" />
                    <p className="mt-3 font-display text-lg font-medium text-white">
                      {project.title}
                    </p>
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F1218]/85 via-transparent to-transparent"
                />
              </button>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  {/* Clean Unboxed Metadata */}
                  <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                    <span className="font-mono tabular-nums text-blue-400">{project.index}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{project.year}</span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-white">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-[0.9375rem]">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between gap-4 border-t border-white/[0.07] pt-5">
                  <p className="truncate text-xs font-medium text-zinc-400">
                    {project.stack.join(' · ')}
                  </p>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Inspect Project</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
