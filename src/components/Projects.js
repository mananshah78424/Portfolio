import Image, { getImageProps } from 'next/image';
import { projects } from '@/data/projects';
import AutoplayVideo from './AutoplayVideo';
import { HoverItem, HoverList } from './HoverList';
import { Emphasis, ExternalLink, Section } from './ui';

// The media column is 2/5 of the row from `sm` up (about 290px at the page's max width).
const MEDIA_SIZES = '(min-width: 768px) 290px, (min-width: 640px) 38vw, calc(100vw - 32px)';

/**
 * Projects as rows with their diagram or screenshot on the left, matching the work list's
 * sliding hover highlight. Stacked (media first) on phones.
 */
export default function Projects() {
  return (
    <Section title="projects" accent="text-accent-orange">
      <HoverList className="-mx-3 mt-6">
        {projects.map((project, index) => (
          <HoverItem key={project.name} index={index} className="group reveal">
            <ProjectRow project={project} />
          </HoverItem>
        ))}
      </HoverList>
    </Section>
  );
}

const linkClass =
  'text-xs text-gray-5 underline decoration-gray-3 underline-offset-4 transition-colors hover:text-white hover:decoration-accent-orange focus-visible:outline-accent-orange';

function ProjectRow({ project }) {
  return (
    <div className="grid gap-5 px-3 py-5 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:gap-6">
      <ProjectMedia project={project} />

      <div className="min-w-0">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h3>
            <ExternalLink
              href={project.repo}
              className="text-[15px] font-semibold text-accent-orange underline-offset-4 hover:underline focus-visible:outline-accent-orange"
            >
              {project.name}
            </ExternalLink>
          </h3>
          <div className="flex gap-4">
            <ExternalLink
              href={project.demo}
              aria-label={`${project.name} demo`}
              className={linkClass}
            >
              demo
            </ExternalLink>
            <ExternalLink
              href={project.repo}
              aria-label={`${project.name} repo`}
              className={linkClass}
            >
              repo
            </ExternalLink>
          </div>
        </div>
        <p className="mt-0.5 text-xs text-gray-5">{project.tagline}</p>

        <p className="mt-3 font-sans text-sm leading-relaxed text-gray-6">
          <Emphasis text={project.blurb} />
        </p>
        <p className="mt-3 text-[11px] text-gray-4">{project.stack.join(' / ')}</p>
      </div>
    </div>
  );
}

/** Diagram, screenshot or looping clip in a quiet frame; it eases forward on row hover. */
function ProjectMedia({ project }) {
  const frame = 'self-start overflow-hidden rounded-lg bg-gray-1 ring-1 ring-white/10';
  const media =
    'block h-auto w-full transition-transform duration-700 ease-out-soft group-hover:scale-[1.03]';

  if (project.video) {
    // A <video> poster takes a single URL, so ask next/image for one optimized width.
    const { props: poster } = getImageProps({ src: project.preview.src, alt: '', width: 400 });

    return (
      <div className={frame}>
        <AutoplayVideo
          src={project.video}
          poster={poster.src}
          width={project.preview.src.width}
          height={project.preview.src.height}
          label={project.preview.alt}
          className={media}
        />
      </div>
    );
  }

  return (
    <div className={frame}>
      <Image
        src={project.preview.src}
        alt={project.preview.alt}
        sizes={MEDIA_SIZES}
        placeholder="blur"
        className={media}
      />
    </div>
  );
}
