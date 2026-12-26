"use client";

import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { fetchNoteById } from "@/lib/api/notes";
import styles from "./NoteDetails.module.css";

const toDateLabel = (isoDate: string): string => isoDate.split("T")[0];

function NoteDetailsClient() {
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

  if (isLoading) return <p>Loading, please wait...</p>;

  if (error || !note) return <p>Something went wrong.</p>;

  return (
    <div className={styles.container}>
      <div className={styles.item}>
        <div className={styles.header}>
          <h2>{note.title}</h2>
        </div>
        <p className={styles.tag}>{note.tag}</p>
        <p className={styles.content}>{note.content}</p>
        <p className={styles.date}>Created: {toDateLabel(note.createdAt)}</p>
      </div>
    </div>
  );
}

export default NoteDetailsClient;
