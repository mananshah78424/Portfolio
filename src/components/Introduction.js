import { experience } from '@/data/experience';
import { links, site } from '@/data/site';
import { GithubIcon, LinkedinIcon, PaperPlaneIcon } from './icons';
import { ExternalLink } from './ui';

const currentJob = experience.find((job) => job.current);

const socials = [
  { label: 'github', href: links.github, Icon: GithubIcon, iconClass: 'text-white' },
  { label: 'linkedin', href: links.linkedin, Icon: LinkedinIcon, iconClass: 'text-accent-blue' },
  { label: 'email', href: links.email, Icon: PaperPlaneIcon, iconClass: 'text-white' },
];

export default function Introduction() {
  return (
    <header className="flex flex-col gap-6 pt-4 sm:flex-row sm:items-start sm:justify-between">
      <div className="animate-enter">
        <div className="flex flex-wrap items-baseline gap-x-2.5">
          <h1 className="text-xl font-bold text-white">{site.name}</h1>
          <span className="text-sm text-gray-5">{site.handle}</span>
        </div>
        <p className="mt-1 text-sm text-gray-5">
          {site.role}
          {currentJob && (
            <>
              {' at '}
              <ExternalLink
                href={currentJob.url}
                className="text-gray-7 decoration-accent-green/70 underline-offset-4 transition-colors hover:text-white hover:underline"
              >
                {currentJob.company.toLowerCase()}
              </ExternalLink>
            </>
          )}
        </p>
      </div>

      {/* Three equal columns so the links sit evenly spaced at every width. */}
      <ul className="grid grid-cols-3 gap-2 font-mono text-xs text-gray-5 sm:w-80">
        {socials.map(({ label, href, Icon, iconClass }, index) => {
          const isExternal = href.startsWith('http');
          return (
            <li
              key={label}
              className="animate-enter"
              style={{ animationDelay: `${120 + index * 70}ms` }}
            >
              <a
                href={href}
                {...(isExternal && { target: '_blank', rel: 'noopener noreferrer' })}
                className="group flex items-center justify-center gap-2 rounded-full border border-gray-2/70 px-3 py-2 transition-[color,border-color,translate] duration-300 hover:-translate-y-0.5 hover:border-gray-4 hover:text-white"
              >
                <Icon size={16} className={`${iconClass} group-hover:animate-shake`} />
                {label}
              </a>
            </li>
          );
        })}
      </ul>
    </header>
  );
}
