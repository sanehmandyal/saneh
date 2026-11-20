import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

// Types and deletes each word in turn. Falls back to a simple swap for reduced-motion users.
export default function Typewriter({ words, className = "" }) {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [text, setText] = useState(reduce ? words[0] : "");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduce) {
      const t = setInterval(() => setI((n) => (n + 1) % words.length), 2600);
      return () => clearInterval(t);
    }
    const word = words[i % words.length];
    const done = !deleting && text === word;
    const empty = deleting && text === "";
    const delay = done ? 1600 : empty ? 300 : deleting ? 35 : 70;
    const t = setTimeout(() => {
      if (done) setDeleting(true);
      else if (empty) { setDeleting(false); setI((n) => (n + 1) % words.length); }
      else setText(word.slice(0, text.length + (deleting ? -1 : 1)));
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, i, words, reduce]);

  const shown = reduce ? words[i % words.length] : text;
  return (
    <span className={className} aria-live="off">
      <span className="sr-only">{words.join(", ")}</span>
      <span aria-hidden="true">{shown}</span>
      {!reduce && <span aria-hidden="true" className="ml-0.5 inline-block w-[2px] animate-blink bg-accent align-middle">&nbsp;</span>}
    </span>
  );
}
