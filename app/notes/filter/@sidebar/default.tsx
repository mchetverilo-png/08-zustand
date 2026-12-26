import Link from "next/link";
import { NOTE_TAGS } from "@/types/note";
import styles from "./SidebarNotes.module.css";

interface SidebarLink {
  href: string;
  label: string;
}

const SIDEBAR_LINKS: SidebarLink[] = [
  { href: "/notes/filter/all", label: "All notes" },
  ...NOTE_TAGS.map((tag) => ({ href: `/notes/filter/${tag}`, label: tag })),
];

function SidebarNotes() {
  return (
    <ul className={styles.menuList}>
      {SIDEBAR_LINKS.map(({ href, label }) => (
        <li key={href} className={styles.menuItem}>
          <Link href={href} className={styles.menuLink}>
            {label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default SidebarNotes;
