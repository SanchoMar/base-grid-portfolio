import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function ProjectPreviewFrame({ project, compact = false }) {
  const [imgError, setImgError] = useState(false);

  const cleanHost = project.url
    .replace(/^https?:\/\//, '')
    .replace(/\/$/, '');

  const showCustomEditorialCard =
    imgError || !project.previewImage || project.slug === 'buro-04';

  return (
    <div className="overflow-hidden border border-[var(--line)] bg-[#EFECE6]">
      <div className="flex items-center justify-between gap-2 border-b border-[var(--line)] bg-[#E7E3DC] px-3 py-2 font-mono-tech text-[11px] text-[#5C5A55]">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 bg-[#16171A]/35" />
          <span className="h-2 w-2 bg-[#3F5940]" />
        </div>
        <span className="truncate">{cleanHost}</span>
        <a
          href={project.url}
          target="_blank"
          rel="noreferrer"
          title={`Открыть ${project.title}`}
          className="inline-flex items-center gap-0.5 text-[#3F5940] hover:underline"
        >
          <span>Сайт</span>
          <ArrowUpRight className="h-3 w-3" />
        </a>
      </div>

      <div
        className={`relative w-full overflow-hidden bg-[#F7F5F0] ${
          compact ? 'aspect-[16/10]' : 'aspect-[16/9]'
        }`}
      >
        {!showCustomEditorialCard ? (
          <img
            src={project.previewImage}
            alt={`Скриншот сайта ${project.title}`}
            onError={() => setImgError(true)}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full w-full flex-col justify-between bg-[#F7F5F0] p-5 sm:p-6">
            <div className="flex items-center justify-between border-b border-[var(--line)] pb-2.5 font-mono-tech text-[11px] text-[#5C5A55]">
              <span className="font-semibold text-[#3F5940]">
                ЛИСТ № {project.order}
              </span>
              <span>{project.categoryLabel}</span>
            </div>

            <div className="my-auto py-3">
              <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#5C5A55]">
                СТРУКТУРА И СЕТКА · ПРЕДПРОСМОТР
              </div>
              <div className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#16171A] sm:text-3xl">
                {project.title}
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2">
                <div className="h-1.5 bg-[#16171A]" />
                <div className="h-1.5 bg-[#3F5940]" />
                <div className="h-1.5 bg-[#16171A]/20" />
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-[var(--line)] pt-2.5 font-mono-tech text-[11px] text-[#5C5A55]">
              <span>{project.year}</span>
              <span className="text-[#3F5940]">BASE · GRID</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}