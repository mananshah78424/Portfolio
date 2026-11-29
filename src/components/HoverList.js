'use client';

import { createContext, useContext, useEffect, useRef, useState } from 'react';

const HoverContext = createContext(null);

/**
 * A list whose hover highlight is one shared surface that glides from row to row: it measures
 * the hovered row and moves there with a CSS transition. Rows are <HoverItem>s rendered by the
 * server and passed in as children.
 */
export function HoverList({ className = '', children }) {
  const listRef = useRef(null);
  const [hovered, setHovered] = useState(null);
  const [box, setBox] = useState(null);

  // Move the highlight onto the hovered row. A page scroll clears it: the pointer hasn't
  // moved, so no pointerleave fires, and the highlight would linger under a row it's left.
  useEffect(() => {
    if (hovered === null) return;
    const row = listRef.current?.children[hovered];
    if (row) setBox({ top: row.offsetTop, height: row.offsetHeight });

    const clear = () => setHovered(null);
    window.addEventListener('scroll', clear, { passive: true, once: true });
    return () => window.removeEventListener('scroll', clear);
  }, [hovered]);

  return (
    <HoverContext.Provider value={setHovered}>
      <div className={`relative ${className}`}>
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 top-0 rounded-xl bg-gray-1 transition-[translate,height,opacity] duration-300 ease-out-soft ${
            hovered !== null && box ? 'opacity-100' : 'opacity-0'
          }`}
          style={box ? { translate: `0 ${box.top}px`, height: box.height } : undefined}
        />
        <ul
          ref={listRef}
          className="relative"
          onPointerLeave={() => setHovered(null)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setHovered(null);
          }}
        >
          {children}
        </ul>
      </div>
    </HoverContext.Provider>
  );
}

/** One row of a <HoverList>. Hover or keyboard focus moves the shared highlight here. */
export function HoverItem({ index, className = '', children }) {
  const setHovered = useContext(HoverContext);

  return (
    <li
      className={className}
      onPointerEnter={() => setHovered(index)}
      onFocus={() => setHovered(index)}
    >
      {children}
    </li>
  );
}
