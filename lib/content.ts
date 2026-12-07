/**
 * All marketing copy in one place. Pages, structured data (JSON-LD), the sitemap and
 * llms.txt are generated from this file, so a change here updates every one of them.
 *
 * Keep every claim true to what the TrueFit app does today.
 */

export type IconName =
  | "ruler"
  | "clipboard"
  | "rupee"
  | "bell"
  | "whatsapp"
  | "users"
  | "chart"
  | "wifiOff"
  | "language"
  | "calendar"
  | "shield"
  | "sparkles"
  | "photo"
  | "clock"
  | "search"
  | "cloud"
  | "hanger"
  | "mic"
  | "moon"
  | "list"
  | "check"
  | "receipt"
  | "bolt"
  | "store"
  | "google";

export type Accent = "blue" | "green" | "amber" | "rose" | "violet" | "cyan";

export type Faq = { q: string; a: string };

export type Feature = {
  slug: string;
  name: string;
  icon: IconName;
  accent: Accent;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  /** One line for cards and llms.txt. */
  summary: string;
  highlights: { icon: IconName; title: string; text: string }[];
  steps: { title: string; text: string }[];
  faqs: Faq[];
};

export const features: Feature[] = [
  {
    slug: "measurements",
    name: "Client measurements",
    icon: "ruler",
    accent: "blue",
    metaTitle: "Measurement App for Tailors — Client Measurement Book",
    metaDescription:
      "Save every client's measurements once and reuse them on every order. Custom garment templates, exact decimal values and quick search by name or phone.",
    h1: "A measurement book that never gets lost.",
    intro:
      "Save each client's measurements once, for any garment, and find them in seconds the next time they order. No more flipping through old registers.",
    summary: "Save sizes once and reuse them on every order, with custom templates and exact decimal values.",
    highlights: [
      {
        icon: "ruler",
        title: "Templates for any garment",
        text: "Use the built-in shirt and pant fields, or create your own template for blazers, kurtas, sherwanis and more. TrueFit can suggest fields to get you started.",
      },
      {
        icon: "check",
        title: "Exact numbers, fewer mistakes",
        text: "Measurement fields take numbers only, with up to three decimal places — 24.245 is saved exactly as you typed it.",
      },
      {
        icon: "search",
        title: "Find any client in seconds",
        text: "Search clients by name or phone number straight from the home screen.",
      },
      {
        icon: "clipboard",
        title: "Measurements travel with the order",
        text: "When you create an order, the client's saved measurements are right there. Update them from the order and you come straight back to it.",
      },
      {
        icon: "photo",
        title: "Design photos on every order",
        text: "Take or pick photos of the design or fabric, so whoever cuts and stitches knows exactly what the client wants.",
      },
      {
        icon: "cloud",
        title: "Safe if your phone is lost",
        text: "Measurements are backed up to your account, so a new phone doesn't mean starting again.",
      },
    ],
    steps: [
      { title: "Add the client", text: "Enter the client's name and phone number — or add a new client while you create an order." },
      { title: "Choose a template", text: "Pick the garment — shirt, pant or a template you made — and fill in the numbers." },
      { title: "Reuse it every time", text: "On the next order the measurements are already there. Change only what has changed." },
    ],
    faqs: [
      {
        q: "Can I add my own measurement fields in TrueFit?",
        a: "Yes. Create a custom template for any garment and add the fields your shop uses, such as collar, cuff or bottom width. You can also add custom fields to a single client's measurements.",
      },
      {
        q: "Does TrueFit support decimal measurements?",
        a: "Yes. You can enter values with up to three decimal places, such as 24.245. Letters and symbols are blocked, so typing mistakes don't get saved.",
      },
      {
        q: "What happens to my measurements if I change my phone?",
        a: "Sign in to the same account on the new phone and your clients and measurements come back from your cloud backup.",
      },
    ],
  },
  {
    slug: "orders",
    name: "Orders & deliveries",
    icon: "clipboard",
    accent: "violet",
    metaTitle: "Tailor Order Management App — Track Stitching Orders & Deliveries",
    metaDescription:
      "Create stitching orders in three steps, get a suggested delivery date, see deliveries and trials on a calendar and never miss a due date.",
    h1: "Every stitching order, from measurement to delivery.",
    intro:
      "Create an order in three short steps, see what is due today and tomorrow, and keep trials, rush jobs and bill book numbers in one place.",
    summary: "Three-step orders, suggested delivery dates and a calendar for deliveries and trials.",
    highlights: [
      {
        icon: "clipboard",
        title: "New order in 3 steps",
        text: "Who & what, measurements & photos, then delivery & payment. Each step is one short screen.",
      },
      {
        icon: "hanger",
        title: "Shirt, pant or both",
        text: "For a shirt + pant order, enter the shirt and pant counts separately — the order page shows exactly how many of each to stitch.",
      },
      {
        icon: "calendar",
        title: "Suggested delivery date",
        text: "TrueFit suggests a delivery date based on your current workload. Tap to pick a different one.",
      },
      {
        icon: "clock",
        title: "Deliveries and trials on a calendar",
        text: "See which orders are due — and which clients are coming in for a trial — on any day.",
      },
      {
        icon: "bolt",
        title: "Rush orders",
        text: "Mark urgent work as a rush order and add your rush fee.",
      },
      {
        icon: "receipt",
        title: "Bill book number",
        text: "Keep the number from your paper bill book on the order, so both records match.",
      },
      {
        icon: "users",
        title: "Assign a tailor (optional)",
        text: "Choose who on your team will stitch the order — or leave it for later.",
      },
    ],
    steps: [
      { title: "Who & what", text: "Choose the client and the garment — shirt, pant or shirt + pant — and how many pieces." },
      { title: "Measurements & photos", text: "Check the saved measurements, update them if needed, and add design photos and notes." },
      { title: "Delivery & payment", text: "Confirm the delivery date, assign a tailor if you like, and enter the total and any advance." },
    ],
    faqs: [
      {
        q: "How does TrueFit suggest a delivery date?",
        a: "It looks at how many orders you already have due and suggests a sensible date. You can always tap the date and change it.",
      },
      {
        q: "Can I edit an order after creating it?",
        a: "Yes. Open the order and tap edit to change garments, dates, the assigned tailor or amounts.",
      },
      {
        q: "Which garments can I create orders for?",
        a: "Orders are for shirts, pants, or a shirt + pant set with separate counts for each. Measurement templates can be made for any garment.",
      },
      {
        q: "Will TrueFit tell me when an order is late?",
        a: "Yes. Overdue orders, and orders due today or tomorrow, appear in your notifications with a count on the bell icon.",
      },
    ],
  },
  {
    slug: "billing",
    name: "Billing & payments",
    icon: "rupee",
    accent: "green",
    metaTitle: "Billing App for Tailors — Advance, Balance & UPI Payments",
    metaDescription:
      "Record order totals, advances and later payments in cash or UPI. TrueFit shows every balance, lists money to collect and shares bill summaries on WhatsApp.",
    h1: "Know who has paid — and who still owes you.",
    intro:
      "Record the total, the advance and every payment after that, in cash or UPI. TrueFit works out the balance for every order and every client.",
    summary: "Advances, part payments, cash or UPI — with every balance worked out for you.",
    highlights: [
      {
        icon: "rupee",
        title: "Advance now, the rest later",
        text: "Take an advance when the order is placed and add more payments whenever the client pays — the next day or at delivery.",
      },
      {
        icon: "receipt",
        title: "Cash or UPI",
        text: "Mark each payment as cash or UPI, so your day's collection is easy to check.",
      },
      {
        icon: "check",
        title: "Paid, partial or unpaid",
        text: "Every order shows its payment status and the exact amount left, like “₹2,500 left”.",
      },
      {
        icon: "list",
        title: "Money to collect",
        text: "One list of every client who still owes you, with the total outstanding.",
      },
      {
        icon: "whatsapp",
        title: "Bill summary on WhatsApp",
        text: "Send the client their total, paid and pending amounts on WhatsApp in one tap.",
      },
      {
        icon: "clock",
        title: "Payment history",
        text: "Every payment received is listed with its date and mode.",
      },
    ],
    steps: [
      { title: "Enter the total", text: "Add the order amount when you create the order." },
      { title: "Record the advance", text: "Enter what the client paid now, in cash or UPI." },
      {
        title: "Add payments later",
        text: "When the client pays more, open the order, tap Add payment and enter the amount. The balance updates straight away.",
      },
    ],
    faqs: [
      {
        q: "Can I record an advance and add the rest of the payment later?",
        a: "Yes. Enter the advance when you create the order. When the client pays more, open the order, tap Add payment, enter the amount and choose cash or UPI.",
      },
      {
        q: "Does TrueFit collect payments for me?",
        a: "No. TrueFit records the payments you receive in cash or UPI. Money goes directly between you and your client, as it does today.",
      },
      {
        q: "Can I send a bill to my client?",
        a: "Yes. TrueFit opens WhatsApp with a bill summary — total, paid and pending — ready for you to send to the client.",
      },
    ],
  },
  {
    slug: "whatsapp-reminders",
    name: "Reminders & WhatsApp",
    icon: "bell",
    accent: "amber",
    metaTitle: "Delivery & Payment Reminders with WhatsApp Updates for Tailors",
    metaDescription:
      "See late, today's and tomorrow's deliveries and pending payments at a glance, then message clients on WhatsApp in one tap — order ready, bill or payment reminder.",
    h1: "Reminders for you. WhatsApp updates for your clients.",
    intro:
      "TrueFit tells you which orders are late, due today or due tomorrow and who still owes money — then opens WhatsApp with the right message ready to send.",
    summary: "Delivery and payment reminders, plus ready-made WhatsApp messages for clients.",
    highlights: [
      {
        icon: "bell",
        title: "Delivery reminders",
        text: "Overdue, due today, due tomorrow and coming up soon — all in one list, with a red count on the bell for anything new.",
      },
      {
        icon: "rupee",
        title: "Payment reminders",
        text: "Orders with money still due are listed, so you know whom to follow up with.",
      },
      {
        icon: "whatsapp",
        title: "“Your order is ready”",
        text: "Tell a client their clothes are ready for pickup with one tap.",
      },
      {
        icon: "receipt",
        title: "Bills and polite reminders",
        text: "Share a bill summary, or a friendly reminder with the pending amount.",
      },
      {
        icon: "language",
        title: "In your language",
        text: "Messages are written in the language you use the app in — English, Hindi or Gujarati.",
      },
      {
        icon: "shield",
        title: "You press send",
        text: "TrueFit opens WhatsApp with the message filled in. You check it and send it yourself — nothing goes out on its own.",
      },
    ],
    steps: [
      { title: "Check your reminders", text: "Open notifications to see late, today's and tomorrow's deliveries and pending payments." },
      { title: "Open the order", text: "Tap a reminder to go straight to that order." },
      { title: "Send on WhatsApp", text: "Tap the WhatsApp button, check the message and press send." },
    ],
    faqs: [
      {
        q: "Does TrueFit work with WhatsApp Business?",
        a: "Yes. TrueFit opens the WhatsApp installed on your phone, including WhatsApp Business.",
      },
      {
        q: "Are WhatsApp messages sent automatically?",
        a: "No. You always see the message first and send it yourself from WhatsApp.",
      },
      {
        q: "Do I need to save the client's number in my phone contacts?",
        a: "No. TrueFit uses the phone number saved on the client, so you can message clients who aren't in your contacts.",
      },
      {
        q: "Does TrueFit send SMS?",
        a: "No. Client updates go through WhatsApp.",
      },
    ],
  },
  {
    slug: "staff-wages",
    name: "Staff & wages",
    icon: "users",
    accent: "rose",
    metaTitle: "Staff & Wage Tracking for Tailor Shops — Per Piece, Daily or Monthly",
    metaDescription:
      "Add your tailors and helpers, pay them daily, monthly or per piece, record the shirts and pants they finish and see staff cost in your earnings.",
    h1: "Your team's work and wages, without a second notebook.",
    intro:
      "Add the tailors and helpers who work with you, choose how each one is paid, and record the pieces they finish.",
    summary: "Daily, monthly or per-piece wages, work entries and order assignment.",
    highlights: [
      {
        icon: "users",
        title: "Daily, monthly or per piece",
        text: "Set each person's wage type. For per-piece work, set separate rates for shirts and pants.",
      },
      {
        icon: "clipboard",
        title: "Work entries",
        text: "Record the pieces each person finishes; per-piece pay is worked out from their rates.",
      },
      {
        icon: "hanger",
        title: "Assign orders",
        text: "Give an order to a tailor when you create or edit it.",
      },
      {
        icon: "chart",
        title: "Staff cost in your earnings",
        text: "Piece-work cost is taken off your revenue, so you see what you really keep.",
      },
      {
        icon: "search",
        title: "Find anyone quickly",
        text: "Search staff by name or phone, and filter by wage type.",
      },
    ],
    steps: [
      { title: "Add staff", text: "Enter a name and phone number, and choose daily, monthly or per-piece pay." },
      { title: "Record their work", text: "Add a work entry with the pieces they finished." },
      { title: "See what you owe", text: "Check each person's work and wages, and your total staff cost in Revenue." },
    ],
    faqs: [
      {
        q: "Can I pay different per-piece rates for shirts and pants?",
        a: "Yes. Per-piece staff have a separate rate for shirts and for pants, and their pay is worked out from the pieces you record.",
      },
      {
        q: "Does TrueFit pay my staff?",
        a: "No. TrueFit keeps a record of work and wages; you pay your team the way you do today.",
      },
      {
        q: "Do I have to add staff to use TrueFit?",
        a: "No. Staff is optional — you can start with just clients and orders.",
      },
    ],
  },
  {
    slug: "revenue-reports",
    name: "Revenue & reports",
    icon: "chart",
    accent: "cyan",
    metaTitle: "Revenue Reports for Tailor Shops — Daily & Monthly Earnings",
    metaDescription:
      "See revenue from payments actually received — today, this month and month by month — with staff costs, net earnings and money still to collect.",
    h1: "See what your shop really earns.",
    intro:
      "TrueFit counts the payments you actually received — not just bills written — and shows today, this month and every month before it.",
    summary: "Today, this month and month by month — from payments actually received.",
    highlights: [
      {
        icon: "chart",
        title: "Based on real payments",
        text: "Revenue comes from payments received, so it matches the cash and UPI you actually have.",
      },
      {
        icon: "calendar",
        title: "Today, this month, every month",
        text: "Check today's takings, this month's total, or scroll back month by month.",
      },
      {
        icon: "users",
        title: "Staff cost and net earnings",
        text: "Per-piece staff cost is subtracted, so you see what the shop really keeps.",
      },
      {
        icon: "rupee",
        title: "Outstanding from clients",
        text: "The total still owed to you is always shown next to your revenue.",
      },
      {
        icon: "list",
        title: "Transaction history",
        text: "New orders and payments appear in one timeline on the home screen.",
      },
    ],
    steps: [
      { title: "Record payments", text: "Enter payments as clients pay — at order time, later, or at delivery." },
      { title: "Open Revenue", text: "See today, this month, staff cost and net earnings on one screen." },
      { title: "Compare months", text: "Scroll the month-by-month list to see how the shop is growing." },
    ],
    faqs: [
      {
        q: "Is revenue in TrueFit based on bills or payments?",
        a: "On payments actually received. Amounts still owed are shown separately as money outstanding.",
      },
      {
        q: "Can I see last month's earnings?",
        a: "Yes. The month-by-month view lists the revenue for every month.",
      },
    ],
  },
];

