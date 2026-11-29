import Image from 'next/image';

/*
 * Tile colours per company. Full class names so Tailwind can see them. The tone also
 * sits behind a real logo, so pick the one the logo reads best on.
 */
const tones = {
  teal: 'bg-teal-950/70 text-teal-200 ring-teal-300/20 group-hover:ring-teal-300/40',
  blue: 'bg-blue-950/70 text-blue-200 ring-blue-300/20 group-hover:ring-blue-300/40',
  mono: 'bg-black text-gray-8 ring-white/15 group-hover:ring-white/30',
  // App-icon style white tile, for logos drawn in dark ink (or on a white square).
  light: 'bg-white text-black ring-white/20 group-hover:ring-white/60',
  neutral: 'bg-gray-1 text-gray-7 ring-gray-2 group-hover:ring-gray-3',
};

/**
 * A 36px rounded-square tile: the company's logo if the job has one (a static import),
 * otherwise its initial(s) as a monogram. Decorative, since the name sits right beside it.
 */
export default function CompanyLogo({ company, logo, initials, tone = 'neutral' }) {
  const tile = `flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-[9px] ring-1 ring-inset transition-shadow duration-300 ${tones[tone] ?? tones.neutral}`;

  if (logo) {
    return (
      <span className={`${tile} p-1.5`}>
        <Image src={logo} alt="" width={40} height={40} className="size-full object-contain" />
      </span>
    );
  }

  return (
    <span aria-hidden="true" className={`${tile} text-[15px] font-semibold tracking-tight`}>
      {initials ?? company.charAt(0)}
    </span>
  );
}
