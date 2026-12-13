import { lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import { AppShell } from './components/layout/AppShell';
import NotFoundPage from './pages/NotFoundPage';

// F-agentlar yalnızca kendi alanlarının satırlarını düzenler.
const HomePage = lazy(() => import('./features/home/HomePage'));
const LearnPage = lazy(() => import('./features/learn/LearnPage'));
const LevelPage = lazy(() => import('./features/learn/LevelPage'));
const LibraryPage = lazy(() => import('./features/library/LibraryPage'));
const ArticlePage = lazy(() => import('./features/library/ArticlePage'));
const CompetenciesPage = lazy(() => import('./features/competencies/CompetenciesPage'));
const CompetencyPage = lazy(() => import('./features/competencies/CompetencyPage'));
const ExercisesPage = lazy(() => import('./features/exercises/ExercisesPage'));
const ExercisePage = lazy(() => import('./features/exercises/ExercisePage'));
const TemplatesPage = lazy(() => import('./features/templates/TemplatesPage'));
const TemplatePage = lazy(() => import('./features/templates/TemplatePage'));
const GlossaryPage = lazy(() => import('./features/glossary/GlossaryPage'));
const CasesPage = lazy(() => import('./features/cases/CasesPage'));
const CasePage = lazy(() => import('./features/cases/CasePage'));
const RoleCasePage = lazy(() => import('./features/cases/RoleCasePage'));
const MatrixPage = lazy(() => import('./features/tools/MatrixPage'));
const DecisionPage = lazy(() => import('./features/tools/DecisionPage'));
const RolePlaysPage = lazy(() => import('./features/roleplays/RolePlaysPage'));
const RolePlayDetailPage = lazy(() => import('./features/roleplays/RolePlayDetailPage'));
const OrcePage = lazy(() => import('./features/sims/OrcePage'));
const BarsPage = lazy(() => import('./features/sims/BarsPage'));
const FeedbackPage = lazy(() => import('./features/sims/FeedbackPage'));
const CandidateHubPage = lazy(() => import('./features/candidate/CandidateHubPage'));
const CandidateModelPage = lazy(() => import('./features/candidate/CandidateModelPage'));
const CandidateRolePlaysPage = lazy(() => import('./features/candidate/CandidateRolePlaysPage'));
const CandidateRolePlayDetailPage = lazy(() => import('./features/candidate/CandidateRolePlayDetailPage'));
const CandidateInbasketPage = lazy(() => import('./features/candidate/CandidateInbasketPage'));
const CandidateStarPage = lazy(() => import('./features/candidate/CandidateStarPage'));
const CandidateDayRehearsalPage = lazy(() => import('./features/candidate/CandidateDayRehearsalPage'));
const CandidateCrisisPage = lazy(() => import('./features/candidate/CandidateCrisisPage'));
const CandidatePsychometricPage = lazy(() => import('./features/candidate/CandidatePsychometricPage'));
const CandidateDomainPage = lazy(() => import('./features/candidate/CandidateDomainPage'));

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<HomePage />} />

        {/* F2 — Öğrenme */}
        <Route path="ogren" element={<LearnPage />} />
        <Route path="ogren/:levelId" element={<LevelPage />} />
        <Route path="vakalar" element={<CasesPage />} />
        <Route path="vakalar/rol/:id" element={<RoleCasePage />} />
        <Route path="vakalar/:id" element={<CasePage />} />

        {/* F1 — İçerik */}
        <Route path="kutuphane" element={<LibraryPage />} />
        <Route path="kutuphane/:slug" element={<ArticlePage />} />
        <Route path="yetkinlikler" element={<CompetenciesPage />} />
        <Route path="yetkinlikler/:id" element={<CompetencyPage />} />
        <Route path="egzersizler" element={<ExercisesPage />} />
        <Route path="egzersizler/:id" element={<ExercisePage />} />
        <Route path="sablonlar" element={<TemplatesPage />} />
        <Route path="sablonlar/:id" element={<TemplatePage />} />
        <Route path="sozluk" element={<GlossaryPage />} />

        {/* F3 — Araç & Simülasyon */}
        <Route path="araclar/matris" element={<MatrixPage />} />
        <Route path="araclar/dm-gerekli-mi" element={<DecisionPage />} />
        <Route path="pratik/roleplay" element={<RolePlaysPage />} />
        <Route path="pratik/roleplay/:id" element={<RolePlayDetailPage />} />
        <Route path="pratik/orce" element={<OrcePage />} />
        <Route path="pratik/bars" element={<BarsPage />} />
        <Route path="pratik/geri-bildirim" element={<FeedbackPage />} />

        {/* Aday Hazırlık */}
        <Route path="aday" element={<CandidateHubPage />} />
        <Route path="aday/yetkinlik-modeli" element={<CandidateModelPage />} />
        <Route path="aday/ekip-etkilesimi" element={<CandidateRolePlaysPage />} />
        <Route path="aday/ekip-etkilesimi/:id" element={<CandidateRolePlayDetailPage />} />
        <Route path="aday/planlama" element={<CandidateInbasketPage />} />
        <Route path="aday/mulakat" element={<CandidateStarPage />} />
        <Route path="aday/kriz-simulatoru" element={<CandidateCrisisPage />} />
        <Route path="aday/psikometrik-sjt" element={<CandidatePsychometricPage />} />
        <Route path="aday/alan-bilgisi" element={<CandidateDomainPage />} />
        <Route path="aday/gun-provasi" element={<CandidateDayRehearsalPage />} />

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
