import { notFound } from "next/navigation";

/** Any address that doesn't exist. English and Hebrew have separate layouts, so each shows its own 404. */
export default function UnknownPage() {
  notFound();
}
