import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { CheckCircle2, AlertCircle, Send } from 'lucide-react';
import { PROJECTS } from '../data/projectsData';

const SERVICE_OPTIONS = [
  'Разработка сайта',
  'Telegram-бот / автоматизация заявок',
  'Карточки для маркетплейсов',
  'Интерактивный калькулятор / квиз / мини-инструмент',
];

export default function ContactPage() {
  const location = useLocation();
  const state = location.state || {};

  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [service, setService] = useState(
    SERVICE_OPTIONS.includes(state.service) ? state.service : SERVICE_OPTIONS[0]
  );
  const [exampleProject, setExampleProject] = useState(state.exampleProject || '');
  const [message, setMessage] = useState(state.prefillMessage || '');

  const [status, setStatus] = useState('idle');
  const [errorText, setErrorText] = useState('');

  useEffect(() => {
    if (state.service && SERVICE_OPTIONS.includes(state.service)) {
      setService(state.service);
    }
    if (state.exampleProject) {
      setExampleProject(state.exampleProject);
    }
    if (state.prefillMessage) {
      setMessage(state.prefillMessage);
    }
  }, [state.service, state.exampleProject, state.prefillMessage]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim() || !message.trim()) {
      setStatus('error');
      setErrorText('Заполните имя, контакт для связи и коротко опишите задачу.');
      return;
    }

    setStatus('submitting');
    setErrorText('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          contact: contact.trim(),
          service,
          exampleProject,
          message: message.trim(),
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok || !data.ok) {
        setStatus('error');
        setErrorText(
          data.error ||
            'Не удалось отправить заявку через форму. Напишите напрямую в Telegram @Sancho_Mar.'
        );
        return;
      }

      setStatus('success');
      setName('');
      setContact('');
      setMessage('');
    } catch {
      setStatus('error');
      setErrorText(
        'Ошибка сети при отправке. Можно написать напрямую в Telegram @Sancho_Mar или позвонить по номеру +7 747 740 20 23.'
      );
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 md:pt-14 lg:px-8">
      <div className="grid gap-6 border-b border-[var(--line)] pb-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <div className="font-mono-tech text-xs uppercase tracking-widest text-[#3F5940]">
            Заявка и связь · BASE · GRID
          </div>
          <h1 className="mt-3 font-display text-4xl font-bold text-[#16171A] sm:text-5xl">
            Обсудить задачу
          </h1>
        </div>
        <p className="text-sm leading-relaxed text-[#5C5A55] lg:col-span-4">
          Напишите, какой сайт, бот, карточки или интерактивный инструмент нужен. Заявка придёт напрямую в Telegram.
        </p>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          {status === 'success' ? (
            <div className="border border-[#3F5940] bg-[#F7F5F0] p-7">
              <div className="flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#3F5940]">
                <CheckCircle2 className="h-4 w-4" />
                <span>Заявка отправлена</span>
              </div>
              <h2 className="mt-3 font-display text-2xl font-bold text-[#16171A]">
                Сообщение ушло в Telegram
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#5C5A55]">
                Посмотрю задачу и отвечу по указанному контакту. Если нужно уточнить что-то срочно — пишите сразу в{' '}
                <a
                  href="https://t.me/Sancho_Mar"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#3F5940] underline"
                >
                  @Sancho_Mar
                </a>
                .
              </p>
              <button
                type="button"
                onClick={() => setStatus('idle')}
                className="mt-6 min-h-[40px] bg-[#16171A] px-5 font-mono-tech text-xs uppercase tracking-wider text-[#F7F5F0] hover:bg-[#3F5940]"
              >
                Отправить ещё одну заявку
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="space-y-6 border border-[var(--line)] bg-[#F7F5F0] p-6 sm:p-8"
            >
              {status === 'error' && (
                <div className="flex items-start gap-2.5 border border-red-700/40 bg-red-50/80 p-4 text-sm text-red-900">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" />
                  <span>{errorText}</span>
                </div>
              )}

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="client-name"
                    className="block font-mono-tech text-xs uppercase text-[#5C5A55]"
                  >
                    Ваше имя *
                  </label>
                  <input
                    id="client-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Например, Тимур"
                    className="mt-2 min-h-[44px] w-full border border-[var(--line)] bg-[#EFECE6] px-4 text-sm text-[#16171A] placeholder:text-[#5C5A55]/60 focus:border-[#3F5940] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="client-contact"
                    className="block font-mono-tech text-xs uppercase text-[#5C5A55]"
                  >
                    Telegram, телефон или почта *
                  </label>
                  <input
                    id="client-contact"
                    type="text"
                    required
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="@username или +7 701 ..."
                    className="mt-2 min-h-[44px] w-full border border-[var(--line)] bg-[#EFECE6] px-4 text-sm text-[#16171A] placeholder:text-[#5C5A55]/60 focus:border-[#3F5940] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="client-service"
                    className="block font-mono-tech text-xs uppercase text-[#5C5A55]"
                  >
                    Направление
                  </label>
                  <select
                    id="client-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="mt-2 min-h-[44px] w-full border border-[var(--line)] bg-[#EFECE6] px-4 text-sm text-[#16171A] focus:border-[#3F5940] focus:outline-none"
                  >
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="client-example"
                    className="block font-mono-tech text-xs uppercase text-[#5C5A55]"
                  >
                    Ориентир из примеров (по желанию)
                  </label>
                  <select
                    id="client-example"
                    value={exampleProject}
                    onChange={(e) => setExampleProject(e.target.value)}
                    className="mt-2 min-h-[44px] w-full border border-[var(--line)] bg-[#EFECE6] px-4 text-sm text-[#16171A] focus:border-[#3F5940] focus:outline-none"
                  >
                    <option value="">Не выбрано</option>
                    {PROJECTS.map((p) => (
                      <option key={p.slug} value={p.title}>
                        {p.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="client-message"
                  className="block font-mono-tech text-xs uppercase text-[#5C5A55]"
                >
                  Кратко опишите задачу *
                </label>
                <textarea
                  id="client-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Что нужно сделать, для какой ниши/продукта и какие сроки ориентировочно важны..."
                  className="mt-2 w-full border border-[var(--line)] bg-[#EFECE6] p-4 text-sm text-[#16171A] placeholder:text-[#5C5A55]/60 focus:border-[#3F5940] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="inline-flex min-h-[44px] items-center gap-2 bg-[#3F5940] px-6 font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#F7F5F0] transition hover:bg-[#324933] disabled:opacity-60"
              >
                <Send className="h-3.5 w-3.5" />
                <span>{status === 'submitting' ? 'Отправляем...' : 'Отправить заявку'}</span>
              </button>
            </form>
          )}
        </div>

        <aside className="space-y-6 lg:col-span-5">
          <div className="border border-[var(--line)] bg-[#F7F5F0] p-6">
            <div className="font-mono-tech text-xs uppercase tracking-widest text-[#3F5940]">
              Напрямую без формы
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#16171A]">
              Контакты для связи
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#5C5A55]">
              Если удобнее сразу написать или позвонить — используйте прямые ссылки ниже.
            </p>

            <div className="mt-5 space-y-3 border-t border-[var(--line)] pt-5 font-mono-tech text-xs">
              <div>
                <div className="text-[#5C5A55]">Telegram</div>
                <a
                  href="https://t.me/Sancho_Mar"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1 inline-block text-sm font-semibold text-[#3F5940] underline underline-offset-4"
                >
                  @Sancho_Mar
                </a>
              </div>

              <div className="pt-2">
                <div className="text-[#5C5A55]">Телефон</div>
                <a
                  href="tel:+77477402023"
                  className="mt-1 inline-block text-sm font-semibold text-[#16171A] hover:text-[#3F5940]"
                >
                  +7 747 740 20 23
                </a>
              </div>
            </div>
          </div>

          <div className="border border-[var(--line)] bg-[#F7F5F0] p-6">
            <div className="font-mono-tech text-xs uppercase tracking-widest text-[#5C5A55]">
              Что помогает быстрее начать
            </div>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#5C5A55]">
              <li>— Ссылка на текущий сайт, соцсети или магазин (если есть)</li>
              <li>— Пример из портфолио, который близок по подаче или логике</li>
              <li>— Главная цель: заявки, продажи, запись или удобный расчёт</li>
              <li>— Сроки на сайте ориентировочные: точное время назовём после обсуждения деталей</li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}