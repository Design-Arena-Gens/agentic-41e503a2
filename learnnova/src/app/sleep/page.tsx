"use client";

import { AppShell } from "@/components/AppShell";
import { SleepTrackerCard } from "@/components/SleepTrackerCard";

export default function SleepPage() {
  return (
    <AppShell
      title="झोप ट्रॅकर"
      description="झोपेची वेळ, गुणवत्ता आणि नोट्स नोंदवा. चांगल्या रुटीनसाठी सतत निरीक्षण ठेवा."
    >
      <SleepTrackerCard />
    </AppShell>
  );
}

