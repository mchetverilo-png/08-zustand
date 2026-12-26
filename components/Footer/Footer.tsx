import styles from "./Footer.module.css";

const DEVELOPER_NAME = "Maksym Chetverilo";
const CONTACT_EMAIL = "student@notehub.app";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.content}>
        <p>© {currentYear} NoteHub. All rights reserved.</p>
        <div className={styles.wrap}>
          <p>Developer: {DEVELOPER_NAME}</p>
          <p>
            Contact us: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
