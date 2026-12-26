import { redirect } from "next/navigation";

function NotesIndex() {
  redirect("/notes/filter/all");
}

export default NotesIndex;
