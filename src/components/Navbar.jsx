import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const NAV_ITEMS = [
  { to: '/', label: 'Главная', end: true },
  { to: '/projects', label: 'Проекты' },
  { to: '/services', label: 'Услуги' },
  { to: '/contact', label: 'Контакты' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[#EFECE6]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          onClick={() => setOpen(false)}
          className="flex items-center gap-3 font-display text-base font-bold tracking-tight text-[#16171A]"
        >
          <span className="inline-block h-3.5 w-3.5 border border-[#16171A] bg-[#3F5940]" />
          <span>BASE · GRID</span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `font-mono-tech text-xs uppercase tracking-wider transition ${
                  isActive
                    ? 'font-semibold text-[#3F5940] underline underline-offset-8'
                    : 'text-[#16171A]/80 hover:text-[#16171A]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}

          <Link
            to="/contact"
            className="inline-flex min-h-[38px] items-center gap-1.5 bg-[#16171A] px-4 font-mono-tech text-xs font-medium uppercase tracking-wider text-[#F7F5F0] transition hover:bg-[#3F5940]"
          >
            <span>Обсудить задачу</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center border border-[var(--line)] bg-[#F7F5F0] text-[#16171A] md:hidden"
          aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-[var(--line)] bg-[#F7F5F0] px-4 py-5 md:hidden">
          <nav className="flex flex-col space-y-3">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `py-1.5 font-mono-tech text-xs uppercase tracking-wider ${
                    isActive ? 'font-semibold text-[#3F5940]' : 'text-[#16171A]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}

            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex min-h-[42px] items-center justify-center gap-1.5 bg-[#3F5940] px-4 font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#F7F5F0]"
            >
              <span>Обсудить задачу</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}