import { lazy, Suspense, useCallback, useEffect, useState, type ReactNode } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import {
  allProjects,
  defaultResumeRole,
  viewerProfiles,
  type Certification,
  type ProfileId,
  type Project,
  type ResearchPaper,
  type ResumeRoleId,
  type SectionId,
} from './data/portfolio';
import type { ProjectPreviewMode } from './data/projectPreviews';
import { SmoothScrollProvider, useSmoothScroll } from './hooks/smoothScroll';
import CustomCursor from './components/CustomCursor';
import OpeningSequence from './components/OpeningSequence';
import ProfileSelector from './components/ProfileSelector';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ContinueWatching from './components/ContinueWatching';
import Scene from './components/Scene';
import About from './components/About';
import Seasons from './components/Seasons';
import Originals from './components/Originals';
import MoreProjects from './components/MoreProjects';
import Research from './components/Research';
import TopPicks from './components/TopPicks';
import Skills from './components/Skills';
import Achievements from './components/Achievements';
import ResumeSection from './components/ResumeViewer';
import FinalCTA from './components/FinalCTA';
import { EASE } from './components/fx';
import type { ResearchModalTab } from './components/ResearchModal';

// Overlays are only needed on demand — split them out of the first load.
const PlayIntro = lazy(() => import('./components/PlayIntro'));
const ProjectModal = lazy(() => import('./components/ProjectModal'));
const ProjectViewer = lazy(() => import('./components/project-viewer/ProjectViewer'));
const ResumeModal = lazy(() => import('./components/ResumeModal'));
const CertificateModal = lazy(() => import('./components/CertificateModal'));
const ResearchModal = lazy(() => import('./components/ResearchModal'));

type Stage = 'opening' | 'profiles' | 'home';

const STORAGE_KEY = 'shubham-series-profile';

const PROFILE_DEFAULT_RESUME: Record<ProfileId, ResumeRoleId> = {
  shubham: 'sde',
  recruiter: 'sde',
  developer: 'fullstack',
  product: 'apm',
};

function readStoredProfile(): ProfileId | null {
  try {
    const v = sessionStorage.getItem(STORAGE_KEY);
    return viewerProfiles.some((p) => p.id === v) ? (v as ProfileId) : null;
  } catch {
    return null;
  }
}

export default function App() {
  return (
    <SmoothScrollProvider>
      <Series />
    </SmoothScrollProvider>
  );
}

function readPreviewFromLocation(): { project: Project; mode?: ProjectPreviewMode } | null {
  try {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('preview');
    if (!id) return null;
    const match = allProjects.find((p) => p.id === id);
    if (!match) return null;
    const mode = (params.get('mode') || undefined) as ProjectPreviewMode | undefined;
    return { project: match, mode };
  } catch {
    return null;
  }
}

