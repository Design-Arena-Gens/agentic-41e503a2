"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import styles from "./FocusTimer.module.css";

type FocusTimerProps = {
  durationMinutes: number;
};

export function FocusTimer({ durationMinutes }: FocusTimerProps) {
  const totalSeconds = durationMinutes * 60;
  const [remainingSeconds, setRemainingSeconds] = useState(totalSeconds);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    setRemainingSeconds(totalSeconds);
  }, [totalSeconds]);

  useEffect(() => {
    if (isRunning && remainingSeconds > 0) {
      intervalRef.current = setInterval(() => {
        setRemainingSeconds((prev) => prev - 1);
      }, 1000);
    }

    if (!isRunning && intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning, remainingSeconds]);

  useEffect(() => {
    if (remainingSeconds <= 0) {
      setIsRunning(false);
    }
  }, [remainingSeconds]);

  const formattedTime = useMemo(() => {
    const minutes = Math.floor(remainingSeconds / 60);
    const seconds = remainingSeconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  }, [remainingSeconds]);

  const progress = useMemo(() => {
    return ((totalSeconds - remainingSeconds) / totalSeconds) * 100;
  }, [remainingSeconds, totalSeconds]);

  const handleStartPause = () => {
    if (remainingSeconds <= 0) {
      setRemainingSeconds(totalSeconds);
    }
    setIsRunning((prev) => !prev);
  };

  const handleReset = () => {
    setIsRunning(false);
    setRemainingSeconds(totalSeconds);
  };

  return (
    <section className={styles.timerCard}>
      <div className={styles.timerHeader}>
        <h3>फोकस टाइमर</h3>
        <span>{durationMinutes} मिनिटांचा पोमोडोरो</span>
      </div>
      <div className={styles.timeDisplay} aria-live="polite">
        {formattedTime}
      </div>
      <div className={styles.progress} aria-hidden>
        <div className={styles.progressBar} style={{ width: `${progress}%` }} />
      </div>
      <p className={styles.statusText}>
        {isRunning ? "एकाग्र रहा — टाइमर सुरु आहे." : "तयार आहात? अभ्यास मोड सुरु करा."}
      </p>
      <div className={styles.controls}>
        <button className={styles.button} onClick={handleStartPause}>
          {isRunning ? "थांबवा" : "सुरु करा"}
        </button>
        <button className={`${styles.button} ${styles.secondary}`} onClick={handleReset}>
          रिसेट
        </button>
      </div>
    </section>
  );
}
