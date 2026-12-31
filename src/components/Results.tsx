import { useEffect, useRef, useState, type CSSProperties } from 'react';
import type { Results as ResultsContent } from '../content/types';
import { useOnScreen } from '../lib/motion';

/** The order the marks go out in: scattered, but the same every time. 0 is the one that stays. */
export function clearingOrder(count: number): number[] {
  const order = Array.from({ length: count }, (_, i) => i);
  let seed = 7;
  for (let i = count - 1; i > 0; i--) {
    seed = (seed * 16807) % 2147483647;
    const j = seed % (i + 1);
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

export default function Results({ results }: { results: ResultsContent }) {
  const marks = useRef<HTMLDivElement>(null);
  const onScreen = useOnScreen(marks, 0.6);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (onScreen) setSeen(true);
  }, [onScreen]);

  return (
    <section className="results" aria-label="Results">
      <div className="wrap">
        <div className="results-text">
          <p className="results-statement">{results.statement}</p>
          <p className="results-context">{results.context}</p>
        </div>
        {/* Decoration: the sentence beside it says the same thing. */}
        <div ref={marks} className={seen ? 'marks marks--clearing' : 'marks'} aria-hidden="true">
          {clearingOrder(results.before).map((turn, index) => (
            <span key={index} className={turn === 0 ? 'mark mark--stays' : 'mark'} style={{ '--turn': turn } as CSSProperties} />
          ))}
        </div>
        <ul className="results-others">
          {results.others.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