function Series() {
  const initialDeepLink = readPreviewFromLocation();
  const stored = readStoredProfile();
  const [stage, setStage] = useState<Stage>(stored || initialDeepLink ? 'home' : 'opening');
  const [profileId, setProfileId] = useState<ProfileId>(stored ?? 'shubham');
  const [resumeRole, setResumeRole] = useState<ResumeRoleId>(
    stored ? PROFILE_DEFAULT_RESUME[stored] : defaultResumeRole,
  );
  const [playing, setPlaying] = useState(false);
  const [project, setProject] = useState<Project | null>(null);
  const [viewerState, setViewerState] = useState<{ project: Project; mode?: ProjectPreviewMode } | null>(
    initialDeepLink,
  );
  const [resumeOpen, setResumeOpen] = useState(false);
  const [certModal, setCertModal] = useState<{ certs: Certification[]; index: number } | null>(null);
  const [researchModal, setResearchModal] = useState<{ paper: ResearchPaper; tab: ResearchModalTab } | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const { scrollTo, lock, unlock } = useSmoothScroll();

  const currentProfile = viewerProfiles.find((p) => p.id === profileId) ?? viewerProfiles[0];
  const order = currentProfile.order;

  useEffect(() => {
    if (stage === 'home') return;
    lock();
    return unlock;
  }, [stage, lock, unlock]);

  const pickProfile = useCallback(
    (id: ProfileId) => {
      const target = viewerProfiles.find((v) => v.id === id) ?? viewerProfiles[0];
      setProfileId(target.id);
      setResumeRole(PROFILE_DEFAULT_RESUME[target.id]);
      try {
        sessionStorage.setItem(STORAGE_KEY, target.id);
      } catch {
        /* storage unavailable — profile simply won't persist */
      }
      if (stage !== 'home') {
        window.scrollTo(0, 0);
        setStage('home');
      } else {
        setToast(`Now watching as ${target.name} — ${target.blurb.toLowerCase()}`);
        scrollTo(0, { offset: 0 });
      }
    },
    [stage, scrollTo],
  );

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(t);
  }, [toast]);

  const openPreview = useCallback((target: Project, mode?: ProjectPreviewMode) => {
    setProject(null);
    setViewerState({ project: target, mode });
    try {
      const u = new URL(window.location.href);
      u.searchParams.set('preview', target.id);
      if (mode) u.searchParams.set('mode', mode);
      else u.searchParams.delete('mode');
      window.history.replaceState({}, '', u.toString());
    } catch {
      /* ignore URL update restriction */
    }
  }, []);

  const closeViewer = useCallback(() => {
    setViewerState(null);
    try {
      const u = new URL(window.location.href);
      u.searchParams.delete('preview');
      u.searchParams.delete('mode');
      window.history.replaceState({}, '', u.toString());
    } catch {
      /* ignore */
    }
  }, []);

  const backToProjectDetails = useCallback(() => {
    if (viewerState) setProject(viewerState.project);
    closeViewer();
  }, [viewerState, closeViewer]);

  const closeIntro = useCallback(() => setPlaying(false), []);
  const closeProject = useCallback(() => setProject(null), []);
  const closeResume = useCallback(() => setResumeOpen(false), []);
  const closeCert = useCallback(() => setCertModal(null), []);
  const closeResearch = useCallback(() => setResearchModal(null), []);

  const sections: Record<SectionId, ReactNode> = {
    about: <About />,
    journey: <Seasons />,
    originals: <Originals onOpen={setProject} onPreview={openPreview} />,
    'more-projects': <MoreProjects onOpen={setProject} onPreview={openPreview} />,
    research: <Research onOpenPaper={(paper, tab) => setResearchModal({ paper, tab })} />,
    picks: <TopPicks />,
    skills: <Skills />,
    moments: <Achievements onOpenCertificate={(certs, index) => setCertModal({ certs, index })} />,
    story: (
      <ResumeSection
        role={resumeRole}
        onRoleChange={setResumeRole}
        onView={() => setResumeOpen(true)}
      />
    ),
  };

  return (
    <LayoutGroup>
      <div className="grain" aria-hidden />
      <CustomCursor />

      <AnimatePresence>
        {stage === 'opening' && <OpeningSequence key="opening" onDone={() => setStage('profiles')} />}
        {stage === 'profiles' && <ProfileSelector key="profiles" onPick={pickProfile} />}
      </AnimatePresence>

      {stage === 'home' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.75, ease: EASE }}>
          <Navbar order={order} profileId={currentProfile.id} onSwitch={pickProfile} />
          <main>
            <Hero key={`hero-${currentProfile.id}`} onPlay={() => setPlaying(true)} onResume={() => setResumeOpen(true)} profileId={currentProfile.id} />
            <ContinueWatching order={order} />
            {order.map((id) => (
              <Scene key={id} id={id} className={id === 'originals' ? '!py-0 sm:!py-0' : ''}>
                {sections[id]}
              </Scene>
            ))}
            <FinalCTA onReplay={() => setStage('opening')} />
          </main>
        </motion.div>
      )}

      <Suspense fallback={null}>
        {playing && <PlayIntro key="intro" onClose={closeIntro} />}
      </Suspense>
      <Suspense fallback={null}>
        {project && (
          <ProjectModal
            key={`project-${project.id}`}
            project={project}
            onClose={closeProject}
            onSwitch={setProject}
            onOpenViewer={openPreview}
          />
        )}
      </Suspense>
      <Suspense fallback={null}>
        {viewerState && (
          <ProjectViewer
            key={`viewer-${viewerState.project.id}`}
            project={viewerState.project}
            initialMode={viewerState.mode}
            onBackToDetails={backToProjectDetails}
            onClose={closeViewer}
          />
        )}
      </Suspense>
      <Suspense fallback={null}>
        <AnimatePresence>
          {resumeOpen && (
            <ResumeModal
              key="resume"
              role={resumeRole}
              onRoleChange={setResumeRole}
              onClose={closeResume}
            />
          )}
        </AnimatePresence>
        <AnimatePresence>
          {certModal && (
            <CertificateModal
              key="certificate"
              certs={certModal.certs}
              index={certModal.index}
              onNavigate={(nextIndex) =>
                setCertModal((prev) => (prev ? { ...prev, index: nextIndex } : null))
              }
              onClose={closeCert}
            />
          )}
        </AnimatePresence>
        <AnimatePresence>
          {researchModal && (
            <ResearchModal
              key="research-modal"
              paper={researchModal.paper}
              initialTab={researchModal.tab}
              onClose={closeResearch}
            />
          )}
        </AnimatePresence>
      </Suspense>

      <AnimatePresence>
        {toast && (
          <motion.div
            role="status"
            className="glass fixed bottom-6 left-1/2 z-[150] w-[min(92vw,420px)] -translate-x-1/2 rounded-xl px-5 py-3 text-center text-sm text-bone"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </LayoutGroup>
  );
}
