import { permanentRedirect } from "next/navigation";

/** The work list lives at /work. */
export default function ProjectsPage() {
  permanentRedirect("/work");
}
