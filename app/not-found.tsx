import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import styles from "./Home.module.css";

export const metadata: Metadata = buildMetadata({
  title: "404 - Page not found | NoteHub",
  description:
    "This page does not exist. Go back to NoteHub and open your notes.",
  path: "/not-found",
});

function NotFound() {
  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <h1 className={styles.title}>404 - Page not found</h1>
        <p className={styles.description}>
          Sorry, the page you are looking for does not exist.
        </p>
      </div>
    </main>
  );
}

export default NotFound;
