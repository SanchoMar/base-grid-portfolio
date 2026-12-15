import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-[var(--line)] bg-[#F7F5F0]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="font-mono-tech text-xs uppercase tracking-widest text-[#3F5940]">
              BASE · GRID — Сайты и рабочие инструменты
            </div>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#5C5A55]">
              Собираем сайты под задачу клиента, Telegram-боты для заявок, карточки для маркетплейсов и интерактивные калькуляторы.
            </p>
          </div>

          <div className="md:col-span-3">
            <div className="font-mono-tech text-xs uppercase tracking-widest text-[#5C5A55]">
              Разделы
            </div>
            <ul className="mt-3 space-y-2 text-sm text-[#16171A]">
              <li>
                <Link to="/projects" className="hover:text-[#3F5940]">
                  Проекты (5 примеров)
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[#3F5940]">
                  Услуги и сроки
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#3F5940]">
                  Оставить заявку
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <div className="font-mono-tech text-xs uppercase tracking-widest text-[#5C5A55]">
              Прямая связь
            </div>
            <div className="mt-3 space-y-2 font-mono-tech text-xs text-[#16171A]">
              <div>
                Telegram:{' '}
                <a
                  href="https://t.me/Sancho_Mar"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#3F5940] underline underline-offset-4"
                >
                  @Sancho_Mar
                </a>
              </div>
              <div>
                Телефон:{' '}
                <a
                  href="tel:+77477402023"
                  className="text-[#3F5940] underline underline-offset-4"
                >
                  +7 747 740 20 23
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-[var(--line)] pt-6 font-mono-tech text-xs text-[#5C5A55] sm:flex-row">
          <span>© {new Date().getFullYear()} BASE · GRID</span>
          <span>Сайты · Telegram-боты · Маркетплейсы · Интерактив</span>
        </div>
      </div>
    </footer>
  );
}