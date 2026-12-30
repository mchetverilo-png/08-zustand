import axios from "axios";
import type { NewNote, Note, NoteTag } from "@/types/note";

export const notehubApi = axios.create({
  baseURL: "https://notehub-public.goit.study/api",
  headers: {
    Authorization: `Bearer ${process.env.NEXT_PUBLIC_NOTEHUB_TOKEN}`,
  },
});

export interface FetchNotesParams {
  page: number;
  perPage?: number;
  search?: string;
  tag?: NoteTag;
}

export interface FetchNotesResponse {
  notes: Note[];
  totalPages: number;
}

export async function fetchNotes({
  page,
  perPage = 12,
  search,
  tag,
}: FetchNotesParams): Promise<FetchNotesResponse> {
  const { data } = await notehubApi.get<FetchNotesResponse>("/notes", {
    params: {
      page,
      perPage,
      search: search || undefined,
      tag,
    },
  });

  return data;
}

export async function fetchNoteById(noteId: string): Promise<Note> {
  const { data } = await notehubApi.get<Note>(`/notes/${noteId}`);
  return data;
}

export async function createNote(payload: NewNote): Promise<Note> {
  const { data } = await notehubApi.post<Note>("/notes", payload);
  return data;
}

export async function deleteNote(noteId: string): Promise<Note> {
  const { data } = await notehubApi.delete<Note>(`/notes/${noteId}`);
  return data;
}
