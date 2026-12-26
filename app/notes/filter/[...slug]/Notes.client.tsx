"use client";

import { useState } from "react";
import Link from "next/link";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useDebouncedCallback } from "use-debounce";
import SearchBox from "@/components/SearchBox/SearchBox";
import Pagination from "@/components/Pagination/Pagination";
import NoteList from "@/components/NoteList/NoteList";
import { fetchNotes } from "@/lib/api/notes";
import type { NoteTag } from "@/types/note";
import styles from "./NotesPage.module.css";

interface NotesClientProps {
  tag?: NoteTag;
}

function NotesClient({ tag }: NotesClientProps) {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [currentPage, setCurrentPage] = useState<number>(1);

  const { data, isLoading, isError, error, isSuccess } = useQuery({
    queryKey: ["notes", { page: currentPage, search: searchQuery, tag }],
    queryFn: () => fetchNotes({ page: currentPage, search: searchQuery, tag }),
    placeholderData: keepPreviousData,
  });

  const handleSearch = useDebouncedCallback((value: string): void => {
    setSearchQuery(value.trim());
    setCurrentPage(1);
  }, 400);

  if (isError) {
    throw error;
  }

  const notes = data?.notes ?? [];
  const pageCount = data?.totalPages ?? 0;

  return (
    <div className={styles.app}>
      <header className={styles.toolbar}>
        <SearchBox onSearch={handleSearch} />
        {pageCount > 1 && (
          <Pagination
            pageCount={pageCount}
            currentPage={currentPage}
            onPageChange={setCurrentPage}
          />
        )}
        <Link href="/notes/action/create" className={styles.button}>
          Create note +
        </Link>
      </header>

      {isLoading && <p>Loading, please wait...</p>}
      {isSuccess && notes.length === 0 && <p>No notes found.</p>}
      {notes.length > 0 && <NoteList notes={notes} />}
    </div>
  );
}

export default NotesClient;
