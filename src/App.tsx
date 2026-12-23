/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import type { PageRoute } from './data/studioData';
import { useScrollReveal } from './hooks/useScrollReveal';
import { AppShell } from './components/AppShell';
import { IntroPage } from './pages/IntroPage';
import { HomePage } from './pages/HomePage';
import { PortfolioPage } from './pages/PortfolioPage';
import { StoresPage } from './pages/StoresPage';
import { AwardsPage } from './pages/AwardsPage';
import { AboutPage } from './pages/AboutPage';

const VALID_ROUTES: PageRoute[] = ['intro', 'home', 'portfolio', 'stores', 'awards', 'about'];

function getRouteFromHash(): PageRoute {
  if (typeof window === 'undefined') return 'intro';
  const raw = window.location.hash.replace(/^#\/?/, '').split('?')[0].split('/')[0];
  if (VALID_ROUTES.includes(raw as PageRoute)) {
    return raw as PageRoute;
  }
  return 'intro';
}

function getSectionFromHash(): string | undefined {
  if (typeof window === 'undefined') return undefined;
  const query = window.location.hash.split('?')[1];
  if (!query) return undefined;
  const params = new URLSearchParams(query);
  return params.get('section') || undefined;
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(getRouteFromHash);
  useScrollReveal(route);

  useEffect(() => {
    const onRouteChange = () => {
      setRoute(getRouteFromHash());
    };
    window.addEventListener('hashchange', onRouteChange);
    window.addEventListener('popstate', onRouteChange);

    const initialSection = getSectionFromHash();
    if (initialSection) {
      window.setTimeout(() => {
        const el = document.getElementById(initialSection);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 180);
    }

    return () => {
      window.removeEventListener('hashchange', onRouteChange);
      window.removeEventListener('popstate', onRouteChange);
    };
  }, []);

  const navigate = (target: PageRoute, sectionId?: string) => {
    const nextHash = sectionId ? `#/${target}?section=${sectionId}` : `#/${target}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    setRoute(target);

    if (sectionId) {
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 140);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  if (route === 'intro') {
    return <IntroPage onEnter={(target) => navigate(target)} />;
  }

  return (
    <AppShell currentRoute={route} onNavigate={navigate}>
      {route === 'home' && <HomePage onNavigate={navigate} />}
      {route === 'portfolio' && <PortfolioPage onNavigate={navigate} />}
      {route === 'stores' && <StoresPage onNavigate={navigate} />}
      {route === 'awards' && <AwardsPage onNavigate={navigate} />}
      {route === 'about' && <AboutPage />}
    </AppShell>
  );
}
