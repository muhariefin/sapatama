import { useEffect, useState } from 'react';
import { useGameStore } from './store/useGameStore';
import { TitleScreen } from './components/TitleScreen';
import { CampusHub } from './components/hub/CampusHub';
import { VisualNovelStage } from './components/stage/VisualNovelStage';
import { GlobalHud } from './components/hud/GlobalHud';
import { TermSummaryScreen } from './components/summary/TermSummaryScreen';

function getSystemPrefersDark(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return true;
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

export function App() {
  const { mode, settings, error, initApp } = useGameStore();
  const [systemDark, setSystemDark] = useState<boolean>(getSystemPrefersDark);

  useEffect(() => {
    initApp();
  }, [initApp]);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = (e: MediaQueryListEvent) => setSystemDark(e.matches);
    setSystemDark(mq.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const effectiveTheme: 'light' | 'dark' =
    settings.themeMode === 'system'
      ? systemDark
        ? 'dark'
        : 'light'
      : settings.themeMode;

  useEffect(() => {
    document.documentElement.dataset.theme = effectiveTheme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', effectiveTheme === 'light' ? '#F2F2F7' : '#0B0B0F');
    }
  }, [effectiveTheme]);

  return (
    <div
      data-theme={effectiveTheme}
      className={`app-root ${settings.dyslexiaFont ? 'dyslexia-font' : ''}`}
      style={{ '--vn-text-scale': String(settings.textScale) } as React.CSSProperties}
    >
      <GlobalHud effectiveTheme={effectiveTheme} />

      {error && (
        <div className="apple-error-banner" role="alert">
          {error}
        </div>
      )}

      {mode === 'TITLE' && <TitleScreen />}
      {mode === 'HUB' && <CampusHub />}
      {mode === 'SCENE' && <VisualNovelStage />}
      {mode === 'SUMMARY' && <TermSummaryScreen />}
    </div>
  );
}

export default App;
