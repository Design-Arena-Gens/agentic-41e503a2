"use client";

import dayjs from "dayjs";
import { FormEvent, useMemo, useState } from "react";
import styles from "./HabitBoard.module.css";
import { useAppData } from "@/context/AppDataContext";

const emojiOptions = ["📚", "🧘‍♀️", "📝", "📖", "🥗", "🚿", "🏃‍♀️", "🧠"];

function calculateStreak(dates: Record<string, boolean>, todayKey: string) {
  let streak = 0;
  let cursor = dayjs(todayKey);

  while (true) {
    const key = cursor.format("YYYY-MM-DD");
    if (dates?.[key]) {
      streak += 1;
      cursor = cursor.subtract(1, "day");
    } else {
      break;
    }
  }

  return streak;
}

function getLastThreeDayKeys(todayKey: string) {
  return Array.from({ length: 3 }).map((_, index) =>
    dayjs(todayKey)
      .subtract(index, "day")
      .format("YYYY-MM-DD"),
  );
}

export function HabitBoard() {
  const {
    habits,
    addHabit,
    removeHabit,
    habitCompletions,
    toggleHabitCompletion,
  } = useAppData();
  const [name, setName] = useState("");
  const [emoji, setEmoji] = useState(emojiOptions[0]);
  const [error, setError] = useState<string | null>(null);

  const todayKey = dayjs().format("YYYY-MM-DD");

  const historyKeys = useMemo(() => getLastThreeDayKeys(todayKey), [todayKey]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim()) {
      setError("सवयीचे नाव प्रविष्ट करा.");
      return;
    }

    addHabit({ name: name.trim(), icon: emoji });
    setName("");
    setEmoji(emojiOptions[0]);
    setError(null);
  };

  return (
    <div className={styles.wrapper}>
      <section className={styles.card}>
        <h3>नवीन सवय जोडा</h3>
        <p className="muted">दैनिक ध्येयासाठी प्रेरक सवयी तयार करा.</p>
        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.inputs}>
            <input
              className={styles.input}
              placeholder="सवयीचे नाव (उदा. २० मिनिट वाचन)"
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
            <select
              className={styles.select}
              value={emoji}
              onChange={(event) => setEmoji(event.target.value)}
            >
              {emojiOptions.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
          {error ? <span className="error-text">{error}</span> : null}
          <button className={styles.button} type="submit">
            सवय जतन करा
          </button>
        </form>
      </section>

      <section className={styles.card}>
        <h3>आजच्या सवयी</h3>
        <p className="muted">दैनिक पूर्णत्व तपासा आणि प्रगती पहा.</p>
        <div className={styles.list}>
          {habits.length === 0 ? (
            <p className={styles.empty}>सध्यातरी कोणतीही सवय उपलब्ध नाही.</p>
          ) : (
            habits.map((habit) => {
              const completions = habitCompletions[habit.id] ?? {};
              const isTodayDone = Boolean(completions?.[todayKey]);
              const streak = calculateStreak(completions, todayKey);
              const icon = habit.icon ?? "🌟";
              return (
                <div key={habit.id} className={styles.habitCard}>
                  <div className={styles.habitInfo}>
                    <span className={styles.emoji}>{icon}</span>
                    <div>
                      <div className={styles.habitTitle}>{habit.name}</div>
                      <div className={styles.habitMeta}>सलग {streak} दिवस</div>
                      <div className={styles.history}>
                        {historyKeys.map((key) => (
                          <span
                            key={key}
                            className={`${styles.historyDot} ${
                              completions?.[key] ? styles.historyDotActive : ""
                            }`}
                            title={`${dayjs(key).format("DD MMM")} ${completions?.[key] ? "✔️" : "❌"}`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className={styles.habitActions}>
                    <button
                      type="button"
                      className={`${styles.toggle} ${isTodayDone ? styles.toggleActive : ""}`}
                      onClick={() => toggleHabitCompletion(habit.id, todayKey)}
                      aria-pressed={isTodayDone}
                    >
                      <span className={styles.thumb} />
                    </button>
                    <button
                      type="button"
                      className={styles.deleteButton}
                      onClick={() => removeHabit(habit.id)}
                    >
                      काढा
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </section>
    </div>
  );
}
