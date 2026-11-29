import { site } from '@/data/site';

// "a, b, and c" with a proper Oxford comma, no matter how long the list gets.
const listFormat = new Intl.ListFormat('en', { style: 'long', type: 'conjunction' });

export default function AboutMe() {
  return (
    <section className="mt-16">
      {/* Inline delays: the `animation` shorthand in animate-enter would reset a class-based delay. */}
      <p className="max-w-[45ch] animate-enter text-gray-7" style={{ animationDelay: '200ms' }}>
        {site.intro}
      </p>

      <div className="mt-8 animate-enter" style={{ animationDelay: '350ms' }}>
        <p className="font-mono text-xs text-gray-5">currently tinkering with</p>
        <p className="mt-1 max-w-[44ch] animate-write font-hand text-[20px] leading-snug text-accent-orange">
          {listFormat.format(site.tinkering)}
        </p>
      </div>
    </section>
  );
}
