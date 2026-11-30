import { permanentRedirect } from "next/navigation";

/** The work list lives on the home page. */
export default function ProjectsPage() {
  permanentRedirect("/");
}
