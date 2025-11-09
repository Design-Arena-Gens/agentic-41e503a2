"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  GraduationCap,
  MoonStar,
  Sparkles,
  MessageSquare,
  Cog,
  Brain,
} from "lucide-react";
import { ReactNode } from "react";
import styles from "./AppShell.module.css";

const navItems = [
  { href: "/", label: "मुख्य पान", sub: "Dashboard", icon: GraduationCap },
  { href: "/study", label: "अभ्यास", sub: "Study Manager", icon: Brain },
  { href: "/sleep", label: "झोप", sub: "Sleep Tracker", icon: MoonStar },
  { href: "/habits", label: "सवयी", sub: "Habit Builder", icon: Sparkles },
  { href: "/chat", label: "AI संवाद", sub: "AI Chat", icon: MessageSquare },
  { href: "/settings", label: "सेटिंग्ज", sub: "Settings", icon: Cog },
];

type AppShellProps = {
  children: ReactNode;
  title?: string;
  description?: string;
};

export function AppShell({ children, title, description }: AppShellProps) {
  const pathname = usePathname();

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <div className={styles.brandBadge}>
            <span>Learnnova</span>
            <span>तुझा स्मार्ट अभ्यास साथी</span>
          </div>
          <h1 className={styles.title}>
            {title ?? "AI-संचालित अभ्यास साथी"}
          </h1>
          {description ? (
            <p className={styles.description}>{description}</p>
          ) : null}
        </div>
        <nav className={styles.nav}>
          <ul className={styles.navList}>
            {navItems.map(({ href, label, sub, icon: Icon }) => {
              const active = pathname === href;
              return (
                <li key={href} className={styles.navItem}>
                  <Link
                    href={href}
                    className={`${styles.navLink} ${active ? styles.navLinkActive : ""}`}
                  >
                    <div className={styles.navLabel}>
                      <span className={styles.iconWrap}>
                        <Icon size={18} />
                      </span>
                      <span>{label}</span>
                    </div>
                    <span className={styles.navSub}>{sub}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </header>
      <main className={styles.main}>{children}</main>
    </div>
  );
}
