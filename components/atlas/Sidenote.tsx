import type { ReactNode } from "react";

/**
 * Tufte-style sidenote. Must sit inside a `relative` paragraph whose column leaves
 * ~18rem free on the right at xl; below that, the number toggles the note inline.
 */
export function Sidenote({ n, children }: { n: number; children: ReactNode }) {
  const id = `sn-${n}`;
  return (
    <>
      <label htmlFor={id} className="ml-0.5 cursor-pointer align-super font-mono text-[0.6em] text-signal xl:cursor-default">
        {n}
      </label>
      <input id={id} type="checkbox" className="peer sr-only xl:hidden" />
      <span className="my-3 hidden border-l border-signal pl-3 text-sm leading-relaxed text-muted peer-checked:block xl:absolute xl:-right-[18rem] xl:my-0 xl:block xl:w-60 xl:border-l-0 xl:pl-0">
        <span className="caption mr-2 text-signal">{n}</span>
        {children}
      </span>
    </>
  );
}
