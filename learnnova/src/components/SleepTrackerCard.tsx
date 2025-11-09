"use client";

import dayjs from "dayjs";
import { FormEvent, useMemo, useState } from "react";
import styles from "./SleepTracker.module.css";
import { useAppData } from "@/context/AppDataContext";

const qualityLabels = ["कमकुवत", "सामान्य", "ठीकठाक", "उत्कृष्ट", "अप्रतिम"];

export function SleepTrackerCard() {
  const { sleepEntries, updateSleepEntry } = useAppData();
  const todayKey = dayjs().format("YYYY-MM-DD");
  const [sleepStart, setSleepStart] = useState("23:00");
  const [wakeTime, setWakeTime] = useState("06:30");
  const [quality, setQuality] = useState(4);
  const [note, setNote] = useState("");
  const [error, setError] = useState<string | null>(null);

  const todaysEntry = sleepEntries[todayKey];

  const lastEntries = useMemo(
    () =>
      Object.entries(sleepEntries)
        .sort((a, b) => dayjs(b[0]).valueOf() - dayjs(a[0]).valueOf())
        .slice(0, 5),
    [sleepEntries],
  );

  const calculateMinutes = (start: string, end: string) => {
    const startDate = dayjs(`${todayKey}T${start}`);
    let endDate = dayjs(`${todayKey}T${end}`);

    if (endDate.isBefore(startDate)) {
      endDate = endDate.add(1, "day");
    }

    return endDate.diff(startDate, "minute");
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!sleepStart || !wakeTime) {
      setError("झोपेची सुरुवात आणि शेवटचा वेळ प्रविष्ट करा.");
      return;
    }

    const minutes = calculateMinutes(sleepStart, wakeTime);
    if (minutes <= 0) {
      setError("झोपेची माहिती अयोग्य आहे. कृपया वेळ पुन्हा तपासा.");
      return;
    }

    updateSleepEntry(todayKey, {
      minutes,
      quality,
      note: note.trim() || undefined,
    });
    setError(null);
  };

  const todaysSummary = todaysEntry
    ? {
        hours: Math.floor(todaysEntry.minutes / 60),
        minutes: todaysEntry.minutes % 60,
        qualityText: qualityLabels[todaysEntry.quality - 1] ?? "",
      }
    : null;

  return (
    <div className={styles.grid}>
      <section className={styles.card}>
        <h3>झोपेचे निरीक्षण</h3>
        <p className="muted">
          रोजच्या झोपेचे तास नोंदवा आणि गुणवत्ता ट्रॅक करा.
        </p>
        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.timeRow}>
            <label className={styles.fieldLabel}>
              झोपायला जाण्याची वेळ
              <input
                type="time"
                className={styles.input}
                value={sleepStart}
                onChange={(event) => setSleepStart(event.target.value)}
              />
            </label>
            <label className={styles.fieldLabel}>
              उठण्याची वेळ
              <input
                type="time"
                className={styles.input}
                value={wakeTime}
                onChange={(event) => setWakeTime(event.target.value)}
              />
            </label>
          </div>

          <label className={styles.fieldLabel}>
            झोपेची गुणवत्ता
            <select
              className={styles.select}
              value={quality}
              onChange={(event) => setQuality(Number(event.target.value))}
            >
              {qualityLabels.map((label, index) => (
                <option key={label} value={index + 1}>
                  {index + 1} ⭐ - {label}
                </option>
              ))}
            </select>
          </label>

          <label className={styles.fieldLabel}>
            टिप / भावना
            <textarea
              className={styles.textarea}
              placeholder="आजच्या झोपेबद्दल काही विशेष नोंद?"
              value={note}
              onChange={(event) => setNote(event.target.value)}
            />
          </label>

          {error ? <span className="error-text">{error}</span> : null}

          <button type="submit" className={styles.submitButton}>
            झोप जतन करा
          </button>
        </form>
      </section>

      <section className={styles.card}>
        <h3>आजचा सारांश</h3>
        {todaysSummary ? (
          <div className={styles.summary}>
            <span>
              एकूण झोप: {todaysSummary.hours} तास {todaysSummary.minutes} मिनिटे
            </span>
            <span>
              गुणवत्ता: <span className={styles.qualityStars}>{"⭐".repeat(todaysEntry.quality)}</span>{" "}
              {todaysSummary.qualityText}
            </span>
            {todaysEntry.note ? (
              <span className={styles.historyNote}>नोंद: {todaysEntry.note}</span>
            ) : null}
          </div>
        ) : (
          <p className="muted">आजची झोप नोंदलेली नाही.</p>
        )}

        <div className={styles.historyList}>
          {lastEntries.map(([date, entry]) => (
            <div key={date} className={styles.historyItem}>
              <div>
                <div>{dayjs(date).format("DD MMM YYYY")}</div>
                {entry.note ? (
                  <div className={styles.historyNote}>{entry.note}</div>
                ) : null}
              </div>
              <div>
                {(entry.minutes / 60).toFixed(1)} तास • {entry.quality} ⭐
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
