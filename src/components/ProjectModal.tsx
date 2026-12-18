import { useEffect, useState } from 'react';
import { X, CheckCircle2, Layers, Briefcase, Sparkles } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  isDark: boolean;
}

export function ProjectModal({ project, onClose, isDark }: ProjectModalProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  if (!project) return null;

  const slides = [
    { src: project.coverImage, caption: `${project.title} — 스튜디오 프리뷰` },
    ...project.galleryImages,
  ];
  const currentSlide = slides[activeIndex] ?? slides[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 sm:p-6 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
        className={`relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border shadow-2xl ${
          isDark
            ? 'border-zinc-800 bg-zinc-950 text-zinc-100'
            : 'border-zinc-200 bg-white text-zinc-900'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div
          className={`flex items-center justify-between border-b px-5 py-4 sm:px-7 ${
            isDark ? 'border-zinc-800/80' : 'border-zinc-200'
          }`}
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-indigo-500/15 px-3 py-1 font-mono text-xs font-medium text-indigo-400">
              {project.categoryLabel}
            </span>
            {project.badge && (
              <span
                className={`rounded-full px-3 py-1 text-xs font-medium ${
                  isDark ? 'bg-zinc-800 text-zinc-300' : 'bg-zinc-100 text-zinc-700'
                }`}
              >
                {project.badge}
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            aria-label="닫기"
            className={`rounded-full p-2 transition ${
              isDark
                ? 'text-zinc-400 hover:bg-zinc-800 hover:text-white'
                : 'text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900'
            }`}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="overflow-y-auto p-5 sm:p-7">
          {/* Header */}
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{project.title}</h2>
          <p className={`mt-1.5 text-sm sm:text-base ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
            {project.subtitle}
          </p>

          {/* Main Gallery Viewer */}
          <div className="mt-5">
            <div
              className={`relative flex h-[42vh] min-h-[260px] max-h-[460px] w-full items-center justify-center overflow-hidden rounded-2xl border ${
                isDark ? 'border-zinc-800 bg-zinc-900' : 'border-zinc-200 bg-zinc-100'
              }`}
            >
              <img
                src={currentSlide.src}
                alt={currentSlide.caption}
                className="h-full w-full object-contain"
              />
            </div>

            <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className={`text-xs ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>
                {currentSlide.caption}
              </p>

              {slides.length > 1 && (
                <div className="flex items-center gap-2">
                  {slides.map((slide, idx) => (
                    <button
                      key={slide.src + idx}
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`${idx + 1}번째 이미지 보기: ${slide.caption}`}
                      className={`h-11 w-16 overflow-hidden rounded-lg border-2 transition ${
                        activeIndex === idx
                          ? 'border-indigo-500 ring-2 ring-indigo-500/30'
                          : isDark
                            ? 'border-zinc-800 opacity-60 hover:opacity-100'
                            : 'border-zinc-200 opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img src={slide.src} alt="" className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Meta grid */}
          <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div
              className={`rounded-2xl border p-4 ${
                isDark ? 'border-zinc-800/90 bg-zinc-900/50' : 'border-zinc-200 bg-zinc-50'
              }`}
            >
              <div className="flex items-center gap-2 text-xs font-medium text-zinc-400">
                <Briefcase className="h-3.5 w-3.5 text-indigo-400" />
                담당 역할
              </div>
              <p className="mt-1.5 text-sm font-medium">{project.role}</p>
            </div>
            <div
              className={`rounded-2xl border p-4 ${
                isDark ? 'border-zinc-800/90 bg-zinc-900/50' : 'border-zinc-200 bg-zinc-50'
              }`}
            >
              <div className="flex items-center gap-2 text-xs font-medium text-zinc-400">
                <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
                구분 / 상태
              </div>
              <p className="mt-1.5 text-sm font-medium">{project.period}</p>
            </div>
            <div
              className={`rounded-2xl border p-4 ${
                isDark ? 'border-zinc-800/90 bg-zinc-900/50' : 'border-zinc-200 bg-zinc-50'
              }`}
            >
              <div className="flex items-center gap-2 text-xs font-medium text-zinc-400">
                <Layers className="h-3.5 w-3.5 text-indigo-400" />
                핵심 포인트
              </div>
              <p className="mt-1.5 text-sm font-medium">{project.metrics ?? project.categoryLabel}</p>
            </div>
          </div>

          {/* Summary & Highlights */}
          <div className="mt-7 space-y-6">
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-indigo-400">
                프로젝트 개요
              </h4>
              <p
                className={`mt-2 text-sm leading-relaxed sm:text-base ${
                  isDark ? 'text-zinc-300' : 'text-zinc-700'
                }`}
              >
                {project.summary}
              </p>
            </div>

            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-indigo-400">
                주요 구현 기능
              </h4>
              <ul className="mt-3 space-y-2.5">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span className={isDark ? 'text-zinc-300' : 'text-zinc-700'}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-indigo-400">
                Tech Stack
              </h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className={`rounded-lg border px-3 py-1.5 font-mono text-xs ${
                      isDark
                        ? 'border-zinc-800 bg-zinc-900 text-zinc-300'
                        : 'border-zinc-200 bg-zinc-100 text-zinc-700'
                    }`}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
