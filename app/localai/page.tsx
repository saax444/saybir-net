import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "LocalAI | saybir.net",
  description: "Private local AI workspace for business analytics.",
  alternates: { canonical: "/localai" }
};

export default function LocalAIPage() {
  return (
    <>
      <h1>LocalAI</h1>
      <p>Private AI workspace for business operations,
      analytics and search performance reporting.</p>

      <h2>Purpose</h2>
      <p>LocalAI is a privately operated workspace designed
      to assist its operator with website analytics,
      reporting and business workflows using locally
      hosted AI models.</p>

      <h2>Google Search Console</h2>
      <p>The Google integration uses read-only OAuth access
      to retrieve authorized website properties and search
      performance data for analysis and reporting.</p>

      <p>The integration does not request permission
      to modify Search Console properties or submit
      or delete sitemaps.</p>

      <h2>Availability</h2>
      <p>LocalAI is intended for private operator use.
      Public registration is not available.</p>

      <h2>Contact</h2>
      <p>Operator: Aziz Ahmet Saybir</p>
      <p><a href="mailto:hello@saybir.net">
        hello@saybir.net
      </a></p>

      <p><a href="/localai/privacy">Privacy Policy</a>
      {" | "}
      <a href="/localai/terms">Terms of Service</a></p>
    </>
  );
}
