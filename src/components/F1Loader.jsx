import { useEffect, useState } from 'react';

export default function F1Loader({ onComplete }) {
  const [litColumns, setLitColumns] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isFading, setIsFading] = useState(false);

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
        if (onComplete) onComplete();
      }, 6600)
    );

    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div
      className={`f1-overlay${isFading ? ' f1-overlay-exit' : ''}`}
      role="status"
      aria-live="polite"
      aria-label={`${progress}%`}
    >
      <div className="f1-gantry">
        {[0, 1, 2, 3, 4].map((colIndex) => {
          const isColumnLit = colIndex < litColumns;
          return (
            <div className="f1-column" key={colIndex}>
              {[0, 1, 2, 3].map((rowIndex) => {
                const isLit = isColumnLit && rowIndex >= 2;
                return (
                  <span
                    key={rowIndex}
                    className={`f1-lamp${isLit ? ' f1-lamp-on' : ''}`}
                  />
                );
              })}
            </div>
          );
        })}
      </div>

      <div className="f1-counter">
        <span className="f1-percent">{progress}</span>
        <span className="f1-symbol">%</span>
      </div>
    </div>
  );
}