import Link from "next/link";
import styles from "./Header.module.css";

interface NavItem {
  href: string;
  label: string;
}

const NAV_ITEMS: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/notes/filter/all", label: "Notes" },
];

function Header() {
  return (
    <header className={styles.header}>
      <Link href="/" aria-label="Home" className={styles.headerLink}>
        NoteHub
      </Link>
      <nav aria-label="Main Navigation">
        <ul className={styles.navigation}>
          {NAV_ITEMS.map(({ href, label }) => (
            <li key={href} className={styles.navigationItem}>
              <Link href={href} className={styles.navigationLink}>
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export default Header;
