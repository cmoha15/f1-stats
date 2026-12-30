import { useEffect, useRef, useState } from 'react';
import racingTrack from '../assets/racing-track.jpg';

const COLUMNS = [0, 1, 2, 3, 4];
const ROWS = [0, 1, 2, 3];

export default function F1Loader({ onComplete }) {
  const [litColumns, setLitColumns] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isFading, setIsFading] = useState(false);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    const timers = [];

    for (let step = 1; step <= 5; step++) {
      timers.push(
        setTimeout(() => {
          setLitColumns(step);
          setProgress(step * 20);
        }, step * 1000)
      );
    }

    timers.push(
      setTimeout(() => {
        setLitColumns(0);
      }, 6000)
    );

    timers.push(
      setTimeout(() => {
        setIsFading(true);
      }, 6250)
    );

    timers.push(
      setTimeout(() => {
        onCompleteRef.current?.();
      }, 6600)
    );

    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={`Loading F1 statistics: ${progress}%`}
      style={{ backgroundImage: `url(${racingTrack})` }}
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center gap-8 bg-[#071630] bg-cover bg-center bg-no-repeat font-[system-ui,-apple-system,BlinkMacSystemFont,'Segoe_UI',sans-serif] transition-opacity duration-[350ms] ease-in-out ${
        isFading ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div className="flex gap-[clamp(8px,2vw,14px)] [direction:ltr]">
        {COLUMNS.map((colIndex) => {
          const isColumnLit = colIndex < litColumns;
          return (
            <div
              key={colIndex}
              className="f1-column flex flex-col gap-[clamp(8px,1.8vw,12px)] rounded-[10px] border border-[#2b2f38] p-[clamp(8px,1.8vw,12px)]"
            >
              {ROWS.map((rowIndex) => {
                const isLit = isColumnLit && rowIndex >= 2;
                return (
                  <span
                    key={rowIndex}
                    className={`f1-lamp block h-[clamp(32px,8vw,48px)] w-[clamp(32px,8vw,48px)] rounded-full${
                      isLit ? ' f1-lamp-on' : ''
                    }`}
                  />
                );
              })}
            </div>
          );
        })}
      </div>

      <div className="inline-flex items-baseline leading-none text-[#0d0e11] select-none [direction:ltr]">
        <span className="min-w-[3ch] text-right text-[clamp(2.4rem,6vw,4rem)] font-extrabold tracking-[-0.02em] tabular-nums">
          {progress}
        </span>
        <span className="ml-1 text-[clamp(1rem,2.5vw,1.5rem)] font-bold opacity-75">
          %
        </span>
      </div>
    </div>
  );
}
