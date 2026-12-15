import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { PROJECTS } from '../data/projectsData';
import { CORE_SERVICE, ADDITIONAL_SERVICES, WORK_PROCESS } from '../data/servicesData';
import { RevealBlock, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';
import ProjectPreviewFrame from '../components/ProjectPreviewFrame';
import TaskConfigurator from '../components/TaskConfigurator';

export default function HomePage() {
  const featuredProjects = PROJECTS.slice(0, 3);

  return (
    <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 md:pt-14 lg:px-8">
      {/* Главный блок */}
      <section className="grid gap-8 border-b border-[var(--line)] pb-14 lg:grid-cols-12 lg:items-end">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-8"
        >
          <div className="font-mono-tech text-xs uppercase tracking-widest text-[#3F5940]">
            BASE · GRID — разработка сайтов и рабочих инструментов
          </div>
          <h1 className="mt-4 font-display text-4xl font-bold leading-[1.06] text-[#16171A] sm:text-5xl lg:text-6xl">
            Сайты, боты и инструменты под понятную задачу бизнеса
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-4"
        >
          <p className="text-sm leading-relaxed text-[#5C5A55] sm:text-base">
            Делаем аккуратные сайты с продуманной структурой, а также подключаем Telegram-ботов для заявок, карточки для маркетплейсов и интерактивные калькуляторы.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/contact"
              className="group inline-flex min-h-[42px] items-center gap-2 bg-[#3F5940] px-5 font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#F7F5F0] transition hover:bg-[#324933]"
            >
              <span>Обсудить проект</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
            <Link
              to="/projects"
              className="inline-flex min-h-[42px] items-center border border-[var(--line)] bg-[#F7F5F0] px-5 font-mono-tech text-xs uppercase tracking-wider text-[#16171A] transition hover:border-[#16171A]"
            >
              Все примеры
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Избранные примеры */}
      <section className="border-b border-[var(--line)] py-14">
        <RevealBlock className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="font-mono-tech text-xs uppercase tracking-widest text-[#5C5A55]">
              01 / Примеры работ
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#16171A]">
              Живые проекты для оценки уровня
            </h2>
          </div>
          <Link
            to="/projects"
            className="group inline-flex items-center gap-1 font-mono-tech text-xs uppercase tracking-wider text-[#3F5940] hover:underline"
          >
            <span>Смотреть все 5 проектов</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </RevealBlock>

        <StaggerGrid className="mt-8 grid gap-6 md:grid-cols-3">
          {featuredProjects.map((project) => (
            <StaggerItem key={project.slug} className="flex">
              <article className="group flex w-full flex-col justify-between border border-[var(--line)] bg-[#F7F5F0] p-6 transition-colors duration-200 hover:border-[#16171A]">
                <div>
                  <div className="flex items-center justify-between border-b border-[var(--line)] pb-3 font-mono-tech text-xs text-[#5C5A55]">
                    <span className="font-semibold text-[#3F5940]">{project.order}</span>
                    <span>{project.categoryLabel}</span>
                  </div>

                  <div className="mt-4">
                    <ProjectPreviewFrame project={project} compact />
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-bold text-[#16171A]">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="transition-colors group-hover:text-[#3F5940]"
                    >
                      {project.title}
                    </Link>
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#5C5A55]">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[var(--line)] pt-4 font-mono-tech text-xs">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="text-[#16171A] transition-colors hover:text-[#3F5940]"
                  >
                    Разбор →
                  </Link>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[#3F5940] hover:underline"
                  >
                    <span>Открыть сайт</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>

      {/* Услуги: ядро + 3 направления */}
      <section className="border-b border-[var(--line)] py-14">
        <RevealBlock>
          <div className="font-mono-tech text-xs uppercase tracking-widest text-[#5C5A55]">
            02 / Что делаем
          </div>
          <h2 className="mt-2 font-display text-3xl font-bold text-[#16171A]">
            Сайты как основа и смежные задачи под ключ
          </h2>
        </RevealBlock>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <RevealBlock className="border border-[#16171A] bg-[#16171A] p-7 text-[#F7F5F0] lg:col-span-5">
            <div className="flex flex-wrap items-center gap-2 font-mono-tech text-xs uppercase tracking-widest text-[#9FC2A1]">
              <span>{CORE_SERVICE.badge}</span>
              <span>·</span>
              <span>{CORE_SERVICE.timeline}</span>
            </div>
            <h3 className="mt-3 font-display text-2xl font-bold">{CORE_SERVICE.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-[#F7F5F0]/80">
              {CORE_SERVICE.description}
            </p>
            <ul className="mt-5 space-y-2 border-t border-[var(--line-light)] pt-4 text-sm text-[#F7F5F0]/90">
              {CORE_SERVICE.formats.map((fmt) => (
                <li key={fmt}>— {fmt}</li>
              ))}
            </ul>
            <Link
              to="/services"
              className="group mt-6 inline-flex min-h-[40px] items-center gap-1.5 bg-[#3F5940] px-4 font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#F7F5F0] transition hover:bg-[#4c6b4d]"
            >
              <span>Подробнее об услугах</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </RevealBlock>

          <StaggerGrid className="grid gap-4 lg:col-span-7">
            {ADDITIONAL_SERVICES.map((srv) => (
              <StaggerItem key={srv.id}>
                <div className="border border-[var(--line)] bg-[#F7F5F0] p-6 transition-colors duration-200 hover:border-[#16171A]">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-mono-tech text-xs font-semibold text-[#3F5940]">
                      {srv.number} · {srv.timeline}
                    </span>
                    <h3 className="font-display text-xl font-bold text-[#16171A]">
                      {srv.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#5C5A55]">
                    {srv.shortDesc}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Живой мини-интерактив */}
      <section className="border-b border-[var(--line)] py-14">
        <RevealBlock>
          <div className="mb-6 font-mono-tech text-xs uppercase tracking-widest text-[#5C5A55]">
            03 / Быстрый расчёт формата
          </div>
          <TaskConfigurator />
        </RevealBlock>
      </section>

      {/* Как выстроена работа */}
      <section className="py-14">
        <RevealBlock>
          <div className="font-mono-tech text-xs uppercase tracking-widest text-[#5C5A55]">
            04 / Процесс
          </div>
          <h2 className="mt-2 font-display text-3xl font-bold text-[#16171A]">
            Четыре понятных шага от задачи до запуска
          </h2>
        </RevealBlock>

        <StaggerGrid className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WORK_PROCESS.map((item) => (
            <StaggerItem key={item.step}>
              <div className="h-full border-t-2 border-[#3F5940] bg-[#F7F5F0] p-5 transition-colors duration-200 hover:bg-[#F3F0E9]">
                <div className="font-mono-tech text-xs font-semibold text-[#3F5940]">
                  {item.step}
                </div>
                <h3 className="mt-2 font-display text-lg font-bold text-[#16171A]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5C5A55]">{item.text}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>
    </div>
  );
}