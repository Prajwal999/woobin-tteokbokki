import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

const STORAGE_KEY = 'woobin-romanization';

function readStoredPreference(): boolean | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === 'on') return true;
    if (stored === 'off') return false;
  } catch {
    return null;
  }
  return null;
}

interface RomanizationContextValue {
  showRomanization: boolean;
  toggleRomanization: () => void;
}

const RomanizationContext = createContext<RomanizationContextValue | null>(null);

export function RomanizationProvider({ children }: { children: ReactNode }) {
  const [showRomanization, setShowRomanization] = useState<boolean>(
    () => readStoredPreference() ?? true,
  );

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, showRomanization ? 'on' : 'off');
    } catch {
      return;
    }
  }, [showRomanization]);

  const toggleRomanization = useCallback(() => {
    setShowRomanization((current) => !current);
  }, []);

  const value = useMemo(
    () => ({ showRomanization, toggleRomanization }),
    [showRomanization, toggleRomanization],
  );

  return (
    <RomanizationContext.Provider value={value}>{children}</RomanizationContext.Provider>
  );
}

export function useRomanization(): RomanizationContextValue {
  const context = useContext(RomanizationContext);
  if (!context) {
    throw new Error('useRomanization must be used inside a RomanizationProvider');
  }
  return context;
}
