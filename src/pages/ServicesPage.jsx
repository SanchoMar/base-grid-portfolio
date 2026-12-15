import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import {
  CORE_SERVICE,
  ADDITIONAL_SERVICES,
  WORK_PROCESS,
  FAQ_ITEMS,
} from '../data/servicesData';
import TaskConfigurator from '../components/TaskConfigurator';
import { RevealBlock, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 md:pt-14 lg:px-8">
      <div className="grid gap-6 border-b border-[var(--line)] pb-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <div className="font-mono-tech text-xs uppercase tracking-widest text-[#3F5940]">
            Направления работы · BASE · GRID
          </div>
          <h1 className="mt-3 font-display text-4xl font-bold text-[#16171A] sm:text-5xl">
            Услуги и ориентиры по срокам
          </h1>
        </div>
        <p className="text-sm leading-relaxed text-[#5C5A55] lg:col-span-4">
          Основной фокус — разработка сайтов. Дополнительно делаем Telegram-ботов под заявки, карточки для маркетплейсов и интерактивные калькуляторы.
        </p>
      </div>

      {/* Основная услуга */}
      <section className="border-b border-[var(--line)] py-12">
        <RevealBlock className="grid gap-8 border border-[#16171A] bg-[#16171A] p-7 text-[#F7F5F0] lg:grid-cols-12 lg:p-9">
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-3 font-mono-tech text-xs uppercase tracking-widest text-[#9FC2A1]">
              <span>{CORE_SERVICE.badge}</span>
              <span>·</span>
              <span>{CORE_SERVICE.timeline}</span>
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold">{CORE_SERVICE.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#F7F5F0]/85">
              {CORE_SERVICE.subtitle}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#F7F5F0]/75">
              {CORE_SERVICE.description}
            </p>
            <Link
              to="/contact"
              state={{ service: CORE_SERVICE.title }}
              className="group mt-6 inline-flex min-h-[42px] items-center gap-2 bg-[#3F5940] px-5 font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#F7F5F0] hover:bg-[#4c6b4d]"
            >
              <span>Заказать сайт</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid gap-6 border-t border-[var(--line-light)] pt-6 sm:grid-cols-2 lg:col-span-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            <div>
              <div className="font-mono-tech text-xs uppercase text-[#9FC2A1]">Форматы</div>
              <ul className="mt-3 space-y-2.5 text-sm text-[#F7F5F0]/90">
                {CORE_SERVICE.formats.map((item) => (
                  <li key={item}>— {item}</li>
                ))}
              </ul>
            </div>

            <div>
              <div className="font-mono-tech text-xs uppercase text-[#9FC2A1]">Что входит</div>
              <ul className="mt-3 space-y-2.5 text-sm text-[#F7F5F0]/90">
                {CORE_SERVICE.deliverables.map((item) => (
                  <li key={item}>— {item}</li>
                ))}
              </ul>
            </div>
          </div>
        </RevealBlock>
      </section>

      {/* Дополнительные услуги */}
      <section className="border-b border-[var(--line)] py-12">
        <RevealBlock>
          <div className="font-mono-tech text-xs uppercase tracking-widest text-[#5C5A55]">
            Дополнительные услуги
          </div>
          <h2 className="mt-2 font-display text-3xl font-bold text-[#16171A]">
            Что ещё можно подключить под задачу
          </h2>
        </RevealBlock>

        <StaggerGrid className="mt-8 grid gap-6 lg:grid-cols-3">
          {ADDITIONAL_SERVICES.map((srv) => (
            <StaggerItem key={srv.id} className="flex">
              <div className="flex w-full flex-col justify-between border border-[var(--line)] bg-[#F7F5F0] p-6 transition-colors hover:border-[#16171A]">
                <div>
                  <div className="flex items-center justify-between font-mono-tech text-xs">
                    <span className="font-semibold text-[#3F5940]">{srv.number}</span>
                    <span className="text-[#5C5A55]">{srv.timeline}</span>
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-bold text-[#16171A]">
                    {srv.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5C5A55]">{srv.shortDesc}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#16171A]/85">{srv.details}</p>

                  <ul className="mt-5 space-y-2 border-t border-[var(--line)] pt-4 text-xs leading-relaxed text-[#5C5A55]">
                    {srv.deliverables.map((d) => (
                      <li key={d}>— {d}</li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-2">
                  <Link
                    to="/contact"
                    state={{ service: srv.title }}
                    className="group inline-flex min-h-[38px] items-center gap-1.5 border border-[var(--line)] bg-[#EFECE6] px-4 font-mono-tech text-xs uppercase tracking-wider text-[#16171A] hover:border-[#3F5940] hover:text-[#3F5940]"
                  >
                    <span>Обсудить формат</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>

      {/* Интерактивный конструктор */}
      <section className="border-b border-[var(--line)] py-12">
        <RevealBlock>
          <TaskConfigurator />
        </RevealBlock>
      </section>

      {/* Этапы */}
      <section className="border-b border-[var(--line)] py-12">
        <h2 className="font-display text-2xl font-bold text-[#16171A]">Как проходит работа</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WORK_PROCESS.map((w) => (
            <div key={w.step} className="border border-[var(--line)] bg-[#F7F5F0] p-5">
              <div className="font-mono-tech text-xs font-semibold text-[#3F5940]">{w.step}</div>
              <h3 className="mt-2 font-display text-lg font-bold text-[#16171A]">{w.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5C5A55]">{w.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Частые вопросы */}
      <section className="pt-12">
        <div className="font-mono-tech text-xs uppercase tracking-widest text-[#5C5A55]">
          Частые вопросы
        </div>
        <h2 className="mt-2 font-display text-2xl font-bold text-[#16171A]">
          Формат старта, правки и передача результата
        </h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {FAQ_ITEMS.map((faq) => (
            <div key={faq.question} className="border border-[var(--line)] bg-[#F7F5F0] p-6">
              <h3 className="font-display text-lg font-bold text-[#16171A]">{faq.question}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#5C5A55]">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}