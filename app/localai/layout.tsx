import type { ReactNode } from "react";
import styles from "./localai.module.css";

export default function LocalAILayout({
  children
}: { children: ReactNode }) {
  return (
    <main className={styles.container}>
      <nav className={styles.nav}>
        <a href="/">saybir.net</a>
        <a href="/localai">LocalAI</a>
        <a href="/localai/privacy">Privacy</a>
        <a href="/localai/terms">Terms</a>
      </nav>
      <article className={styles.content}>
        {children}
      </article>
    </main>
  );
}