export function getFeature(slug: string) {
  return features.find((f) => f.slug === slug);
}

/** Smaller things every shop gets, shown under the main features. */
export const extras: { icon: IconName; title: string; text: string }[] = [
  {
    icon: "wifiOff",
    title: "Works without internet",
    text: "Clients, measurements, orders and payments save on your phone first and sync when you're back online.",
  },
  {
    icon: "language",
    title: "English, हिंदी, ગુજરાતી",
    text: "Use the whole app in English, Hindi or Gujarati, and switch any time.",
  },
  {
    icon: "cloud",
    title: "Backed up to the cloud",
    text: "Your shop's data is saved to your account, so a lost or new phone isn't a problem.",
  },
  {
    icon: "shield",
    title: "Your data stays yours",
    text: "Each shop's records are kept separate and only open after you sign in.",
  },
  {
    icon: "google",
    title: "Sign in with Google or email",
    text: "Create your account with Google in one tap, or with email and a password.",
  },
  {
    icon: "moon",
    title: "Light and dark mode",
    text: "Pick light, dark, or follow your phone's setting.",
  },
  {
    icon: "store",
    title: "Your shop's profile",
    text: "Add your shop name, logo, address and phone. Your shop name appears in messages to clients.",
  },
  {
    icon: "check",
    title: "Guided setup",
    text: "A short tour and a getting-started checklist help you add your first client, order and bill.",
  },
];

