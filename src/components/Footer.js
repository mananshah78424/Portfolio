import { links, site } from '@/data/site';
import { DownloadIcon } from './icons';
import { ExternalLink } from './ui';

const builtWithColors = ['text-accent-orange', 'text-accent-green', 'text-accent-yellow'];

/** Resume and credits. Social links live in the header, so they aren't repeated here. */
export default function Footer() {
  const lastIndex = site.builtWith.length - 1;

  return (
    <footer className="reveal mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-gray-2/70 pt-8">
      <ExternalLink
        href={links.resume}
        className="flex items-center gap-2 rounded-full bg-foreground px-[15px] py-[6px] text-[0.8rem] font-bold text-background transition-transform duration-200 ease-in-out hover:-translate-y-1"
      >
        Resume
        <DownloadIcon />
      </ExternalLink>

      <p className="text-xs text-gray-5">
        built with{' '}
        {site.builtWith.map((tool, index) => (
          <span key={tool} className={builtWithColors[index % builtWithColors.length]}>
            {index === lastIndex ? `and ${tool}` : `${tool}, `}
          </span>
        ))}
      </p>
    </footer>
  );
}
