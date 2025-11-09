"use client";

import { FormEvent, useEffect, useState } from "react";
import styles from "./page.module.css";
import { AppShell } from "@/components/AppShell";
import { useAppData } from "@/context/AppDataContext";

type SettingsFormState = {
  studyTargetMinutes: number;
  sleepTargetMinutes: number;
  habitsTarget: number;
  pomodoroMinutes: number;
};

export default function SettingsPage() {
  const { settings, updateSettings } = useAppData();
  const [form, setForm] = useState<SettingsFormState>(settings);
  const [status, setStatus] = useState<string | null>(null);

  useEffect(() => {
    setForm(settings);
  }, [settings]);

  const handleChange =
    (key: keyof SettingsFormState) => (event: React.ChangeEvent<HTMLInputElement>) => {
      const value = Math.max(0, Number(event.target.value));
      setForm((prev) => ({ ...prev, [key]: value }));
    };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    updateSettings(form);
    setStatus("ध्येय अद्यतनित झाले.");
  };

  return (
    <AppShell
      title="सेटिंग्ज"
      description="Learnnova तुमच्या उद्दिष्टांनुसार डेटा ट्रॅक करते. येथे आपल्या लक्ष्ये बदलू शकता."
    >
      <section className={styles.formCard}>
        <h3>दैनिक लक्ष्ये</h3>
        <p className={styles.help}>
          अभ्यास, झोप आणि सवयींची लक्ष्ये बदलल्यास डॅशबोर्डवरील टक्केवारी लगेच अपडेट होते.
        </p>
        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.field}>
            <div className={styles.labelRow}>
              <label htmlFor="studyTarget">दैनिक अभ्यास लक्ष्य (मिनिटे)</label>
            </div>
            <input
              id="studyTarget"
              className={styles.input}
              type="number"
              min={0}
              value={form.studyTargetMinutes}
              onChange={handleChange("studyTargetMinutes")}
            />
          </div>
          <div className={styles.field}>
            <div className={styles.labelRow}>
              <label htmlFor="sleepTarget">दैनिक झोप लक्ष्य (मिनिटे)</label>
            </div>
            <input
              id="sleepTarget"
              className={styles.input}
              type="number"
              min={0}
              value={form.sleepTargetMinutes}
              onChange={handleChange("sleepTargetMinutes")}
            />
          </div>
          <div className={styles.field}>
            <div className={styles.labelRow}>
              <label htmlFor="habitTarget">दैनिक सवयी लक्ष्य (संख्या)</label>
            </div>
            <input
              id="habitTarget"
              className={styles.input}
              type="number"
              min={0}
              value={form.habitsTarget}
              onChange={handleChange("habitsTarget")}
            />
          </div>
          <div className={styles.field}>
            <div className={styles.labelRow}>
              <label htmlFor="pomodoro">पोमोडोरो सत्र (मिनिटे)</label>
            </div>
            <input
              id="pomodoro"
              className={styles.input}
              type="number"
              min={1}
              value={form.pomodoroMinutes}
              onChange={handleChange("pomodoroMinutes")}
            />
          </div>
          {status ? <span className="muted">{status}</span> : null}
          <button type="submit" className={styles.button}>
            बदल जतन करा
          </button>
        </form>
      </section>
    </AppShell>
  );
}

