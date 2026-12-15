import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { PROJECTS, PROJECT_CATEGORIES } from '../data/projectsData';
import ProjectPreviewFrame from '../components/ProjectPreviewFrame';

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filtered = useMemo(() => {
    if (selectedCategory === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 md:pt-14 lg:px-8">
      <div className="grid gap-6 border-b border-[var(--line)] pb-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <div className="font-mono-tech text-xs uppercase tracking-widest text-[#3F5940]">
            Примеры реализованных проектов · BASE · GRID
          </div>
          <h1 className="mt-3 font-display text-4xl font-bold text-[#16171A] sm:text-5xl">
            Проекты
          </h1>
        </div>
        <p className="text-sm leading-relaxed text-[#5C5A55] lg:col-span-4">
          Каждый пример можно открыть вживую или посмотреть разбор задачи и реализации. Первым идёт Relay.
        </p>
      </div>

      {/* Фильтры */}
      <div className="flex flex-wrap gap-2 border-b border-[var(--line)] py-5">
        {PROJECT_CATEGORIES.map((cat) => {
          const active = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`min-h-[38px] border px-4 font-mono-tech text-xs transition ${
                active
                  ? 'border-[#3F5940] bg-[#3F5940] font-semibold text-[#F7F5F0]'
                  : 'border-[var(--line)] bg-[#F7F5F0] text-[#16171A] hover:border-[#16171A]'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Список проектов */}
      <motion.div
        layout
        className="mt-10 divide-y divide-[var(--line)] border-t border-b border-[var(--line)]"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((project) => (
            <motion.article
              layout
              key={project.slug}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="group grid gap-6 py-8 lg:grid-cols-12 lg:items-center"
            >
              <div className="lg:col-span-4">
                <ProjectPreviewFrame project={project} compact />
              </div>

              <div className="lg:col-span-5">
                <div className="font-mono-tech text-xs font-semibold text-[#3F5940]">
                  № {project.order} · {project.categoryLabel} · {project.year}
                </div>
                <h2 className="mt-2 font-display text-2xl font-bold text-[#16171A] sm:text-3xl">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="transition-colors group-hover:text-[#3F5940]"
                  >
                    {project.title}
                  </Link>
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5C5A55]">
                  {project.summary}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="border border-[var(--line)] bg-[#F7F5F0] px-2.5 py-0.5 font-mono-tech text-[11px] text-[#16171A]/80"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3 lg:col-span-3 lg:justify-end">
                <Link
                  to={`/projects/${project.slug}`}
                  className="inline-flex min-h-[40px] items-center border border-[var(--line)] bg-[#F7F5F0] px-4 font-mono-tech text-xs uppercase tracking-wider text-[#16171A] transition hover:border-[#16171A]"
                >
                  Подробнее →
                </Link>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 bg-[#16171A] px-4 font-mono-tech text-xs uppercase tracking-wider text-[#F7F5F0] transition hover:bg-[#3F5940]"
                >
                  <span>Открыть</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}