"use client";

import { FormEvent, useState } from "react";
import dayjs from "dayjs";
import styles from "./page.module.css";
import { AppShell } from "@/components/AppShell";
import { useAppData } from "@/context/AppDataContext";
import { StudyTrendChart } from "@/components/StudyTrendChart";
import { FocusTimer } from "@/components/FocusTimer";
import { YouTubeResources } from "@/components/YouTubeResources";

export default function StudyPage() {
  const { todaysSummary, updateStudyMinutes, getRecentStudyData, settings } = useAppData();
  const [hours, setHours] = useState(Math.floor(todaysSummary.studyMinutes / 60));
  const [minutes, setMinutes] = useState(todaysSummary.studyMinutes % 60);
  const [message, setMessage] = useState<string | null>(null);

  const todayKey = dayjs().format("YYYY-MM-DD");

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const totalMinutes = Number(hours) * 60 + Number(minutes);
    updateStudyMinutes(todayKey, totalMinutes);
    setMessage(`आजची अभ्यास वेळ यशस्वीरित्या जतन केली (${(totalMinutes / 60).toFixed(1)} तास).`);
  };

  return (
    <AppShell
      title="अभ्यास व्यवस्थापक"
      description="दैनिक अभ्यास वेळ, सात दिवसांची प्रगती आणि फोकस सत्रे व्यवस्थापित करा."
    >
      <div className={styles.layout}>
        <div className={styles.topGrid}>
          <section className={styles.card}>
            <h3 className={styles.sectionTitle}>आजचा अभ्यास नोंदवा</h3>
            <p className="muted">तुमचा आजचा अभ्यास तास व मिनिटे याठिकाणी जतन करा.</p>
            <form className={styles.form} onSubmit={handleSubmit}>
              <div className={styles.fieldRow}>
                <input
                  className={styles.input}
                  type="number"
                  min={0}
                  value={hours}
                  onChange={(event) => {
                    const value = Math.max(0, Number(event.target.value));
                    setHours(value);
                  }}
                  placeholder="तास"
                />
                <input
                  className={styles.input}
                  type="number"
                  min={0}
                  max={59}
                  value={minutes}
                  onChange={(event) => {
                    const value = Math.max(0, Number(event.target.value));
                    setMinutes(Math.min(59, value));
                  }}
                  placeholder="मिनिटे"
                />
              </div>
              {message ? <span className="muted">{message}</span> : null}
              <button className={styles.submit} type="submit">
                वेळ जतन करा
              </button>
            </form>
            <div className={styles.summary}>
              आजपर्यंत {(todaysSummary.studyMinutes / 60).toFixed(1)} तास अभ्यास नोंदला आहे.
            </div>
          </section>

          <FocusTimer durationMinutes={settings.pomodoroMinutes} />
        </div>

        <section className={styles.card}>
          <h3 className={styles.sectionTitle}>७ दिवसांचा अभ्यास ट्रेंड</h3>
          <p className="muted">आपल्या सात दिवसांच्या अभ्यासाशी लक्ष्य तुलना करा.</p>
          <StudyTrendChart data={getRecentStudyData(7)} targetMinutes={settings.studyTargetMinutes} />
        </section>

        <YouTubeResources />
      </div>
    </AppShell>
  );
}
