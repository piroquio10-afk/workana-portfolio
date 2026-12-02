import { createElement, Fragment, type ElementType } from "react";
import { cn } from "@/lib/utils";

export interface SplitPart {
  text: string;
  className?: string;
}

interface SplitTextProps {
  /** Plain text, or styled segments (e.g. an italic serif accent word). */
  text: string | SplitPart[];
  as?: ElementType;
  className?: string;
  /** Class applied to every animated inner span (e.g. gradient text). */
  innerClassName?: string;
  /** Split into characters instead of words. */
  chars?: boolean;
  /**
   * "auto"   → revealed on scroll by <ScrollReveals />
   * "manual" → animated by the owning component's own timeline
   */
  mode?: "auto" | "manual";
  /** Insert a line break before the segment at this index. */
  breakBefore?: number[];
  id?: string;
}

/**
 * Server-rendered split text: words (or characters) are wrapped in masked spans so GSAP can
 * slide them in without layout shift. Screen readers get the plain sentence.
 */
export function SplitText({
  text,
  as = "span",
  className,
  innerClassName,
  chars = false,
  mode = "auto",
  breakBefore = [],
  id,
}: SplitTextProps) {
  const parts: SplitPart[] = typeof text === "string" ? [{ text }] : text;
  const plain = parts.map((p) => p.text).join(" ");

  const content = (
    <>
      <span className="sr-only">{plain}</span>
      <span aria-hidden="true">
        {parts.map((part, pi) => {
          const words = part.text.split(" ").filter(Boolean);
          return (
            <Fragment key={pi}>
              {breakBefore.includes(pi) && <br />}
              {words.map((word, wi) => (
                <Fragment key={wi}>
                  <span className="split-word inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
                    {chars ? (
                      word.split("").map((c, ci) => (
                        <span key={ci} className={cn("split-inner inline-block will-change-transform", innerClassName, part.className)}>
                          {c}
                        </span>
                      ))
                    ) : (
                      <span className={cn("split-inner inline-block will-change-transform", innerClassName, part.className)}>
                        {word}
                      </span>
                    )}
                  </span>
                  {!(wi === words.length - 1 && (pi === parts.length - 1 || breakBefore.includes(pi + 1))) && " "}
                </Fragment>
              ))}
            </Fragment>
          );
        })}
      </span>
    </>
  );

  return createElement(as, { className, id, "data-split": mode }, content);
}
