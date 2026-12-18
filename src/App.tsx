import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Layers,
  Mail,
  MapPin,
  Moon,
  QrCode,
  Smartphone,
  Sun,
  Terminal,
} from 'lucide-react';
import { PROFILE, PROJECTS, TECH_STACKS, type ProjectCategory, type ProjectItem } from './data/portfolio';
import { downloadVCard } from './utils/vcard';
import { QrCardModal } from './components/QrCardModal';
import { ProjectModal } from './components/ProjectModal';

const CATEGORY_TABS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: '전체 프로젝트' },
  { id: 'mobile', label: 'Mobile App' },
  { id: 'web3', label: 'Web3 & Fintech' },
  { id: 'enterprise', label: 'B2B & Enterprise' },
];

export function App() {
  const [isDark, setIsDark] = useState(true);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [qrOpen, setQrOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    selectedCategory === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        isDark ? 'bg-zinc-950 text-zinc-100' : 'bg-zinc-50 text-zinc-900'
      }`}
    >
      {/* Subtle top ambient glow */}
      <div className="pointer-events-none fixed inset-x-0 top-0 -z-0 h-[420px] overflow-hidden">
        <div
          className={`mx-auto h-full max-w-5xl rounded-full blur-3xl ${
            isDark
              ? 'bg-gradient-to-r from-indigo-600/15 via-sky-500/10 to-purple-600/15'
              : 'bg-gradient-to-r from-indigo-400/15 via-sky-300/10 to-purple-400/15'
          }`}
        />
      </div>

      {/* Sticky Minimal Header */}
      <header
        className={`sticky top-0 z-40 border-b backdrop-blur-xl ${
          isDark
            ? 'border-zinc-800/70 bg-zinc-950/75'
            : 'border-zinc-200/80 bg-white/75'
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <a href="#top" className="flex items-center gap-2.5 font-semibold tracking-tight">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-600 font-mono text-sm font-bold text-white shadow-sm shadow-indigo-500/30">
              JL
            </span>
            <span className="text-sm sm:text-base">{PROFILE.nameKo}</span>
            <span className={`hidden font-mono text-xs sm:inline ${isDark ? 'text-zinc-500' : 'text-zinc-400'}`}>
              / {PROFILE.nameEn}
            </span>
          </a>

          <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
            <a
              href="#card"
              className={`transition ${isDark ? 'text-zinc-400 hover:text-white' : 'text-zinc-600 hover:text-zinc-900'}`}
            >
              디지털 명함
            </a>
            <a
              href="#projects"
              className={`transition ${isDark ? 'text-zinc-400 hover:text-white' : 'text-zinc-600 hover:text-zinc-900'}`}
            >
              포트폴리오
            </a>
            <a
              href="#stack"
              className={`transition ${isDark ? 'text-zinc-400 hover:text-white' : 'text-zinc-600 hover:text-zinc-900'}`}
            >
              기술 스택
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setQrOpen(true)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition ${
                isDark
                  ? 'border-zinc-800 bg-zinc-900 text-zinc-200 hover:border-zinc-700 hover:bg-zinc-800'
                  : 'border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-100'
              }`}
            >
              <QrCode className="h-3.5 w-3.5 text-indigo-400" />
              <span>QR 명함</span>
            </button>

            <button
              onClick={() => setIsDark(!isDark)}
              aria-label="테마 전환"
              className={`rounded-xl border p-2 transition ${
                isDark
                  ? 'border-zinc-800 bg-zinc-900 text-zinc-300 hover:bg-zinc-800'
                  : 'border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-100'
              }`}
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="relative z-10 mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        {/* SECTION 1: BENTO DIGITAL BUSINESS CARD */}
        <section id="card" className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Primary Business Card (Left 8 cols) */}
          <div
            className={`relative overflow-hidden rounded-3xl border p-6 sm:p-8 lg:col-span-8 ${
              isDark
                ? 'border-zinc-800/90 bg-zinc-900/60 shadow-2xl shadow-black/40'
                : 'border-zinc-200 bg-white shadow-xl shadow-zinc-200/50'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                {PROFILE.availability}
              </span>
              <span className={`inline-flex items-center gap-1.5 text-xs ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>
                <MapPin className="h-3.5 w-3.5" />
                {PROFILE.location}
              </span>
            </div>

            <div className="mt-6">
              <p className="font-mono text-xs font-medium uppercase tracking-widest text-indigo-400">
                {PROFILE.title}
              </p>
              <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-5xl">
                {PROFILE.nameKo}{' '}
                <span className={`text-2xl font-medium sm:text-3xl ${isDark ? 'text-zinc-500' : 'text-zinc-400'}`}>
                  {PROFILE.nameEn}
                </span>
              </h1>
              <p className={`mt-4 text-base font-medium sm:text-lg ${isDark ? 'text-zinc-200' : 'text-zinc-800'}`}>
                {PROFILE.tagline}
              </p>
              <p className={`mt-2 max-w-2xl text-sm leading-relaxed ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
                {PROFILE.bio}
              </p>
            </div>

            {/* Business Card Quick Actions */}
            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              <button
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-indigo-600/25 transition hover:bg-indigo-500"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-300" />
                    <span>이메일 복사됨</span>
                  </>
                ) : (
                  <>
                    <Mail className="h-4 w-4" />
                    <span>{PROFILE.email}</span>
                    <Copy className="h-3.5 w-3.5 opacity-75" />
                  </>
                )}
              </button>

              <button
                onClick={downloadVCard}
                className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition ${
                  isDark
                    ? 'border-zinc-700 bg-zinc-800/80 text-zinc-100 hover:bg-zinc-800'
                    : 'border-zinc-300 bg-zinc-100 text-zinc-800 hover:bg-zinc-200'
                }`}
              >
                <Download className="h-4 w-4 text-indigo-400" />
                <span>명함 저장 (.vcf)</span>
              </button>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2.5 text-sm font-medium transition ${
                  isDark
                    ? 'border-zinc-800 bg-zinc-900 text-zinc-300 hover:border-zinc-700 hover:text-white'
                    : 'border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50'
                }`}
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
              </a>

              <a
                href={PROFILE.googlePlayUrl}
                target="_blank"
                rel="noreferrer"
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2.5 text-sm font-medium transition ${
                  isDark
                    ? 'border-zinc-800 bg-zinc-900 text-zinc-300 hover:border-zinc-700 hover:text-white'
                    : 'border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50'
                }`}
              >
                <Smartphone className="h-4 w-4 text-emerald-400" />
                <span>Google Play</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
              </a>
            </div>
          </div>

          {/* Right Bento Column (4 cols) */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
            {/* Key Metrics Card */}
            <div
              className={`rounded-3xl border p-6 ${
                isDark
                  ? 'border-zinc-800/90 bg-zinc-900/60'
                  : 'border-zinc-200 bg-white shadow-sm'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-medium uppercase tracking-wider text-zinc-400">
                  Track Record
                </span>
                <Layers className="h-4 w-4 text-indigo-400" />
              </div>
              <div className="mt-4 grid grid-cols-3 gap-3">
                {PROFILE.stats.map((stat) => (
                  <div key={stat.label}>
                    <div className="text-xl font-extrabold tracking-tight sm:text-2xl">
                      {stat.value}
                    </div>
                    <div className={`mt-0.5 text-[11px] leading-tight ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Core Focus Card */}
            <div
              className={`flex flex-col justify-between rounded-3xl border p-6 ${
                isDark
                  ? 'border-zinc-800/90 bg-gradient-to-br from-zinc-900/80 to-indigo-950/30'
                  : 'border-zinc-200 bg-gradient-to-br from-white to-indigo-50/70 shadow-sm'
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-medium uppercase tracking-wider text-indigo-400">
                    Core Focus
                  </span>
                  <Terminal className="h-4 w-4 text-indigo-400" />
                </div>
                <p className={`mt-3 text-sm leading-relaxed ${isDark ? 'text-zinc-300' : 'text-zinc-700'}`}>
                  모바일 앱 스토어 실출시부터 Web3·트레이딩 엔진, B2B 기업 플랫폼까지 End-to-End 구축 경험을 보유하고 있습니다.
                </p>
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {['AI Vision', 'Mobile App', 'Wear OS', 'DID / Web3', 'Fintech'].map((tag) => (
                  <span
                    key={tag}
                    className={`rounded-lg px-2.5 py-1 font-mono text-[11px] ${
                      isDark ? 'bg-zinc-800/90 text-zinc-300' : 'bg-white/90 text-zinc-700 ring-1 ring-zinc-200'
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: SELECTED PROJECTS SHOWCASE */}
        <section id="projects" className="mt-16 sm:mt-20">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs font-medium uppercase tracking-widest text-indigo-400">
                Selected Works ({filteredProjects.length})
              </p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
                직접 설계하고 출시한 프로젝트
              </h2>
            </div>

            {/* Category Filter Tabs */}
            <div
              className={`inline-flex flex-wrap gap-1 rounded-2xl border p-1 ${
                isDark ? 'border-zinc-800 bg-zinc-900/70' : 'border-zinc-200 bg-white'
              }`}
            >
              {CATEGORY_TABS.map((tab) => {
                const active = selectedCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setSelectedCategory(tab.id)}
                    className={`rounded-xl px-3.5 py-1.5 text-xs font-medium transition sm:text-sm ${
                      active
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : isDark
                          ? 'text-zinc-400 hover:text-zinc-200'
                          : 'text-zinc-600 hover:text-zinc-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bento Project Grid */}
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className={`group cursor-pointer overflow-hidden rounded-3xl border transition-all duration-300 hover:-translate-y-1 ${
                  isDark
                    ? 'border-zinc-800/90 bg-zinc-900/50 hover:border-indigo-500/50 hover:shadow-2xl hover:shadow-indigo-950/30'
                    : 'border-zinc-200 bg-white hover:border-indigo-400 hover:shadow-xl'
                }`}
              >
                {/* Studio Mockup Cover Image */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-950">
                  <img
                    src={project.coverImage}
                    alt={project.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute left-4 top-4 flex items-center gap-2">
                    <span className="rounded-full border border-white/15 bg-black/60 px-3 py-1 font-mono text-[11px] font-medium text-zinc-100 backdrop-blur-md">
                      {project.categoryLabel}
                    </span>
                  </div>
                  {project.badge && (
                    <div className="absolute right-4 top-4">
                      <span className="rounded-full border border-indigo-400/30 bg-indigo-600/85 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                        {project.badge}
                      </span>
                    </div>
                  )}
                </div>

                {/* Card Content */}
                <div className="p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-bold tracking-tight transition-colors group-hover:text-indigo-400 sm:text-xl">
                        {project.title}
                      </h3>
                      <p className={`mt-1 text-sm ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
                        {project.subtitle}
                      </p>
                    </div>
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition ${
                        isDark
                          ? 'border-zinc-800 bg-zinc-950 text-zinc-400 group-hover:border-indigo-500 group-hover:bg-indigo-600 group-hover:text-white'
                          : 'border-zinc-200 bg-zinc-50 text-zinc-500 group-hover:border-indigo-500 group-hover:bg-indigo-600 group-hover:text-white'
                      }`}
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-1.5">
                    {project.techStack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className={`rounded-lg px-2.5 py-1 font-mono text-[11px] ${
                          isDark
                            ? 'bg-zinc-800/80 text-zinc-300'
                            : 'bg-zinc-100 text-zinc-700'
                        }`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* SECTION 3: TECH STACK & CAPABILITIES */}
        <section id="stack" className="mt-16 sm:mt-20">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-indigo-400">
              Capabilities & Stack
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
              기술 스택
            </h2>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TECH_STACKS.map((group) => (
              <div
                key={group.group}
                className={`rounded-3xl border p-5 ${
                  isDark
                    ? 'border-zinc-800/90 bg-zinc-900/50'
                    : 'border-zinc-200 bg-white shadow-sm'
                }`}
              >
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-indigo-400">
                  {group.group}
                </h3>
                <ul className="mt-3.5 space-y-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className={`flex items-center gap-2 text-sm ${
                        isDark ? 'text-zinc-300' : 'text-zinc-700'
                      }`}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer
        className={`mt-16 border-t py-8 ${
          isDark ? 'border-zinc-800/80 text-zinc-500' : 'border-zinc-200 text-zinc-500'
        }`}
      >
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs sm:flex-row sm:px-6">
          <p>
            © {new Date().getFullYear()} {PROFILE.nameKo} ({PROFILE.nameEn}). Built as a Zero-Server Static Portfolio.
          </p>
          <div className="flex items-center gap-4">
            <button onClick={downloadVCard} className="hover:text-indigo-400 transition">
              vCard 다운로드
            </button>
            <button onClick={() => setQrOpen(true)} className="hover:text-indigo-400 transition">
              QR 명함 보기
            </button>
            <button onClick={handleCopyEmail} className="hover:text-indigo-400 transition">
              {PROFILE.email}
            </button>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <QrCardModal open={qrOpen} onClose={() => setQrOpen(false)} isDark={isDark} />
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        isDark={isDark}
      />
    </div>
  );
}

export default App;
