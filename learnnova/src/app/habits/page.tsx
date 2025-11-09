"use client";

import { AppShell } from "@/components/AppShell";
import { HabitBoard } from "@/components/HabitBoard";

export default function HabitsPage() {
  return (
    <AppShell
      title="सवयी व्यवस्थापक"
      description="नवीन सवयी तयार करा, streak टिकवा आणि रोज प्रगती नोंदवा."
    >
      <HabitBoard />
    </AppShell>
  );
}