/** The coming-soon voice assistant. Describe it as in development — never as available. */
export const aiAssistant = {
  title: "A voice assistant for your shop",
  status: "In development",
  text: "We're building a voice assistant that can add clients, create orders and answer questions about your shop — just by talking. Tell us what you'd like it to do from inside the app.",
  examples: ["“New order for Ramesh — two shirts, delivery Friday.”", "“How much is pending this week?”", "“Add a client, Kavita Shah.”"],
};

export const homeSteps = [
  {
    title: "Add your client",
    text: "Name, phone number and measurements for each garment. Do it once — TrueFit remembers.",
  },
  {
    title: "Create the order",
    text: "Pick the garment, add design photos, confirm the suggested delivery date and enter the advance.",
  },
  {
    title: "Deliver and get paid",
    text: "Get reminded before the due date, send “order ready” on WhatsApp and record the final payment.",
  },
];

export const comparison: { label: string; paper: string; truefit: string }[] = [
  {
    label: "Finding a client's measurements",
    paper: "Flip through old registers",
    truefit: "Search by name or phone in seconds",
  },
  {
    label: "Delivery dates",
    paper: "Remember them, or check the diary",
    truefit: "Reminders for late, today's and tomorrow's orders",
  },
  {
    label: "Advance and balance",
    paper: "Work it out by hand",
    truefit: "Balance updates with every payment",
  },
  {
    label: "Telling clients the order is ready",
    paper: "Call each one",
    truefit: "Ready-made WhatsApp message in one tap",
  },
  {
    label: "Staff piece work",
    paper: "A separate wage notebook",
    truefit: "Work entries with per-piece rates",
  },
  {
    label: "Monthly earnings",
    paper: "Add up receipts at month end",
    truefit: "Revenue from payments, month by month",
  },
  {
    label: "If the book is lost or damaged",
    paper: "Records are gone",
    truefit: "Restored from your cloud backup",
  },
];

