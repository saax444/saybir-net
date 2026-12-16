import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "LocalAI Terms of Service | saybir.net",
  alternates: { canonical: "/localai/terms" }
};

export default function TermsPage() {
  return (
    <>
      <h1>Terms of Service</h1>
      <p>Effective date: December 16, 2026</p>

      <h2>1. Service</h2>
      <p>LocalAI is a private AI workspace operated
      by Aziz Ahmet Saybir for authorized business
      analysis and operational workflows.</p>

      <h2>2. Authorized access</h2>
      <p>Only accounts and website properties for which
      the operator has valid authorization may be accessed.</p>

      <h2>3. Google integration</h2>
      <p>Search Console access is read-only.
      Google authorization may be revoked at any time.</p>

      <h2>4. Acceptable use</h2>
      <p>The workspace must not be used for unauthorized
      access, unlawful processing or disclosure of data.</p>

      <h2>5. AI-generated reports</h2>
      <p>AI-generated analysis may contain errors.
      Reports should be independently reviewed before
      business decisions are made.</p>

      <h2>6. Availability</h2>
      <p>The workspace is provided as available.
      Continuous availability and accuracy are not guaranteed.</p>

      <h2>7. Privacy</h2>
      <p>Data handling is described in the
      {" "}<a href="/localai/privacy">Privacy Policy</a>.</p>

      <h2>8. Contact</h2>
      <p><a href="mailto:hello@saybir.net">
        hello@saybir.net
      </a></p>
    </>
  );
}
