import { useEffect, useState } from 'react';
import { Smartphone } from 'lucide-react';
import { useGameStore } from './store/useGameStore';
import { UI_STRINGS } from './data/uiStrings';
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
  const { mode, locale, settings, error, initApp } = useGameStore();
  const [systemDark, setSystemDark] = useState<boolean>(getSystemPrefersDark);
  const t = UI_STRINGS[locale];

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

      {/* Mobile Portrait Orientation Guard */}
      <div className="rotate-overlay" role="alert">
        <Smartphone size={48} style={{ transform: 'rotate(90deg)', color: 'var(--apple-accent)' }} />
        <h2 style={{ margin: 0, fontSize: 20 }}>{t.rotateTitle}</h2>
        <p style={{ margin: 0, maxWidth: 320, color: 'var(--apple-text-secondary)', fontSize: 14 }}>
          {t.rotateDesc}
        </p>
      </div>
    </div>
  );
}

export default App;
