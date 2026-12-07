import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { LegalPage } from "@/components/legal-page";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema, graph, webPageSchema } from "@/lib/schema";
import { hasRealContact, site } from "@/lib/site";

const title = "Terms of Use";
const description = "The terms for using the TrueFit website and the TrueFit tailor shop app during early access.";
const path = "/terms";

export const metadata = pageMetadata({ title, description, path });

export default function TermsPage() {
  const email = site.contact.email;
  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({ path, name: title, description }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: title, path },
          ]),
        )}
      />
      <LegalPage
        title={title}
        path={path}
        updated={site.lastUpdated}
        intro={
          <>
            These terms apply when you use this website or the TrueFit Android app, provided by {site.legalName}{" "}
            (&ldquo;TrueFit&rdquo;, &ldquo;we&rdquo;). By using TrueFit, you agree to them.
          </>
        }
      >
        <h2>1. Early access</h2>
        <p>
          TrueFit is in early access. It is free to use during this period. Features may change, be added or be
          removed, and you may come across bugs. We would love to hear about them so we can fix them.
        </p>

        <h2>2. Prices</h2>
        <p>
          TrueFit is free during early access. We may introduce paid plans later. If we do, we will tell you well in
          advance, and nothing you are charged for will start without your agreement.
        </p>

        <h2>3. Your account</h2>
        <p>
          You are responsible for keeping your sign-in details safe and for what happens in your account. Please tell
          us straight away if you think someone else has accessed it.
        </p>

        <h2>4. Your shop&apos;s records</h2>
        <p>
          Everything you enter — clients, measurements, orders, payments, staff and photos — belongs to you. You give
          us permission to store and process it only so we can provide TrueFit to you. Make sure you have your
          clients&apos; and staff&apos;s permission to keep their details. See the{" "}
          <Link href="/privacy">Privacy Policy</Link> for how we handle information.
        </p>

        <h2>5. Payments and WhatsApp</h2>
        <p>
          TrueFit records the payments you receive; it does not collect, hold or transfer money. Messages to clients
          are sent by you through WhatsApp, which is a separate service with its own terms.
        </p>

        <h2>6. Fair use</h2>
        <p>Please don&apos;t use TrueFit to:</p>
        <ul>
          <li>break the law or store information you have no right to keep;</li>
          <li>send spam or messages your clients have not agreed to receive;</li>
          <li>try to access other shops&apos; records, or disrupt or reverse-engineer the service.</li>
        </ul>

        <h2>7. Availability and backups</h2>
        <p>
          We work hard to keep TrueFit running and your records backed up, but we can&apos;t promise the service will
          always be available or free of errors. For records that are critical to your business, keep your own copy as
          well.
        </p>

        <h2>8. Limitation of liability</h2>
        <p>
          TrueFit is provided &ldquo;as is&rdquo; during early access. To the extent the law allows, we are not
          liable for indirect losses, such as lost profits or lost business, arising from your use of TrueFit.
        </p>

        <h2>9. Ending your use</h2>
        <p>
          You can stop using TrueFit at any time and ask us to delete your account. We may suspend accounts that break
          these terms. If we ever shut TrueFit down, we will give you reasonable notice and a way to get a copy of
          your records.
        </p>

        <h2>10. Governing law</h2>
        <p>
          These terms are governed by the laws of India
          {hasRealContact.address ? (
            <>
              , and the courts of {site.contact.city}, {site.contact.region} have jurisdiction
            </>
          ) : null}
          .
        </p>

        <h2>11. Changes</h2>
        <p>
          We may update these terms. We will change the date at the top of this page and, for important changes, let
          you know in the app or by email.
        </p>

        <h2>12. Contact</h2>
        <p>
          Questions about these terms? Email <a href={`mailto:${email}`}>{email}</a>.
        </p>
      </LegalPage>
    </>
  );
}
