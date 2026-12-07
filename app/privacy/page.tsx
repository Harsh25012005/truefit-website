import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { LegalPage } from "@/components/legal-page";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema, graph, webPageSchema } from "@/lib/schema";
import { site } from "@/lib/site";

const title = "Privacy Policy";
const description =
  "How TrueFit collects, uses and protects information on its website and in the TrueFit tailor shop app.";
const path = "/privacy";

export const metadata = pageMetadata({ title, description, path });

export default function PrivacyPage() {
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
            This policy explains what information {site.legalName} (&ldquo;TrueFit&rdquo;, &ldquo;we&rdquo;) collects
            through this website and the TrueFit Android app, why we collect it and what choices you have. We keep it
            short and in plain language.
          </>
        }
      >
        <h2>The short version</h2>
        <ul>
          <li>We collect only what we need to run the website and the app.</li>
          <li>We do not sell your information or your clients&apos; information, and we do not show ads.</li>
          <li>Your shop&apos;s records belong to you. You can ask us to delete them at any time.</li>
        </ul>

        <h2>On this website</h2>
        <h3>Waitlist</h3>
        <p>
          When you join the waitlist, we save the email address or WhatsApp number you enter and the time you joined.
          We use it only to tell you when TrueFit is ready for you and to send important news about early access. You
          can ask us to remove it at any time.
        </p>
        <h3>Cookies and analytics</h3>
        <p>
          This website does not use advertising cookies or tracking cookies. Our hosting provider may keep standard
          server logs (such as IP address, browser type and the pages requested) for security and to keep the site
          running.
        </p>

        <h2>In the TrueFit app</h2>
        <h3>Your account</h3>
        <p>
          To create an account you sign in with Google or with an email address and password. With Google sign-in we
          receive your name, email address and profile picture from Google. Passwords are handled by our
          authentication provider and are never visible to us.
        </p>
        <h3>Your shop&apos;s records</h3>
        <p>The app stores the information you choose to enter, including:</p>
        <ul>
          <li>your shop profile — shop name, logo, address and phone number;</li>
          <li>your clients — names, phone numbers, measurements and notes;</li>
          <li>orders — garments, delivery and trial dates, design photos, amounts and payments;</li>
          <li>staff — names, phone numbers, wage details and work entries.</li>
        </ul>
        <p>
          This information is used only to provide the app&apos;s features to you, such as showing your orders,
          working out balances and reminding you about deliveries.
        </p>
        <h3>Notifications</h3>
        <p>
          If you allow notifications, your phone gives the app a notification token so we can send you reminders,
          such as orders that are due or ready. You can turn notifications off in your phone&apos;s settings.
        </p>
        <h3>WhatsApp messages</h3>
        <p>
          When you send a client an update, TrueFit opens WhatsApp on your phone with the message filled in. You send
          it yourself. We do not read your WhatsApp chats, and messages you send are covered by WhatsApp&apos;s own
          terms and privacy policy.
        </p>
        <h3>Feedback</h3>
        <p>
          If you send us feedback in the app — for example, ideas for the voice assistant we are building — we store
          it with your account so we can read it and follow up.
        </p>

        <h2>Your clients&apos; information</h2>
        <p>
          When you add a client&apos;s details to TrueFit, you decide what is stored and why; we store and process it
          for you so the app can work. Please make sure your clients are happy for you to keep their details, as you
          would with a paper register.
        </p>

        <h2>Where your information is stored</h2>
        <p>
          The app saves your records on your phone so it works without internet, and backs them up to a secure cloud
          database. Information travels between your phone and the database over encrypted connections, and each
          shop&apos;s records can only be opened after signing in to that shop&apos;s account. We use trusted service
          providers for hosting, database, sign-in and notifications; they process information only to provide their
          service to us.
        </p>

        <h2>How long we keep it</h2>
        <p>
          We keep your account and shop records for as long as your account is active. Records you delete in the app
          are removed from your account. Waitlist details are kept until TrueFit launches publicly or until you ask us
          to remove them, whichever comes first.
        </p>

        <h2>Your choices and rights</h2>
        <p>
          You can view and correct your shop&apos;s records in the app at any time. To get a copy of your information,
          or to delete your account and all of your shop&apos;s records, email us at{" "}
          <a href={`mailto:${email}`}>{email}</a> from the email address linked to your account. We will reply within
          30 days.
        </p>

        <h2>Children</h2>
        <p>TrueFit is a tool for businesses and is not meant for children.</p>

        <h2>Changes to this policy</h2>
        <p>
          If we change this policy, we will update the date at the top of this page. For important changes, we will
          also let you know in the app or by email.
        </p>

        <h2>Contact</h2>
        <p>
          Questions or concerns about privacy? Email <a href={`mailto:${email}`}>{email}</a>. You can also read our{" "}
          <Link href="/terms">Terms of Use</Link>.
        </p>
      </LegalPage>
    </>
  );
}
