import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  HydrationBoundary,
  QueryClient,
  dehydrate,
} from "@tanstack/react-query";
import { fetchNotes } from "@/lib/api/notes";
import { buildMetadata } from "@/lib/seo";
import { NOTE_TAGS } from "@/types/note";
import type { NoteTag } from "@/types/note";
import NotesClient from "./Notes.client";

interface FilteredNotesPageProps {
  params: Promise<{ slug: string[] }>;
}

const ALL_NOTES = "all";

function parseTag(slug: string[]): NoteTag | undefined | null {
  const [filter] = slug;

  if (slug.length !== 1) return null;
  if (filter === ALL_NOTES) return undefined;

  const tag = NOTE_TAGS.find((item) => item === filter);
  return tag ?? null;
}

export async function generateMetadata({
  params,
}: FilteredNotesPageProps): Promise<Metadata> {
  const { slug } = await params;
  const filter = slug[0] ?? ALL_NOTES;
  const filterLabel = filter === ALL_NOTES ? "All notes" : `${filter} notes`;

  return buildMetadata({
    title: `${filterLabel} | NoteHub`,
    description:
      filter === ALL_NOTES
        ? "All your notes in NoteHub without any tag filter."
        : `Notes filtered by the ${filter} tag in NoteHub.`,
    path: `/notes/filter/${filter}`,
  });
}

async function FilteredNotesPage({ params }: FilteredNotesPageProps) {
  const { slug } = await params;
  const tag = parseTag(slug);

  if (tag === null) {
    notFound();
  }

  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ["notes", { page: 1, search: "", tag }],
    queryFn: () => fetchNotes({ page: 1, search: "", tag }),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NotesClient key={tag ?? ALL_NOTES} tag={tag} />
    </HydrationBoundary>
  );
}

export default FilteredNotesPage;
