import { useEffect, useRef, useState } from 'react';
import AboutPage from './pages/AboutPage';
import BlogDetailPage from './pages/BlogDetailPage';
import BlogPage from './pages/BlogPage';
import ContactPage from './pages/ContactPage';
import HomePage from './pages/HomePage';
import LegalPage from './pages/LegalPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import ProjectsPage from './pages/ProjectsPage';
import ServicesPage from './pages/ServicesPage';
import { PageTransitionOverlay, getInitialPage, type Page } from './shared/site';

function App() {
  const [page, setPage] = useState<Page>(getInitialPage);
  const [routeVersion, setRouteVersion] = useState(0);
  const [transitionPhase, setTransitionPhase] = useState<'idle' | 'cover' | 'reveal'>('idle');
  const transitionTimers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const handleNavigate = (nextPage: Page) => {
    transitionTimers.current.forEach((timer) => clearTimeout(timer));
    transitionTimers.current = [];

    if (nextPage === page) {
      setPage(nextPage);
      setRouteVersion((version) => version + 1);
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    setTransitionPhase('cover');
    transitionTimers.current.push(
      setTimeout(() => {
        setPage(nextPage);
        setRouteVersion((version) => version + 1);
        window.scrollTo({ top: 0, behavior: 'auto' });
        setTransitionPhase('reveal');
      }, 720),
      setTimeout(() => {
        setTransitionPhase('idle');
      }, 1600),
    );
  };

  useEffect(() => {
    const handlePopState = () => {
      transitionTimers.current.forEach((timer) => clearTimeout(timer));
      transitionTimers.current = [];
      setTransitionPhase('idle');
      setPage(getInitialPage());
      setRouteVersion((version) => version + 1);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    window.addEventListener('popstate', handlePopState);

    return () => {
      window.removeEventListener('popstate', handlePopState);
      transitionTimers.current.forEach((timer) => clearTimeout(timer));
    };
  }, []);

  const pageView = (() => {
    if (page === 'contact') return <ContactPage onNavigate={handleNavigate} />;
    if (page === 'blog') return <BlogPage onNavigate={handleNavigate} />;
    if (page === 'blogDetail') return <BlogDetailPage key={`blog-${routeVersion}`} onNavigate={handleNavigate} />;
    if (page === 'about') return <AboutPage onNavigate={handleNavigate} />;
    if (page === 'projects') return <ProjectsPage onNavigate={handleNavigate} />;
    if (page === 'projectDetail') return <ProjectDetailPage key={`project-${routeVersion}`} onNavigate={handleNavigate} />;
    if (page === 'terms') return <LegalPage type="terms" onNavigate={handleNavigate} />;
    if (page === 'privacy') return <LegalPage type="privacy" onNavigate={handleNavigate} />;
    if (page === 'services') return <ServicesPage onNavigate={handleNavigate} />;
    return <HomePage onNavigate={handleNavigate} />;
  })();

  return (
    <>
      {pageView}
      <PageTransitionOverlay active={transitionPhase !== 'idle'} phase={transitionPhase} />
    </>
  );
}

export default App;
