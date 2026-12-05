import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { fullAddress, restaurant } from '../data/restaurant';

type CopyState = 'idle' | 'copied' | 'failed';

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const copied = document.execCommand('copy');
      document.body.removeChild(textarea);
      return copied;
    } catch {
      return false;
    }
  }
}

export function DirectionsButtons({ compact = false }: { compact?: boolean }) {
  const { language, t } = useLanguage();
  const [copyState, setCopyState] = useState<CopyState>('idle');
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    const copied = await copyText(fullAddress(language));
    setCopyState(copied ? 'copied' : 'failed');
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopyState('idle'), 2600);
  };

  return (
    <div className={compact ? '' : 'rounded-2xl border border-gochujang/10 bg-white/75 p-4'}>
      <p className="text-xs font-semibold leading-relaxed text-ink-soft">{t.directions.note}</p>

      <div className="mt-3 flex flex-wrap gap-2">
        <a
          href={restaurant.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary px-4 py-2.5 text-xs sm:text-sm"
        >
          {t.directions.googleMaps}
          <span className="sr-only"> ({t.a11y.externalLink})</span>
        </a>

        <a
          href={restaurant.naverMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full border border-emerald-700/20 bg-emerald-50 px-4 py-2.5 text-xs font-bold text-emerald-800 shadow-sm transition-colors hover:bg-emerald-100 sm:text-sm"
        >
          {t.directions.naverMaps}
          <span className="sr-only"> ({t.a11y.externalLink})</span>
        </a>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/15 bg-white px-4 py-2.5 text-xs font-bold text-ink shadow-sm transition-colors hover:bg-cream-deep sm:text-sm"
        >
          {t.directions.copyAddress}
        </button>
      </div>

      <p aria-live="polite" className="mt-2 min-h-4 text-xs font-semibold text-ink-soft">
        {copyState === 'copied' ? t.directions.copied : null}
        {copyState === 'failed' ? t.directions.copyFailed : null}
      </p>
    </div>
  );
}
