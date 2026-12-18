/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { Layout } from './components/Layout';
import type { PageRoute } from './data/moeinData';
import { HomePage } from './pages/HomePage';
import { ModsArchivePage } from './pages/ModsArchivePage';
import { AdvertisingPage } from './pages/AdvertisingPage';

const PAGE_TITLES: Record<PageRoute, string> = {
  home: 'MOEIN | قلمرو مودهای ماینکرفت بدراک موبایل',
  mods: 'MOEIN | آرشیو مودها و Add-onهای بدراک',
  advertising: 'MOEIN | تعرفه و ثبت سفارش تبلیغات',
};

function getRouteSegments(): string[] {
  return window.location.pathname.split('/').filter(Boolean);
}

function getRouteFromSegment(segment: string | undefined): PageRoute | null {
  const normalized = segment?.toLowerCase();
  if (normalized === 'mods') return 'mods';
  if (normalized === 'advertising' || normalized === 'ads') return 'advertising';
  return null;
}

function getInitialRoute(): PageRoute {
  const fallbackRoute = new URLSearchParams(window.location.search).get('route');
  const routeFromQuery = getRouteFromSegment(fallbackRoute || undefined);
  const segments = getRouteSegments();
  return routeFromQuery ?? getRouteFromSegment(segments[segments.length - 1]) ?? 'home';
}

function getAppBasePath(): string {
  const segments = getRouteSegments();
  const lastSegment = segments[segments.length - 1]?.toLowerCase();
  if (lastSegment === 'mods' || lastSegment === 'advertising' || lastSegment === 'ads') {
    segments.pop();
  }
  return segments.length ? `/${segments.join('/')}/` : '/';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(getInitialRoute);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    document.title = PAGE_TITLES[currentPage];
  }, [currentPage]);

  // GitHub Pages uses ?route=... only as a temporary 404 fallback.
  // Remove it after reading the route so later navigation and refreshes
  // cannot accidentally restore a stale page.
  useEffect(() => {
    const url = new URL(window.location.href);
    if (url.searchParams.has('route')) {
      url.searchParams.delete('route');
      window.history.replaceState(
        window.history.state,
        '',
        `${url.pathname}${url.search}${url.hash}`
      );
    }
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPage(getInitialRoute());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 2800);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const handleNavigate = useCallback((page: PageRoute, hash?: string) => {
    setCurrentPage(page);

    const basePath = getAppBasePath();
    const nextPath =
      page === 'home' ? basePath : `${basePath}${page === 'mods' ? 'mods' : 'advertising'}`;
    const fullUrl = hash ? `${nextPath}#${hash}` : nextPath;
    if (window.location.pathname + window.location.hash !== fullUrl) {
      window.history.pushState({}, '', fullUrl);
    }

    if (hash) {
      window.requestAnimationFrame(() => {
        window.setTimeout(() => {
          const target = document.getElementById(hash);
          if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }, 40);
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return (
    <Layout currentPage={currentPage} onNavigate={handleNavigate} toastMessage={toastMessage}>
      {currentPage === 'home' && (
        <HomePage onNavigate={handleNavigate} onShowToast={showToast} />
      )}
      {currentPage === 'mods' && <ModsArchivePage />}
      {currentPage === 'advertising' && <AdvertisingPage onShowToast={showToast} />}
    </Layout>
  );
}
