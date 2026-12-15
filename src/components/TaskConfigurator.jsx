import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, RotateCcw } from 'lucide-react';
import {
  CONFIGURATOR_BASE_OPTIONS,
  CONFIGURATOR_ADDONS,
  TIMELINE_NOTE,
} from '../data/servicesData';

export default function TaskConfigurator() {
  const [selectedBaseId, setSelectedBaseId] = useState(CONFIGURATOR_BASE_OPTIONS[0].id);
  const [selectedAddons, setSelectedAddons] = useState(['addon-bot']);

  const toggleAddon = (id) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const resetAll = () => {
    setSelectedBaseId(CONFIGURATOR_BASE_OPTIONS[0].id);
    setSelectedAddons([]);
  };

  const summary = useMemo(() => {
    const base =
      CONFIGURATOR_BASE_OPTIONS.find((item) => item.id === selectedBaseId) ||
      CONFIGURATOR_BASE_OPTIONS[0];
    const activeAddons = CONFIGURATOR_ADDONS.filter((addon) =>
      selectedAddons.includes(addon.id)
    );

    const minDays =
      base.minDays + activeAddons.reduce((acc, item) => acc + item.minDays, 0);
    const maxDays =
      base.maxDays + activeAddons.reduce((acc, item) => acc + item.maxDays, 0);

    const isEmpty = base.id === 'standalone-module' && activeAddons.length === 0;

    const artifacts = [
      ...(base.id !== 'standalone-module' ? base.artifacts : []),
      ...activeAddons.map((a) => a.artifact),
    ];

    const resolvedService =
      base.id !== 'standalone-module'
        ? base.serviceName
        : activeAddons[0]?.serviceName || 'Разработка сайта';

    const prefillLines = [
      `Собранная конфигурация: ${base.label}`,
      activeAddons.length > 0
        ? `Дополнительно: ${activeAddons.map((a) => a.label).join(', ')}`
        : 'Дополнительно: без дополнительных модулей',
      !isEmpty ? `Ориентир по срокам: ${minDays}–${maxDays} раб. дней` : '',
      '',
      'Детали задачи: ',
    ].filter((line, idx, arr) => !(line === '' && arr[idx - 1] === ''));

    return {
      base,
      activeAddons,
      minDays,
      maxDays,
      isEmpty,
      artifacts,
      resolvedService,
      prefillText: prefillLines.join('\n'),
    };
  }, [selectedBaseId, selectedAddons]);

  return (
    <div className="border border-[var(--line)] bg-[#F7F5F0] p-6 sm:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[var(--line)] pb-5">
        <div>
          <div className="font-mono-tech text-xs uppercase tracking-widest text-[#3F5940]">
            Интерактивный подборщик
          </div>
          <h3 className="mt-1.5 font-display text-2xl font-bold text-[#16171A]">
            Соберите формат задачи и посмотрите ориентир по срокам
          </h3>
        </div>
        <button
          type="button"
          onClick={resetAll}
          className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[#5C5A55] transition hover:text-[#16171A]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Сбросить выбор</span>
        </button>
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <div>
            <div className="font-mono-tech text-xs uppercase tracking-wider text-[#5C5A55]">
              1. Основа проекта
            </div>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              {CONFIGURATOR_BASE_OPTIONS.map((opt) => {
                const active = selectedBaseId === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSelectedBaseId(opt.id)}
                    className={`flex flex-col justify-between border p-4 text-left transition ${
                      active
                        ? 'border-[#3F5940] bg-[#EFECE6]'
                        : 'border-[var(--line)] bg-[#F7F5F0] hover:border-[#16171A]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-sm font-bold text-[#16171A]">
                          {opt.label}
                        </span>
                        <span
                          className={`flex h-4 w-4 shrink-0 items-center justify-center border ${
                            active
                              ? 'border-[#3F5940] bg-[#3F5940] text-[#F7F5F0]'
                              : 'border-[var(--line)]'
                          }`}
                        >
                          {active && <Check className="h-3 w-3" />}
                        </span>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-[#5C5A55]">
                        {opt.desc}
                      </p>
                    </div>
                    {opt.maxDays > 0 && (
                      <div className="mt-3 font-mono-tech text-[11px] text-[#3F5940]">
                        {opt.minDays}–{opt.maxDays} раб. дней
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <div className="font-mono-tech text-xs uppercase tracking-wider text-[#5C5A55]">
              2. Дополнительные модули (можно выбрать несколько)
            </div>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              {CONFIGURATOR_ADDONS.map((addon) => {
                const checked = selectedAddons.includes(addon.id);
                return (
                  <button
                    key={addon.id}
                    type="button"
                    onClick={() => toggleAddon(addon.id)}
                    className={`flex flex-col justify-between border p-4 text-left transition ${
                      checked
                        ? 'border-[#3F5940] bg-[#EFECE6]'
                        : 'border-[var(--line)] bg-[#F7F5F0] hover:border-[#16171A]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-sm font-bold text-[#16171A]">
                          {addon.label}
                        </span>
                        <span
                          className={`flex h-4 w-4 shrink-0 items-center justify-center border ${
                            checked
                              ? 'border-[#3F5940] bg-[#3F5940] text-[#F7F5F0]'
                              : 'border-[var(--line)]'
                          }`}
                        >
                          {checked && <Check className="h-3 w-3" />}
                        </span>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-[#5C5A55]">
                        {addon.desc}
                      </p>
                    </div>
                    <div className="mt-3 font-mono-tech text-[11px] text-[#3F5940]">
                      +{addon.minDays}–{addon.maxDays} раб. дня
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between border border-[#16171A] bg-[#16171A] p-6 text-[#F7F5F0] lg:col-span-5">
          <div>
            <div className="font-mono-tech text-xs uppercase tracking-widest text-[#9FC2A1]">
              Итоговый ориентир
            </div>

            {summary.isEmpty ? (
              <p className="mt-4 text-sm leading-relaxed text-[#F7F5F0]/80">
                Выберите хотя бы один модуль слева, чтобы увидеть расчёт сроков и состав работ.
              </p>
            ) : (
              <>
                <div className="mt-4 border-b border-[var(--line-light)] pb-4">
                  <div className="font-mono-tech text-xs text-[#F7F5F0]/65">
                    Ориентировочный срок сборки
                  </div>
                  <div className="mt-1 font-display text-3xl font-bold text-[#F7F5F0]">
                    {summary.minDays}–{summary.maxDays} рабочих дней
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#F7F5F0]/70">
                    {TIMELINE_NOTE}
                  </p>
                </div>

                <div className="mt-4">
                  <div className="font-mono-tech text-xs text-[#F7F5F0]/65">
                    Что войдёт в результат:
                  </div>
                  <ul className="mt-2.5 space-y-2 text-sm text-[#F7F5F0]/90">
                    {summary.artifacts.map((art) => (
                      <li key={art}>— {art}</li>
                    ))}
                  </ul>
                </div>
              </>
            )}
          </div>

          <div className="mt-6 pt-4">
            <Link
              to="/contact"
              state={{
                service: summary.resolvedService,
                prefillMessage: summary.isEmpty ? '' : summary.prefillText,
              }}
              className="group inline-flex min-h-[44px] w-full items-center justify-center gap-2 bg-[#3F5940] px-5 font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#F7F5F0] transition hover:bg-[#4c6b4d]"
            >
              <span>Перенести в заявку</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}