/** App words in the three languages, taken from the app's own translations. */
export const languageTerms: [string, string, string][] = [
  ["Clients", "ग्राहक", "ગ્રાહકો"],
  ["Measurements", "माप", "માપ"],
  ["New Order", "नया ऑर्डर", "નવો ઓર્ડર"],
  ["Delivery Date", "डिलीवरी की तारीख", "ડિલિવરી તારીખ"],
  ["Billing", "बिलिंग", "બિલિંગ"],
  ["Cash", "नकद", "રોકડ"],
  ["Staff", "स्टाफ", "સ્ટાફ"],
  ["Revenue", "आय", "આવક"],
  ["Notifications", "सूचनाएं", "સૂચનાઓ"],
];

export const pricing = {
  price: "₹0",
  label: "Free during early access",
  note: "TrueFit is free while it's in early access. Paid plans may come later — if they do, we'll tell you well before anything changes.",
  included: [
    "Clients and measurement templates",
    "Orders, deliveries and trials",
    "Billing with cash and UPI payments",
    "Delivery and payment reminders",
    "WhatsApp messages for clients",
    "Staff, wages and work entries",
    "Revenue and earnings reports",
    "English, Hindi and Gujarati",
    "Works offline, backed up online",
  ],
};

export type FaqGroup = { title: string; items: Faq[] };

