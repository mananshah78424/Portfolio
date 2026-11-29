/** Small building blocks shared by every section of the page. */

export function ExternalLink({ href, children, ...props }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
      {children}
    </a>
  );
}

/**
 * A page section. The heading stays right-aligned in the section's colour, with a faint
 * rule in the same colour running in from the left.
 * `accent` must be a full class name (e.g. "text-accent-blue") so Tailwind can see it.
 */
export function Section({ title, accent, children }) {
  const id = title.replaceAll(' ', '-');

  return (
    <section aria-labelledby={id} className="mt-20 scroll-mt-8">
      <h2 id={id} className={`flex items-center gap-4 font-mono text-[18px] font-bold ${accent}`}>
        <span aria-hidden="true" className="h-px flex-1 bg-current opacity-30" />
        {title}
      </h2>
      {children}
    </section>
  );
}

/**
 * Renders a string where `**text**` marks the numbers and outcomes a reader should catch
 * while skimming; those parts are set in white.
 */
export function Emphasis({ text }) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, index) =>
    part.startsWith('**') ? (
      <strong key={index} className="font-medium text-gray-8">
        {part.slice(2, -2)}
      </strong>
    ) : (
      part
    )
  );
}
