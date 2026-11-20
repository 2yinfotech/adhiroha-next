import { notFound } from "next/navigation";

// Any unknown path two or more segments deep (/foo/bar/) would otherwise skip
// every route and get Next.js's built-in, layout-less 404, because this app has
// eleven root layouts and no app/layout.jsx to render it in. Catching it here
// puts it inside the English layout so it gets (main)/not-found.jsx instead.
export default function Missing() {
  notFound();
}
