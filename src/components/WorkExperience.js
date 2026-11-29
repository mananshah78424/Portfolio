import { experience } from '@/data/experience';
import CompanyLogo from './CompanyLogo';
import { HoverItem, HoverList } from './HoverList';
import { Emphasis, Section } from './ui';

/**
 * Work history as flat rows: logo, company, title and dates, one line of impact, a few
 * small points and the stack. Each row links to the company; a single highlight glides
 * between rows on hover.
 */
export default function WorkExperience() {
  return (
    <Section title="work experience" accent="text-accent-blue">
      <HoverList className="-mx-3 mt-6">
        {experience.map((job, index) => (
          <HoverItem key={job.company} index={index} className="reveal">
            <JobRow job={job} />
          </HoverItem>
        ))}
      </HoverList>
    </Section>
  );
}

function JobRow({ job }) {
  // Newest first in the data; shown oldest → newest so a promotion reads as a step up.
  const roles = [...job.roles].reverse();

  return (
    <a
      href={job.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex gap-4 rounded-xl px-3 py-4"
    >
      <CompanyLogo company={job.company} logo={job.logo} tone={job.tone} />

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
          <h3 className="flex items-center gap-2 text-[15px] font-semibold text-white">
            {job.company}
            <span
              aria-hidden="true"
              className="text-xs text-gray-5 opacity-0 transition-[opacity,translate] duration-300 group-hover:translate-x-0.5 group-hover:opacity-100 group-focus-visible:opacity-100"
            >
              ↗
            </span>
          </h3>
          <p className="text-xs text-gray-5 tabular-nums">{job.period}</p>
        </div>

        <p className="mt-0.5 text-xs text-gray-5">
          {roles.map((role, index) => (
            <span key={role}>
              {index > 0 && ' → '}
              <span className={index === roles.length - 1 ? 'text-gray-7' : undefined}>{role}</span>
            </span>
          ))}
        </p>

        <p className="mt-2 max-w-[62ch] font-sans text-sm leading-relaxed text-gray-6">
          <Emphasis text={job.impact} />
        </p>

        {job.points?.length > 0 && (
          <ul className="mt-2 max-w-[62ch] space-y-1 font-sans text-[13px] leading-relaxed text-gray-5">
            {job.points.map((point) => (
              <li key={point} className="flex gap-2.5">
                <span aria-hidden="true" className="mt-[0.7em] h-px w-2.5 shrink-0 bg-gray-3" />
                <span>
                  <Emphasis text={point} />
                </span>
              </li>
            ))}
          </ul>
        )}

        {job.stack?.length > 0 && (
          <p className="mt-3 text-[11px] text-gray-4">{job.stack.join(' / ')}</p>
        )}
      </div>
    </a>
  );
}