export const faqGroups: FaqGroup[] = [
  {
    title: "About TrueFit",
    items: [
      {
        q: "What is TrueFit?",
        a: "TrueFit is an Android app for running a tailor shop. It keeps client measurements, stitching orders, delivery dates, payments, staff wages and earnings in one place, and lets you send WhatsApp updates to clients.",
      },
      {
        q: "Who is TrueFit for?",
        a: "Tailor shops and stitching businesses of any size — from a single tailor taking orders at the counter to shops with several tailors and helpers.",
      },
      {
        q: "Which phones does TrueFit work on?",
        a: "TrueFit is an Android app. An iPhone version is not available yet.",
      },
      {
        q: "How do I get TrueFit?",
        a: "Join the waitlist on this page with your email or WhatsApp number. We'll send you the download link as soon as your spot is ready.",
      },
    ],
  },
  {
    title: "Using the app",
    items: [
      {
        q: "Does TrueFit work without internet?",
        a: "Yes. Clients, measurements, orders and payments are saved on your phone first and sync to the cloud when you're back online. You need internet to sign in for the first time and to send WhatsApp messages.",
      },
      {
        q: "Which languages does TrueFit support?",
        a: "English, Hindi and Gujarati. You can switch the app language at any time, and WhatsApp messages to clients follow the language you choose.",
      },
      {
        q: "Can I send bills and reminders to clients on WhatsApp?",
        a: "Yes. With one tap TrueFit opens WhatsApp with a ready message — order ready, bill summary or payment reminder. You check it and press send.",
      },
      {
        q: "Can I record an advance and take the rest of the payment later?",
        a: "Yes. Enter the advance when you create the order, then use Add payment on the order whenever the client pays more, in cash or UPI. The balance updates automatically.",
      },
      {
        q: "Can I create my own measurement fields?",
        a: "Yes. Make templates for any garment — blazer, kurta, sherwani or anything else — with your own fields. Values can have up to three decimal places.",
      },
      {
        q: "Can I keep track of my staff's work and wages?",
        a: "Yes. Add tailors and helpers with daily, monthly or per-piece pay, record the pieces they finish, and assign orders to them.",
      },
      {
        q: "Can I move from my paper register?",
        a: "Yes. Most shops start by adding clients as they come in. Measurement templates make each entry quick, and older records can be added whenever you have time.",
      },
    ],
  },
  {
    title: "Data and privacy",
    items: [
      {
        q: "Is my shop's data safe?",
        a: "Your data is stored in a secure cloud database over encrypted connections. Each shop's records are kept separate and can only be opened after signing in to that shop's account.",
      },
      {
        q: "What happens to my data if I lose my phone?",
        a: "Sign in on a new phone and your clients, measurements, orders and payments are restored from your cloud backup.",
      },
      {
        q: "Does TrueFit share my clients' details?",
        a: "No. Your clients' details are used only to run your shop in the app — we don't sell them or share them for advertising. See the privacy policy for details.",
      },
    ],
  },
  {
    title: "Price and access",
    items: [
      {
        q: "Is TrueFit free?",
        a: "Yes, TrueFit is free during early access. Paid plans may come later; if they do, we'll tell you well before anything changes.",
      },
      {
        q: "Is the AI voice assistant available?",
        a: "Not yet — it is in development. It will let you add clients, create orders and ask questions about your shop by talking. You can tell us what you'd like it to do from inside the app.",
      },
    ],
  },
];

export const allFaqs: Faq[] = faqGroups.flatMap((g) => g.items);

/** The questions shown on the home page. */
export const homeFaqs: Faq[] = [
  "What is TrueFit?",
  "Is TrueFit free?",
  "Does TrueFit work without internet?",
  "Which languages does TrueFit support?",
  "Can I send bills and reminders to clients on WhatsApp?",
  "Can I record an advance and take the rest of the payment later?",
  "Is my shop's data safe?",
  "How do I get TrueFit?",
].map((q) => {
  const found = allFaqs.find((f) => f.q === q);
  if (!found) throw new Error(`Missing FAQ: ${q}`);
  return found;
});
