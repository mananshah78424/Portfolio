'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { CaretLeftIcon, CaretRightIcon, XIcon } from './icons';

// The shared name that lets the browser morph a thumbnail into the lightbox photo and back.
const MORPH = 'lens-photo';

function canMorph() {
  return (
    typeof document !== 'undefined' &&
    'startViewTransition' in document &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/**
 * A two-row photo grid that scrolls sideways. Clicking one grows it out of the strip into a full-screen
 * <dialog> using the View Transitions API, and closing shrinks it back into place. Arrow keys
 * or the side buttons move between photos. Browsers without view transitions get a quick pop.
 */
export default function PhotoGallery({ photos }) {
  const stripRef = useRef(null);
  const dialogRef = useRef(null);
  const thumbs = useRef([]);
  const [active, setActive] = useState(null);
  const [morphs, setMorphs] = useState(false);
  const [edges, setEdges] = useState({ start: true, end: false });
  const photo = active === null ? null : photos[active];

  useEffect(() => setMorphs(canMorph()), []);

  function updateEdges() {
    const strip = stripRef.current;
    if (!strip) return;
    setEdges({
      start: strip.scrollLeft <= 4,
      end: strip.scrollLeft + strip.clientWidth >= strip.scrollWidth - 4,
    });
  }

  function scrollStrip(direction) {
    const strip = stripRef.current;
    strip?.scrollBy({ left: direction * strip.clientWidth * 0.8, behavior: 'smooth' });
  }

  function open(index) {
    const thumb = thumbs.current[index];
    if (!canMorph() || !thumb) {
      setActive(index);
      dialogRef.current?.showModal();
      return;
    }
    // The thumbnail owns the name in the "before" snapshot, the lightbox photo in the "after".
    thumb.style.viewTransitionName = MORPH;
    document.startViewTransition(() => {
      thumb.style.viewTransitionName = '';
      flushSync(() => setActive(index));
      dialogRef.current?.showModal();
    });
  }

  function close() {
    const dialog = dialogRef.current;
    if (!dialog?.open) return;
    const thumb = thumbs.current[active];
    if (!canMorph() || !thumb) {
      dialog.close();
      return;
    }
    const transition = document.startViewTransition(() => {
      dialog.close();
      thumb.style.viewTransitionName = MORPH;
    });
    transition.finished.finally(() => {
      thumb.style.viewTransitionName = '';
    });
  }

  function step(delta) {
    const next = (index) => (index + delta + photos.length) % photos.length;
    if (!canMorph()) {
      setActive(next);
      return;
    }
    document.startViewTransition(() => flushSync(() => setActive(next)));
  }

  function handleKeyDown(event) {
    if (event.key === 'ArrowRight') step(1);
    if (event.key === 'ArrowLeft') step(-1);
  }

  return (
    <>
      <ul
        ref={stripRef}
        onScroll={updateEdges}
        // Two rows that fill column by column and scroll sideways: three columns (six photos)
        // show at once on desktop, and the rest slide in.
        className="no-scrollbar -mx-4 mt-8 grid snap-x snap-mandatory scroll-px-4 auto-cols-max grid-flow-col grid-rows-2 gap-3 overflow-x-auto px-4 pb-1 [mask-image:linear-gradient(to_right,transparent,black_16px,black_calc(100%-16px),transparent)]"
      >
        {photos.map((item, index) => (
          <li key={item.src.src} className="snap-start">
            <button
              type="button"
              onClick={() => open(index)}
              aria-label={`Open photo: ${item.alt}`}
              className="group/photo relative block aspect-[3/4] h-52 cursor-zoom-in overflow-hidden rounded-lg sm:h-[15.5rem]"
            >
              <Image
                ref={(element) => {
                  thumbs.current[index] = element;
                }}
                src={item.src}
                alt={item.alt}
                sizes="(min-width: 640px) 190px, 160px"
                placeholder="blur"
                className="size-full object-cover transition-transform duration-700 ease-out group-hover/photo:scale-[1.04]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 bg-linear-to-t from-black/70 to-transparent px-3 pt-10 pb-2 text-left font-hand text-[20px] text-white opacity-0 transition-opacity duration-300 group-hover/photo:opacity-100 group-focus-visible/photo:opacity-100 pointer-coarse:opacity-100"
              >
                {item.caption}
              </span>
            </button>
          </li>
        ))}
      </ul>

      {/* Mouse wheels scroll vertically, so give desktop visitors a way to move the strip. */}
      <div className="mt-3 flex justify-end gap-2 pointer-coarse:hidden">
        <StripButton
          label="Scroll photos left"
          disabled={edges.start}
          onClick={() => scrollStrip(-1)}
        >
          <CaretLeftIcon size={14} />
        </StripButton>
        <StripButton
          label="Scroll photos right"
          disabled={edges.end}
          onClick={() => scrollStrip(1)}
        >
          <CaretRightIcon size={14} />
        </StripButton>
      </div>

      <dialog
        ref={dialogRef}
        aria-label={photo ? photo.alt : 'Photo viewer'}
        onClose={() => setActive(null)}
        onCancel={(event) => {
          // Escape: run the shrink-back transition instead of closing instantly.
          event.preventDefault();
          close();
        }}
        onKeyDown={handleKeyDown}
        // A click that lands on the dialog itself (not the photo or a button) is a backdrop click.
        onClick={(event) => event.target === event.currentTarget && close()}
        className="m-auto max-h-none max-w-none bg-transparent p-4 text-gray-7 backdrop:bg-black/85 backdrop:backdrop-blur-sm open:flex"
      >
        {photo && (
          <figure className={`flex flex-col items-center gap-3 ${morphs ? '' : 'animate-pop'}`}>
            <Image
              src={photo.src}
              alt={photo.alt}
              sizes="(min-width: 1024px) 960px, 92vw"
              placeholder="blur"
              style={{ viewTransitionName: MORPH }}
              className="h-auto max-h-[78vh] w-auto max-w-[min(92vw,960px)] rounded-lg"
            />
            <figcaption className="flex w-full items-baseline justify-between gap-4">
              <span className="font-hand text-[22px] text-white">{photo.caption}</span>
              <span className="text-xs text-gray-5 tabular-nums">
                {active + 1} / {photos.length}
              </span>
            </figcaption>
          </figure>
        )}

        <LightboxButton label="Close" onClick={close} className="top-4 right-4" autoFocus>
          <XIcon size={18} />
        </LightboxButton>
        <LightboxButton
          label="Previous photo"
          onClick={() => step(-1)}
          className="top-1/2 left-4 -translate-y-1/2"
        >
          <CaretLeftIcon size={18} />
        </LightboxButton>
        <LightboxButton
          label="Next photo"
          onClick={() => step(1)}
          className="top-1/2 right-4 -translate-y-1/2"
        >
          <CaretRightIcon size={18} />
        </LightboxButton>
      </dialog>
    </>
  );
}

function StripButton({ label, children, ...props }) {
  return (
    <button
      type="button"
      aria-label={label}
      className="rounded-full border border-gray-2/70 p-2 text-gray-5 transition-colors hover:border-gray-4 hover:text-white disabled:pointer-events-none disabled:opacity-30"
      {...props}
    >
      {children}
    </button>
  );
}

function LightboxButton({ label, className, children, ...props }) {
  return (
    <button
      type="button"
      aria-label={label}
      className={`fixed rounded-full bg-white/10 p-3 text-white backdrop-blur transition-colors hover:bg-white/20 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
