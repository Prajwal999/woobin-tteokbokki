import { useId, type ReactNode } from 'react';

interface KoreanWordProps {
  children: ReactNode;
  hint: string;
}

export function KoreanWord({ children, hint }: KoreanWordProps) {
  const id = useId();

  return (
    <span
      tabIndex={0}
      aria-describedby={id}
      className="korean-word relative inline-block cursor-help rounded-sm font-bold text-gochujang decoration-gochujang/40 decoration-dotted underline-offset-4"
    >
      {children}
      <span id={id} role="tooltip" className="korean-word-tooltip">
        {hint}
      </span>
    </span>
  );
}
