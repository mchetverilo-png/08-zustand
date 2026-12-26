import type { Metadata } from "next";
import {
  HydrationBoundary,
  QueryClient,
  dehydrate,
} from "@tanstack/react-query";
import { fetchNoteById } from "@/lib/api/notes";
import { buildMetadata } from "@/lib/seo";
import NoteDetailsClient from "../NoteDetails.client";

interface NoteDetailsProps {
  params: Promise<{ id: string }>;
}

const DESCRIPTION_LIMIT = 120;

function toDescription(text: string): string {
  if (text.length <= DESCRIPTION_LIMIT) return text;
  return `${text.slice(0, DESCRIPTION_LIMIT).trimEnd()}...`;
}

export async function generateMetadata({
  params,
}: NoteDetailsProps): Promise<Metadata> {
  const { id } = await params;
  const path = `/notes/${id}`;

  try {
    const note = await fetchNoteById(id);

    return buildMetadata({
      title: `${note.title} | NoteHub`,
      description: toDescription(note.content || note.title),
      path,
    });
  } catch {
    return buildMetadata({
      title: "Note details | NoteHub",
      description: "Detailed view of a single note in NoteHub.",
      path,
    });
  }
}

async function NoteDetails({ params }: NoteDetailsProps) {
  const { id } = await params;
  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ["note", id],
    queryFn: () => fetchNoteById(id),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NoteDetailsClient />
    </HydrationBoundary>
  );
}

export default NoteDetails;
