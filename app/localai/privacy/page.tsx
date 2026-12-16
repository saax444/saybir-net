import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "LocalAI Privacy Policy | saybir.net",
  alternates: { canonical: "/localai/privacy" }
};

export default function PrivacyPage() {
  return (
    <>
      <h1>Privacy Policy</h1>
      <p>Effective date: December 16, 2026</p>

      <h2>1. Operator</h2>
      <p>LocalAI is operated by Aziz Ahmet Saybir
      as a private AI workspace.</p>

      <h2>2. Google data accessed</h2>
      <p>The Search Console integration requests the
      webmasters.readonly OAuth scope. It accesses
      authorized website properties and search performance
      information, including clicks, impressions,
      click-through rates and search positions.</p>

      <h2>3. Purpose of processing</h2>
      <p>Google data is used for authorized website
      analytics, SEO analysis and business reporting.</p>

      <h2>4. Storage and security</h2>
      <p>OAuth credentials are stored locally on the
      operator's computer with restricted file permissions.
      Reports may be retained locally for business analysis.
      Access is intended to be limited to authorized use.</p>

      <h2>5. Data sharing</h2>
      <p>Google user data is not sold or used for
      advertising profiles. The Search Console integration
      is designed for private reporting and local AI
      analysis, not public disclosure.</p>

      <h2>6. AI processing</h2>
      <p>The current Search Console integration retrieves
      data through a local read-only client. Google user
      data must not be used to train or improve generalized
      AI or machine learning models. Automated AI processing
      of Google data will remain disabled until its data
      handling and access controls have been verified.</p>

      <h2>7. Retention and deletion</h2>
      <p>Data is retained only as needed for authorized
      reporting. The operator may remove stored reports
      and credentials and revoke Google authorization.</p>

      <h2>8. Revoking access</h2>
      <p>Google authorization can be revoked through
      Google Account third-party connection settings.</p>
      <p><a href="https://myaccount.google.com/connections">
        Manage Google connections
      </a></p>

      <h2>9. Google API compliance</h2>
      <p>LocalAI's use and transfer of information received
      from Google APIs will adhere to the Google API
      Services User Data Policy, including the Limited
      Use requirements.</p>

      <p><a href="https://developers.google.com/terms/api-services-user-data-policy">
        Google API Services User Data Policy
      </a></p>

      <h2>10. Contact</h2>
      <p><a href="mailto:hello@saybir.net">
        hello@saybir.net
      </a></p>
    </>
  );
}
