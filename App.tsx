import React, { useState, useEffect } from 'react';
import { GsiaPublicPage } from './components/gsia/GsiaPublicPage';
import { IsometricGsiaPage } from './components/gsia/IsometricGsiaPage';
import { Roadmap2027Page } from './components/gsia/Roadmap2027Page';

type ActiveRoute = 'home' | 'test' | 'roadmap';

const resolveRoute = (): ActiveRoute => {
  if (typeof window === 'undefined') return 'home';
  const pathname = window.location.pathname.toLowerCase();
  const hash = window.location.hash.toLowerCase();

  if (
    pathname === '/roadmap-2027' ||
    pathname.endsWith('/roadmap-2027') ||
    hash === '#/roadmap-2027' ||
    hash === '#roadmap-2027'
  ) {
    return 'roadmap';
  }

  if (
    pathname === '/test' ||
    pathname.endsWith('/test') ||
    hash === '#/test' ||
    hash === '#test'
  ) {
    return 'test';
  }

  return 'home';
};

const App: React.FC = () => {
  const [route, setRoute] = useState<ActiveRoute>(resolveRoute);

  useEffect(() => {
    const onRouteChange = () => {
      setRoute(resolveRoute());
    };
    window.addEventListener('popstate', onRouteChange);
    window.addEventListener('hashchange', onRouteChange);
    return () => {
      window.removeEventListener('popstate', onRouteChange);
      window.removeEventListener('hashchange', onRouteChange);
    };
  }, []);

  const navigateHome = () => {
    if (
      window.location.pathname.toLowerCase().includes('/roadmap-2027') ||
      window.location.pathname.toLowerCase().includes('/test')
    ) {
      window.history.pushState({}, '', '/');
    } else {
      window.location.hash = '';
    }
    setRoute('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateTest = () => {
    window.location.hash = '#/test';
    setRoute('test');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (route === 'roadmap') {
    return <Roadmap2027Page onBackHome={navigateHome} />;
  }

  if (route === 'test') {
    return <IsometricGsiaPage onBackToMain={navigateHome} />;
  }

  return <GsiaPublicPage onOpenTestPage={navigateTest} />;
};

export default App;