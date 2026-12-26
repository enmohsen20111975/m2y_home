import { M2yPortal } from "@/components/m2y/portal";

/**
 * m2y.net — M2Y Developers flagship bilingual brand portal.
 * The interactive shell (locale toggle, theme) is client-side; this server
 * page stays a thin wrapper so metadata and JSON-LD render on first paint.
 */
export default function HomePage() {
  return <M2yPortal />;
}
