interface SectionHeadingProps {
  id: string;
  kicker: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({
  id,
  kicker,
  title,
  description,
  align = 'left',
}: SectionHeadingProps) {
  const alignment = align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl';

  return (
    <div className={alignment} data-reveal>
      <p className="kicker">{kicker}</p>
      <h2
        id={id}
        className="mt-3 text-3xl font-black leading-tight text-ink sm:text-4xl md:text-5xl"
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-ink-soft sm:text-lg">{description}</p>
      ) : null}
    </div>
  );
}
