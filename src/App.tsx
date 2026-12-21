import React, { lazy, Suspense, useEffect, useRef, useState } from 'react';
import {
  portfolioConfig,
  type ProjectRecord,
  type SkillItem,
} from './config/portfolio';
import { useSectionScrollProgress } from './hooks/useSectionScrollProgress';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { DeskFallback } from './components/DeskFallback';
import { CaseStudyModal } from './components/CaseStudyModal';
import { DeskLoader } from './components/DeskLoader';
import { MacWindow } from './components/MacWindow';
import { HeroSection } from './sections/HeroSection';
import { WorkSection } from './sections/WorkSection';
import { AboutSection } from './sections/AboutSection';
import { SkillsSection } from './sections/SkillsSection';
import { ExperienceSection } from './sections/ExperienceSection';
import { PlaygroundSection } from './sections/PlaygroundSection';
import {
  ContactSection,
  type ContactTabId,
} from './sections/ContactSection';
import { playBootChime, playRetroClick } from './utils/sound';

const WorkshopDeskScene = lazy(() =>
  import('./scene/WorkshopDeskScene').then((mod) => ({
    default: mod.WorkshopDeskScene,
  }))
);

export function App(): React.ReactElement {
  const defaultSkill: SkillItem = portfolioConfig.skills[0]?.items[0] ?? {
    name: 'React',
    category: 'Frontend',
    icon: '/images/skills/react.png',
    crtIcon: '/images/skills/react-crt.png',
    summary: 'Component-driven UI engineering.',
  };

  const { activeSection, scrolledProjectId, scrollStateRef } =
    useSectionScrollProgress();
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const [activeSkill, setActiveSkill] = useState<SkillItem>(defaultSkill);
  const [activeContactTab, setActiveContactTab] =
    useState<ContactTabId>('linkedin');
  const [selectedProject, setSelectedProject] = useState<ProjectRecord | null>(
    null
  );
  const [soundEnabled, setSoundEnabled] = useState<boolean>(false);
  const [exploreMode, setExploreMode] = useState<boolean>(false);
  const [mobileDeskOpen, setMobileDeskOpen] = useState<boolean>(false);
  const [resumeNoticeOpen, setResumeNoticeOpen] = useState<boolean>(false);
  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(min-width: 768px)').matches
      : true
  );
  const mobileCloseBtnRef = useRef<HTMLButtonElement | null>(null);
  const resumeCloseBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(min-width: 768px)');
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (!mobileDeskOpen && !resumeNoticeOpen && !exploreMode) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    if (mobileDeskOpen) mobileCloseBtnRef.current?.focus();
    if (resumeNoticeOpen) resumeCloseBtnRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (mobileDeskOpen) setMobileDeskOpen(false);
        else if (resumeNoticeOpen) setResumeNoticeOpen(false);
        else if (exploreMode) setExploreMode(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      if (mobileDeskOpen || resumeNoticeOpen) {
        prevFocus?.focus?.();
      }
    };
  }, [mobileDeskOpen, resumeNoticeOpen, exploreMode]);

  const handleToggleSound = () => {
    setSoundEnabled((prev) => {
      const next = !prev;
      if (next) {
        playBootChime(true);
      }
      return next;
    });
  };

  const handleToggleExploreMode = () => {
    playRetroClick(soundEnabled, 740);
    if (typeof window !== 'undefined' && window.innerWidth < 768) {
      setMobileDeskOpen((prev) => !prev);
      return;
    }
    setExploreMode((prev) => !prev);
  };

  const handleSelectProject = (project: ProjectRecord) => {
    playRetroClick(soundEnabled, 660);
    setSelectedProject(project);
  };

  const handleInteractSound = () => {
    playRetroClick(soundEnabled, 580);
  };

  const effectiveProjectId = activeProjectId ?? scrolledProjectId;

  const headerActiveSection =
    activeSection === 'more-work'
      ? 'work'
      : activeSection === 'skills' || activeSection === 'experience'
        ? 'about'
        : activeSection;

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-room text-on-room">
      <Header
        activeSection={headerActiveSection}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        exploreMode={exploreMode || mobileDeskOpen}
        onToggleExploreMode={handleToggleExploreMode}
        onExitExplore={() => setExploreMode(false)}
        onOpenResumeNotice={() => {
          playRetroClick(soundEnabled, 520);
          setResumeNoticeOpen(true);
        }}
      />

      <div
        className={`relative ${
          exploreMode
            ? 'md:grid md:grid-cols-1'
            : 'md:grid md:grid-cols-[minmax(0,390px)_minmax(0,1fr)] lg:grid-cols-[minmax(0,480px)_minmax(0,1fr)] xl:grid-cols-[minmax(0,560px)_minmax(0,1fr)]'
        }`}
      >
        {/* Left Scrolling Column — hidden when fullscreen Explore desk is active */}
        <main
          id="content"
          tabIndex={-1}
          aria-hidden={exploreMode}
          className={
            exploreMode
              ? 'hidden'
              : 'relative z-10 min-w-0 bg-room focus:outline-none md:border-r md:border-room-line'
          }
        >
          <HeroSection
            onExploreDesk={handleToggleExploreMode}
            mobileDeskSlot={
              <DeskFallback
                activeSection={activeSection}
                activeProjectId={activeProjectId}
                reason="mobile"
                onOpenExplore={() => setMobileDeskOpen(true)}
              />
            }
          />

          <WorkSection
            activeProjectId={activeProjectId}
            onHoverProject={setActiveProjectId}
            onSelectProject={handleSelectProject}
          />

          <AboutSection
            onOpenResumeNotice={() => {
              playRetroClick(soundEnabled, 520);
              setResumeNoticeOpen(true);
            }}
          />

          <SkillsSection
            selectedSkill={activeSkill}
            onSelectSkill={(skill) => {
              setActiveSkill(skill);
              handleInteractSound();
            }}
          />

          <ExperienceSection onSelectProject={handleSelectProject} />

          <PlaygroundSection onSelectSlot={handleInteractSound} />

          <ContactSection
            activeTab={activeContactTab}
            onSelectTab={(tab) => {
              setActiveContactTab(tab);
              handleInteractSound();
            }}
          />
        </main>

        {/* Right Sticky 3D Workshop Desk Column (Desktop only — avoids duplicate offscreen WebGL context on mobile) */}
        <aside
          aria-label="Interactive late-90s Macintosh workshop desk"
          className="hidden bg-room-2 md:block"
        >
          <div className="sticky top-10 h-[calc(100svh-40px)] w-full overflow-hidden">
            {isDesktop && (
              <Suspense fallback={<DeskLoader label="Loading 3D hardware..." />}>
                <WorkshopDeskScene
                  activeSection={activeSection}
                  scrollStateRef={scrollStateRef}
                  activeProjectId={effectiveProjectId}
                  activeSkill={activeSkill}
                  activeContactTab={activeContactTab}
                  exploreMode={exploreMode}
                  onSelectProject={handleSelectProject}
                  onHoverProject={setActiveProjectId}
                  onSelectContactTab={(tab) => setActiveContactTab(tab)}
                  onToggleExploreMode={handleToggleExploreMode}
                  onExitExplore={() => setExploreMode(false)}
                  onInteractSound={handleInteractSound}
                />
              </Suspense>
            )}
          </div>
        </aside>
      </div>

      {!exploreMode && <Footer />}

      {/* Case Study Modal */}
      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Mobile Interactive 3D Desk Modal */}
      {mobileDeskOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Interactive 3D Macintosh workshop desk"
          className="fixed inset-0 z-50 flex flex-col bg-room md:hidden"
        >
          <div className="flex h-11 items-center justify-between border-b border-black bg-platinum px-3 text-ink">
            <span className="font-display text-xs font-bold">
              {portfolioConfig.identity.name} · 3D Workshop Desk
            </span>
            <button
              ref={mobileCloseBtnRef}
              type="button"
              onClick={() => setMobileDeskOpen(false)}
              className="cursor-pointer border border-black bg-paper px-3 py-1 font-display text-xs font-bold text-ink"
            >
              {portfolioConfig.ctaLabels.closeModal}
            </button>
          </div>
          <div className="relative flex-1">
            <Suspense fallback={<DeskLoader label="Loading 3D hardware..." />}>
              <WorkshopDeskScene
                activeSection={activeSection}
                scrollStateRef={scrollStateRef}
                activeProjectId={effectiveProjectId}
                activeSkill={activeSkill}
                activeContactTab={activeContactTab}
                exploreMode={true}
                simplified={true}
                onSelectProject={(p) => {
                  setMobileDeskOpen(false);
                  handleSelectProject(p);
                }}
                onHoverProject={setActiveProjectId}
                onSelectContactTab={(tab) => setActiveContactTab(tab)}
                onToggleExploreMode={() => setMobileDeskOpen(false)}
                onInteractSound={handleInteractSound}
              />
            </Suspense>
          </div>
        </div>
      )}

      {/* Configurable Resume Notice Modal */}
      {resumeNoticeOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-notice-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
          onClick={() => setResumeNoticeOpen(false)}
        >
          <div
            className="w-full max-w-md"
            onClick={(e) => e.stopPropagation()}
          >
            <MacWindow
              title="resume.pdf — Config Notice"
              onClose={() => setResumeNoticeOpen(false)}
              closeLabel="Close resume notice"
              bodyClassName="bg-paper p-5 text-ink"
            >
              <h2
                id="resume-notice-title"
                className="m-0 font-display text-lg font-bold text-ink"
              >
                Resume Link Ready to Configure
              </h2>
              <p className="m-0 mt-2 text-xs leading-relaxed text-ink-2">
                {portfolioConfig.contact.resumeHint}
              </p>
              <div className="mt-4 flex justify-end gap-2">
                <a
                  href="#contact"
                  onClick={() => setResumeNoticeOpen(false)}
                  className="border border-black bg-accent-ink px-3 py-1.5 font-display text-xs font-bold text-paper no-underline hover:bg-accent"
                >
                  Go to Contact
                </a>
                <button
                  ref={resumeCloseBtnRef}
                  type="button"
                  onClick={() => setResumeNoticeOpen(false)}
                  className="cursor-pointer border border-black bg-platinum px-3 py-1.5 font-display text-xs font-bold text-ink hover:bg-ink hover:text-paper"
                >
                  {portfolioConfig.ctaLabels.closeModal}
                </button>
              </div>
            </MacWindow>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
