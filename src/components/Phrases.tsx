import { useLanguage } from '../context/LanguageContext';
import { useRomanization } from '../context/RomanizationContext';
import { phrases } from '../data/phrases';
import { SectionHeading } from './SectionHeading';

export function Phrases() {
  const { language, t } = useLanguage();
  const { showRomanization } = useRomanization();
  const speechSupported =
    typeof window !== 'undefined' && 'speechSynthesis' in window;

  const speak = (text: string) => {
    if (!speechSupported) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ko-KR';
    window.speechSynthesis.speak(utterance);
  };

  return (
    <section id="phrases" aria-labelledby="phrases-title" className="bg-cream py-20 sm:py-24">
      <div className="shell">
        <SectionHeading
          id="phrases-title"
          kicker={t.phrases.kicker}
          title={t.phrases.title}
          description={t.phrases.intro}
          align="center"
        />

        {!speechSupported ? (
          <p className="mt-6 text-center text-xs font-semibold text-ink-soft">
            {t.phrases.unsupported}
          </p>
        ) : null}

        <div className="mt-10 overflow-x-auto rounded-2xl border border-gochujang/10 bg-white shadow-sm">
          <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
            <thead className="bg-cream-deep/70 text-xs uppercase tracking-wide text-ink-soft">
              <tr>
                <th scope="col" className="px-4 py-3 font-black">
                  {t.phrases.columns.korean}
                </th>
                {showRomanization ? (
                  <th scope="col" className="px-4 py-3 font-black">
                    {t.phrases.columns.romanization}
                  </th>
                ) : null}
                <th scope="col" className="px-4 py-3 font-black">
                  {t.phrases.columns.english}
                </th>
                <th scope="col" className="px-4 py-3 text-right font-black">
                  {t.phrases.columns.listen}
                </th>
              </tr>
            </thead>
            <tbody>
              {phrases.map((phrase) => (
                <tr key={phrase.id} className="border-t border-ink/5">
                  <td lang="ko" className="whitespace-nowrap px-4 py-3 text-base font-black">
                    {phrase.korean}
                  </td>
                  {showRomanization ? (
                    <td className="whitespace-nowrap px-4 py-3 text-xs font-semibold text-gochujang">
                      {phrase.romanization}
                    </td>
                  ) : null}
                  <td className="px-4 py-3 text-ink-soft">{phrase.english}</td>
                  <td className="px-4 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => speak(phrase.korean)}
                      aria-label={`${t.a11y.playPhrase}: ${phrase.korean}`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gochujang/20 bg-cream text-gochujang transition-colors hover:bg-gochujang hover:text-white"
                    >
                      <span aria-hidden="true">▶</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {language === 'ko' ? (
          <p className="mt-4 text-center text-xs text-ink-soft">{t.phrases.intro}</p>
        ) : null}
      </div>
    </section>
  );
}
