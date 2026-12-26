import { notFound } from "next/navigation";

/** Any Hebrew address that doesn't exist. */
export default function UnknownPage() {
  notFound();
}
