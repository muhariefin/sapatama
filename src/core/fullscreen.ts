import { useCallback, useEffect, useState } from 'react';

interface FullscreenDocument extends Document {
  webkitFullscreenElement?: Element | null;
  webkitFullscreenEnabled?: boolean;
  webkitExitFullscreen?: () => Promise<void> | void;
}

interface FullscreenElement extends HTMLElement {
  webkitRequestFullscreen?: () => Promise<void> | void;
}

function getFullscreenElement(): Element | null {
  if (typeof document === 'undefined') return null;
  const doc = document as FullscreenDocument;
  return doc.fullscreenElement ?? doc.webkitFullscreenElement ?? null;
}

export function isFullscreenSupported(): boolean {
  if (typeof document === 'undefined') return false;
  const doc = document as FullscreenDocument;
  const el = document.documentElement as FullscreenElement;
  const enabled =
    doc.fullscreenEnabled === true ||
    doc.webkitFullscreenEnabled === true;
  const hasMethod =
    typeof el.requestFullscreen === 'function' ||
    typeof el.webkitRequestFullscreen === 'function';
  return enabled && hasMethod;
}

export function useFullscreen() {
  const [isFullscreen, setIsFullscreen] = useState<boolean>(() => Boolean(getFullscreenElement()));
  const [supported] = useState<boolean>(() => isFullscreenSupported());
  const [hintVisible, setHintVisible] = useState<boolean>(false);

  useEffect(() => {
    const sync = () => setIsFullscreen(Boolean(getFullscreenElement()));
    document.addEventListener('fullscreenchange', sync);
    document.addEventListener('webkitfullscreenchange', sync);
    return () => {
      document.removeEventListener('fullscreenchange', sync);
      document.removeEventListener('webkitfullscreenchange', sync);
    };
  }, []);

  useEffect(() => {
    if (!hintVisible) return;
    const id = window.setTimeout(() => setHintVisible(false), 5500);
    return () => window.clearTimeout(id);
  }, [hintVisible]);

  const toggleFullscreen = useCallback(async () => {
    const doc = document as FullscreenDocument;
    const root = document.documentElement as FullscreenElement;

    if (getFullscreenElement()) {
      try {
        if (typeof doc.exitFullscreen === 'function') {
          await doc.exitFullscreen();
        } else if (typeof doc.webkitExitFullscreen === 'function') {
          await doc.webkitExitFullscreen();
        }
      } catch {
        // Ignore browser exit errors
      }
      setIsFullscreen(Boolean(getFullscreenElement()));
      return;
    }

    if (!supported) {
      // iPhone Safari fallback: gently scroll to minimize URL bar & display Add-to-Home-Screen hint
      window.scrollTo(0, 1);
      setHintVisible(true);
      return;
    }

    try {
      if (typeof root.requestFullscreen === 'function') {
        await root.requestFullscreen({ navigationUI: 'hide' } as FullscreenOptions);
      } else if (typeof root.webkitRequestFullscreen === 'function') {
        await root.webkitRequestFullscreen();
      }
      const active = Boolean(getFullscreenElement());
      setIsFullscreen(active);
      if (!active) {
        window.scrollTo(0, 1);
        setHintVisible(true);
      }
    } catch {
      window.scrollTo(0, 1);
      setHintVisible(true);
    }
  }, [supported]);

  return {
    isFullscreen,
    supported,
    hintVisible,
    dismissHint: () => setHintVisible(false),
    toggleFullscreen,
  };
}
