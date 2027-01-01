import { useState } from 'react';

interface PageHeaderProps {
  title: string;
  backgroundImage: string;
  objectPosition?: string;
}

export function PageHeader({
  title,
  backgroundImage,
  objectPosition = 'center',
}: PageHeaderProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section className="relative h-[300px] sm:h-[360px] lg:h-[420px] w-full overflow-hidden flex items-center justify-center bg-[#1A1D21]">
      {!imgFailed && (
        <img
          src={backgroundImage}
          alt={title}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          style={{ objectPosition }}
          className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
        />
      )}

      {/* Deep refined dark scrim with faint maroon edge tint */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-[#14171A]/70 via-[#1A1D21]/62 to-[#1A1D21]/78 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-tr from-[#6E1F2E]/30 via-transparent to-transparent pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 text-center">
        <h1 className="text-[clamp(2.75rem,7vw,5.25rem)] font-extrabold tracking-[-0.03em] leading-none text-white drop-shadow-sm">
          {title}
        </h1>
      </div>
    </section>
  );
}
