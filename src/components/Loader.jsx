import { useEffect, useState } from "react";

function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const duration = 1800;
    const intervalTime = 30;
    const increment = 100 / (duration / intervalTime);

    const interval = setInterval(() => {
      setProgress((previous) => {
        const next = previous + increment;

        if (next >= 100) {
          clearInterval(interval);

          setTimeout(() => {
            onComplete();
          }, 300);

          return 100;
        }

        return next;
      });
    }, intervalTime);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="loader">
      <div className="loader-inner">
        <div className="loader-top">
          <span>AJ.</span>
          <span>PORTFOLIO / 2026</span>
        </div>

        <div className="loader-center">
          <div className="loader-counter">
            {Math.floor(progress).toString().padStart(2, "0")}
            <span>%</span>
          </div>

          <div className="loader-title">
            ADITYA
            <br />
            <span>JAGADALE</span>
          </div>
        </div>

        <div className="loader-bottom">
          <span>INITIALIZING EXPERIENCE</span>

          <div className="loader-bar">
            <div
              className="loader-progress"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Loader;