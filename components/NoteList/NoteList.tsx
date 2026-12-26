"use client";

import Link from "next/link";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteNote } from "@/lib/api/notes";
import type { Note } from "@/types/note";
import styles from "./NoteList.module.css";

interface NoteListProps {
  notes: Note[];
}

function NoteList({ notes }: NoteListProps) {
  const queryClient = useQueryClient();

  const removeMutation = useMutation({
    mutationFn: (noteId: string) => deleteNote(noteId),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["notes"] }),
  });

  return (
    <ul className={styles.list}>
      {notes.map(({ id, title, content, tag }) => {
        const isDeleting =
          removeMutation.isPending && removeMutation.variables === id;

        return (
          <li key={id} className={styles.listItem}>
            <h2 className={styles.title}>{title}</h2>
            <p className={styles.content}>{content}</p>
            <div className={styles.footer}>
              <span className={styles.tag}>{tag}</span>
              <Link href={`/notes/${id}`} className={styles.link}>
                View details
              </Link>
              <button
                type="button"
                className={styles.button}
                disabled={isDeleting}
                onClick={() => removeMutation.mutate(id)}
              >
                Delete
              </button>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export default NoteList;
