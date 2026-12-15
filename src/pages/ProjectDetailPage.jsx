import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, ArrowRight } from 'lucide-react';
import { PROJECTS, getRelatedProjects } from '../data/projectsData';
import ProjectPreviewFrame from '../components/ProjectPreviewFrame';

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const project = PROJECTS.find((p) => p.slug === slug) || PROJECTS[0];
  const related = getRelatedProjects(project.slug);

  return (
    <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 md:pt-14 lg:px-8">
      <Link
        to="/projects"
        className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-wider text-[#5C5A55] transition hover:text-[#16171A]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Назад ко всем проектам</span>
      </Link>

      {/* Заголовок проекта */}
      <div className="mt-6 grid gap-8 border-b border-[var(--line)] pb-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <div className="font-mono-tech text-xs uppercase tracking-widest text-[#3F5940]">
            Проект № {project.order} · {project.categoryLabel} · {project.year}
          </div>
          <h1 className="mt-3 font-display text-4xl font-bold text-[#16171A] sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#5C5A55]">
            {project.summary}
          </p>
        </div>

        <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
          <a
            href={project.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[42px] items-center gap-2 bg-[#16171A] px-5 font-mono-tech text-xs font-medium uppercase tracking-wider text-[#F7F5F0] transition hover:bg-[#3F5940]"
          >
            <span>Открыть сайт</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <Link
            to="/contact"
            state={{
              service: 'Разработка сайта',
              exampleProject: project.title,
            }}
            className="inline-flex min-h-[42px] items-center gap-2 bg-[#3F5940] px-5 font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#F7F5F0] transition hover:bg-[#324933]"
          >
            <span>Хочу похожий</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Превью проекта */}
      <div className="border-b border-[var(--line)] py-10">
        <ProjectPreviewFrame project={project} />
      </div>

      {/* Разбор: задача, решение, что сделано */}
      <div className="grid gap-10 border-b border-[var(--line)] py-12 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-7">
          <section>
            <h2 className="font-mono-tech text-xs uppercase tracking-widest text-[#5C5A55]">
              01 / Задача
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#16171A]">
              {project.challenge}
            </p>
          </section>

          <section>
            <h2 className="font-mono-tech text-xs uppercase tracking-widest text-[#5C5A55]">
              02 / Решение
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#16171A]">
              {project.solution}
            </p>
          </section>
        </div>

        <aside className="space-y-6 border border-[var(--line)] bg-[#F7F5F0] p-6 lg:col-span-5">
          <div>
            <h2 className="font-mono-tech text-xs uppercase tracking-widest text-[#3F5940]">
              Что реализовано
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#16171A]">
              {project.deliverables.map((item) => (
                <li key={item}>— {item}</li>
              ))}
            </ul>
          </div>

          <div className="border-t border-[var(--line)] pt-5">
            <div className="font-mono-tech text-xs uppercase tracking-widest text-[#5C5A55]">
              Стек и инструменты
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="border border-[var(--line)] bg-[#EFECE6] px-2.5 py-1 font-mono-tech text-xs text-[#16171A]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {/* Другие проекты */}
      <section className="pt-12">
        <div className="font-mono-tech text-xs uppercase tracking-widest text-[#5C5A55]">
          Ещё примеры из портфолио
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {related.map((rel) => (
            <div
              key={rel.slug}
              className="flex flex-col justify-between border border-[var(--line)] bg-[#F7F5F0] p-6"
            >
              <div>
                <div className="font-mono-tech text-xs text-[#3F5940]">
                  № {rel.order} · {rel.categoryLabel}
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold text-[#16171A]">
                  <Link to={`/projects/${rel.slug}`} className="hover:text-[#3F5940]">
                    {rel.title}
                  </Link>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5C5A55]">{rel.summary}</p>
              </div>
              <div className="mt-5">
                <Link
                  to={`/projects/${rel.slug}`}
                  className="font-mono-tech text-xs text-[#16171A] underline underline-offset-4 hover:text-[#3F5940]"
                >
                  Открыть разбор →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}