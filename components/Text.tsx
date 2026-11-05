"use client";

import { Fragment } from "react";
import { useSitePreferences } from "./SitePreferences";
import { translate } from "@/data/translations";

/** A text-only boundary: keeps page structure and legal copy on the server. */
export default function Text({ children }: { children: string | number | null | undefined }) {
  const { lang } = useSitePreferences();
  if (typeof children !== "string") return children;
  const text = translate(children, lang);
  if (!text.includes("hello@saybir.net")) return text;
  // Cloudflare otherwise replaces inline addresses before React hydrates them.
  // Keep its documented opt-out scoped to our public contact address. Only this
  // fixed literal is HTML; translated text continues to be escaped by React.
  return text.split("hello@saybir.net").map((part, index) => (
    <Fragment key={index}>
      {index > 0 && <span dangerouslySetInnerHTML={{ __html: "<!--email_off-->hello@saybir.net<!--/email_off-->" }} />}
      {part}
    </Fragment>
  ));
}
