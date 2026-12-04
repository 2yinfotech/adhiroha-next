"use client";

import { useEffect, useRef } from "react";
import { getStaticHtml } from "@/lib/static-html-store";

// The client half of components/StaticHtml.jsx.
//
// On the server (the HTML render) it writes the markup the server component
// stored under `htmlKey`. In the browser it renders an empty string: during
// hydration React adopts the server's DOM for a dangerouslySetInnerHTML node
// without touching its children, and since the string never changes after
// that, React never writes to it again.
//
// The one case with no server DOM to adopt is a client-side navigation, where
// the page arrives as a React payload only. This site navigates with plain
// <a> links (full page loads), so that should not happen; if it ever does, a
// reload fetches the real HTML rather than leaving an empty page. Once per key
// per tab, so a genuinely empty block can never cause a reload loop.
export default function StaticHtmlClient({ htmlKey, as: Tag = "div", className, type }) {
  const ref = useRef(null);
  let html = "";
  if (typeof window === "undefined") {
    html = getStaticHtml(htmlKey);
    if (html === undefined) {
      // Would ship an empty block. Never expected; loud so it is noticed.
      console.error(`[StaticHtml] no markup stored for key ${htmlKey}`);
      html = "";
    }
  }

  useEffect(() => {
    const el = ref.current;
    // A script has done its work once parsed; only page markup needs this.
    if (Tag === "script" || !el || el.firstChild) return;
    const flag = `sh-reload:${htmlKey}`;
    try {
      if (sessionStorage.getItem(flag)) return;
      sessionStorage.setItem(flag, "1");
    } catch {
      return;
    }
    window.location.reload();
  }, [htmlKey, Tag]);

  return (
    <Tag
      ref={ref}
      className={className}
      type={type}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
