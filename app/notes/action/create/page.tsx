import type { Metadata } from "next";
import NoteForm from "@/components/NoteForm/NoteForm";
import { buildMetadata } from "@/lib/seo";
import styles from "./CreateNote.module.css";

export const metadata: Metadata = buildMetadata({
  title: "Create note | NoteHub",
  description:
    "Write a new note in NoteHub. Unsaved changes are kept as a draft.",
  path: "/notes/action/create",
});

function CreateNote() {
  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <h1 className={styles.title}>Create note</h1>
        <NoteForm />
      </div>
    </main>
  );
}

export default CreateNote;
