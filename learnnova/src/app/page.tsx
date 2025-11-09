"use client";

import Link from "next/link";
import styles from "./page.module.css";
import { AppShell } from "@/components/AppShell";
import { ProgressCircle } from "@/components/ProgressCircle";
import { useAppData } from "@/context/AppDataContext";

const actionCards = [
  { href: "/study", label: "स्टडी मोड", description: "अभ्यास वेळ, पोमोडोरो व व्हिडिओ" },
  { href: "/sleep", label: "झोप बघा", description: "झोपेची गुणवत्ता व नोंदी" },
  { href: "/habits", label: "सवयी तपासा", description: "दैनिक सवयी आणि streak" },
  { href: "/chat", label: "AI संवाद", description: "AI सोबत अभ्यास चर्चा" },
  { href: "/settings", label: "ध्येय सेटिंग्ज", description: "तुमची लक्ष्ये सुसंगत करा" },
];

export default function DashboardPage() {
  const { todaysSummary, settings } = useAppData();

  const studyPercent = Math.min(
    100,
    settings.studyTargetMinutes > 0
      ? (todaysSummary.studyMinutes / settings.studyTargetMinutes) * 100
      : 0,
  );
  const sleepPercent = Math.min(
    100,
    settings.sleepTargetMinutes > 0
      ? (todaysSummary.sleepMinutes / settings.sleepTargetMinutes) * 100
      : 0,
  );
  const habitPercent =
    todaysSummary.habitTotal > 0
      ? Math.min(100, (todaysSummary.habitsCompleted / todaysSummary.habitTotal) * 100)
      : 0;

  const actionable = [
    `आजपर्यंत अभ्यास ${Math.round(studyPercent)}% पूर्ण झाला आहे.`,
    `रात्रीची झोप ${(todaysSummary.sleepMinutes / 60).toFixed(1)} तास नोंदली आहे.`,
    `सवयींपैकी ${todaysSummary.habitsCompleted}/${todaysSummary.habitTotal || "?"} पूर्ण.`,
  ];

  return (
    <AppShell
      title="मुख्य पान"
      description="आजच्या अभ्यास, झोप आणि सवयींचा संक्षिप्त आढावा. तुमच्या स्मार्ट अभ्यास साथी कडून प्रेरणा घ्या."
    >
      <section className={styles.statsRow}>
        <ProgressCircle
          label="स्टडी प्रगती"
          value={studyPercent}
          unit="%"
          footer={`एकूण ${(todaysSummary.studyMinutes / 60).toFixed(1)} तास अभ्यास`}
        />
        <ProgressCircle
          label="झोप संतुलन"
          value={sleepPercent}
          unit="%"
          footer={`आजची झोप ${(todaysSummary.sleepMinutes / 60).toFixed(1)} तास`}
          accentStops={["#93c5fd", "#60a5fa"]}
        />
        <ProgressCircle
          label="सवयी पूर्णता"
          value={habitPercent}
          unit="%"
          footer={`पूर्ण सवयी: ${todaysSummary.habitsCompleted}`}
          accentStops={["#a855f7", "#c084fc"]}
        />
      </section>

      <section className={styles.dailyFocus}>
        <h3>आजची प्राधान्यसूची</h3>
        <ul>
          {actionable.map((item) => (
            <li key={item}>• {item}</li>
          ))}
        </ul>
        <p className={styles.tagline}>Learnnova तुमच्या प्रगतीवर सतत नजरेत आहे.</p>
      </section>

      <section className={styles.actions}>
        {actionCards.map((card) => (
          <Link key={card.href} href={card.href} className={styles.actionCard}>
            <span className={styles.actionLabel}>AI Guidance</span>
            <span className={styles.actionTitle}>{card.label}</span>
            <span className={styles.cardText}>{card.description}</span>
          </Link>
        ))}
      </section>
    </AppShell>
  );
}

