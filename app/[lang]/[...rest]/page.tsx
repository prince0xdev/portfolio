import { notFound } from "next/navigation";

/** Any address that is not a page, so the site's own 404 is shown. */
export default function Unknown() {
  notFound();
}
