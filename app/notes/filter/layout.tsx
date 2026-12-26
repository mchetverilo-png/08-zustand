import type { ReactNode } from "react";
import styles from "./LayoutNotes.module.css";

interface NotesFilterLayoutProps {
  children: ReactNode;
  sidebar: ReactNode;
}

function NotesFilterLayout({ children, sidebar }: NotesFilterLayoutProps) {
  return (
    <section className={styles.container}>
      <aside className={styles.sidebar}>{sidebar}</aside>
      <div className={styles.notesWrapper}>{children}</div>
    </section>
  );
}

export default NotesFilterLayout;
