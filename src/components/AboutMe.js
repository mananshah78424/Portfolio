import Image from 'next/image';
import me from '@/assets/me.jpg';
import { site } from '@/data/site';

// "a, b, and c" with a proper Oxford comma, no matter how long the list gets.
const listFormat = new Intl.ListFormat('en', { style: 'long', type: 'conjunction' });

/**
 * The intro with the polaroid floated to the right. On desktop the text column (45ch) never
 * reaches the photo, so it reads as two columns; on phones the smaller photo sits beside the
 * first lines and the text wraps around it. `flow-root` keeps the float inside the section.
 */
export default function AboutMe() {
  return (
    <section className="mt-16 flow-root">
      <Polaroid />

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

/** A slightly tilted instant photo with a handwritten caption; it straightens on hover. */
function Polaroid() {
  return (
    <div
      className="float-right mb-3 ml-5 w-28 animate-enter sm:mr-2 sm:mb-0 sm:ml-10 sm:w-48"
      style={{ animationDelay: '450ms' }}
    >
      <figure className="rotate-3 rounded-sm bg-stone-100 p-1.5 shadow-2xl shadow-black/50 transition-[rotate,translate] duration-500 ease-out-soft hover:-translate-y-1 hover:rotate-0 sm:p-2">
        <Image
          src={me}
          alt={`${site.name} smiling, arms crossed`}
          sizes="(min-width: 640px) 176px, 100px"
          placeholder="blur"
          priority
          className="aspect-[4/5] w-full rounded-[2px] object-cover object-[50%_22%]"
        />
        <figcaption className="pt-1 pb-0.5 text-center font-hand text-[14px] leading-none text-stone-700 sm:pt-1.5 sm:text-[18px]">
          hi, i&apos;m manan
        </figcaption>
      </figure>
    </div>
  );
}
