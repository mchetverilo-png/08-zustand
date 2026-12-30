"use client";

import { useParams, useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import Modal from "@/components/Modal/Modal";
import { fetchNoteById } from "@/lib/api";
import styles from "./NotePreview.module.css";

const toDateLabel = (isoDate: string): string => isoDate.split("T")[0];

function NotePreviewClient() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const noteId = params.id;

  const {
    data: note,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["note", noteId],
    queryFn: () => fetchNoteById(noteId),
    refetchOnMount: false,
  });

  const closePreview = (): void => router.back();

  const renderBody = () => {
    if (isLoading) return <p>Loading, please wait...</p>;

    if (error || !note) return <p>Something went wrong.</p>;

    return (
      <div className={styles.container}>
        <div className={styles.item}>
          <button
            type="button"
            className={styles.backBtn}
            onClick={closePreview}
          >
            ← Back
          </button>
          <div className={styles.header}>
            <h2>{note.title}</h2>
          </div>
          <p className={styles.tag}>{note.tag}</p>
          <p className={styles.content}>{note.content}</p>
          <p className={styles.date}>Created: {toDateLabel(note.createdAt)}</p>
        </div>
      </div>
    );
  };

  return <Modal onClose={closePreview}>{renderBody()}</Modal>;
}

export default NotePreviewClient;
