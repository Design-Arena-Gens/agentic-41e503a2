"use client";

import styles from "./page.module.css";
import { AppShell } from "@/components/AppShell";
import { ChatInterface } from "@/components/ChatInterface";

export default function ChatPage() {
  return (
    <AppShell
      title="AI संवाद"
      description="Learnnova AI सोबत अभ्यास, सवयी आणि आरोग्य नियोजनावर चर्चा करा."
    >
      <div className={styles.grid}>
        <ChatInterface />
        <section className={styles.tips}>
          <h3>सुचवलेले प्रश्न</h3>
          <ul>
            <li>माझ्या अभ्यास वेळापत्रकात सुधारणा सुचवा.</li>
            <li>झोपेची गुणवत्ता वाढवण्यासाठी मार्गदर्शन द्या.</li>
            <li>आजच्या सवयी पूर्ण करण्यासाठी प्रेरक संदेश.</li>
            <li>पोमोडोरो सत्रानंतर विश्रांती कशी घ्यावी?</li>
          </ul>
        </section>
      </div>
    </AppShell>
  );
}

