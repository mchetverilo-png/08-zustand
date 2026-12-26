"use client";

import { useState, useSyncExternalStore } from "react";
import type { ChangeEvent } from "react";
import { useRouter } from "next/navigation";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import * as Yup from "yup";
import { createNote } from "@/lib/api/notes";
import { initialDraft, useNoteStore } from "@/lib/store/noteStore";
import { NOTE_TAGS } from "@/types/note";
import type { NewNote, NoteTag } from "@/types/note";
import styles from "./NoteForm.module.css";

type FieldName = keyof NewNote;
type FieldErrors = Partial<Record<FieldName, string>>;
type FieldElement = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;

const NoteSchema = Yup.object({
  title: Yup.string()
    .trim()
    .required("Please enter a title")
    .min(3, "Too short: minimum 3 characters")
    .max(50, "Too long: maximum 50 characters"),
  content: Yup.string().max(500, "Too long: maximum 500 characters"),
  tag: Yup.mixed<NoteTag>()
    .required("Please choose a tag")
    .oneOf(NOTE_TAGS, "Unknown tag"),
});

const subscribeNothing = () => () => {};

function collectErrors(error: Yup.ValidationError): FieldErrors {
  const result: FieldErrors = {};

  for (const issue of error.inner) {
    const field = issue.path as FieldName | undefined;
    if (field && !result[field]) {
      result[field] = issue.message;
    }
  }

  return result;
}

function NoteForm() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { draft, setDraft, clearDraft } = useNoteStore();
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  const isClient = useSyncExternalStore(
    subscribeNothing,
    () => true,
    () => false,
  );
  const values = isClient ? draft : initialDraft;

  const { mutate, isPending, isError } = useMutation({
    mutationFn: (note: NewNote) => createNote(note),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notes"] });
      clearDraft();
      router.back();
    },
  });

  const handleFieldChange = (event: ChangeEvent<FieldElement>): void => {
    const { name, value } = event.target;
    setDraft({ [name]: value });
    setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const submitAction = (formData: FormData): void => {
    const rawValues = Object.fromEntries(formData);

    try {
      const note = NoteSchema.validateSync(rawValues, {
        abortEarly: false,
      }) as NewNote;
      setFieldErrors({});
      mutate(note);
    } catch (error) {
      if (error instanceof Yup.ValidationError) {
        setFieldErrors(collectErrors(error));
      }
    }
  };

  const handleCancel = (): void => router.back();

  return (
    <form className={styles.form} action={submitAction}>
      <div className={styles.formGroup}>
        <label htmlFor="title">Title</label>
        <input
          id="title"
          type="text"
          name="title"
          className={styles.input}
          value={values.title}
          onChange={handleFieldChange}
        />
        <span className={styles.error}>{fieldErrors.title}</span>
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="content">Content</label>
        <textarea
          id="content"
          name="content"
          rows={8}
          className={styles.textarea}
          value={values.content}
          onChange={handleFieldChange}
        />
        <span className={styles.error}>{fieldErrors.content}</span>
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="tag">Tag</label>
        <select
          id="tag"
          name="tag"
          className={styles.select}
          value={values.tag}
          onChange={handleFieldChange}
        >
          {NOTE_TAGS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <span className={styles.error}>{fieldErrors.tag}</span>
      </div>

      {isError && (
        <span className={styles.error}>
          Could not create the note. Try again.
        </span>
      )}

      <div className={styles.actions}>
        <button
          type="button"
          className={styles.cancelButton}
          onClick={handleCancel}
        >
          Cancel
        </button>
        <button
          type="submit"
          className={styles.submitButton}
          disabled={isPending}
        >
          Create note
        </button>
      </div>
    </form>
  );
}

export default NoteForm;
