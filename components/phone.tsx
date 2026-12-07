import type { CSSProperties, ReactNode } from "react";
import { Icon, type AnyIconName } from "./icons";
import { cn } from "./ui";

/*
 * Android phone mockups of the TrueFit app, drawn in HTML so they stay sharp at any size,
 * cost no image downloads and use the app's real labels. Every name, number and amount
 * shown on these screens is made up.
 */

export function Phone({
  children,
  label,
  className,
  style,
}: {
  children: ReactNode;
  /** What the screen shows, for screen readers. The mockup itself is read as one image. */
  label: string;
  className?: string;
  style?: CSSProperties;
}) {
  // Callers may position the phone themselves (e.g. `absolute`); otherwise it is `relative`.
  const positioned = /(^|\s)(absolute|fixed|sticky)(\s|$)/.test(className ?? "");
  return (
    <div
      role="img"
      aria-label={label}
      className={cn(
        !positioned && "relative",
        "w-[17.5rem] shrink-0 rounded-[2.9rem] bg-[#0b1020] p-2",
        className,
      )}
      style={style}
    >
      <span aria-hidden="true" className="absolute top-[7.5rem] -right-[3px] h-16 w-[3px] rounded-r-full bg-[#1b2234]" />
      <span aria-hidden="true" className="absolute top-[12.5rem] -right-[3px] h-10 w-[3px] rounded-r-full bg-[#1b2234]" />
      <div className="relative flex aspect-[9/19.5] flex-col overflow-hidden rounded-[2.4rem] bg-[#f4f6fa] text-[11px] leading-[1.35] text-ink">
        <div className="relative flex h-8 shrink-0 items-center justify-between px-6 text-[10px] font-semibold">
          <span>9:41</span>
          <span className="absolute top-2.5 left-1/2 size-3 -translate-x-1/2 rounded-full bg-[#0b1020]" />
          <span className="flex items-center gap-1">
            <Icon name="signal" size={11} strokeWidth={2.4} />
            <Icon name="wifi" size={11} strokeWidth={2.4} />
            <Icon name="battery" size={14} strokeWidth={2} />
          </span>
        </div>
        <div className="relative flex min-h-0 flex-1 flex-col">{children}</div>
      </div>
    </div>
  );
}

/* ───────────────────────── Building blocks ───────────────────────── */

function Card({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div className={cn("rounded-2xl bg-white p-3 ring-1 ring-[#0a0f1c]/[0.04]", className)}>
      {children}
    </div>
  );
}

function ScreenHeader({ title, sub, back = true, right }: { title: string; sub?: string; back?: boolean; right?: ReactNode }) {
  return (
    <div className="flex items-center gap-2.5 px-4 pt-1 pb-3">
      {back ? (
        <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-white ring-1 ring-black/5">
          <Icon name="arrowRight" size={13} strokeWidth={2.2} className="rotate-180" />
        </span>
      ) : null}
      <div className="min-w-0 flex-1">
        <p className="truncate text-[13px] font-bold tracking-tight">{title}</p>
        {sub ? <p className="truncate text-[10px] text-muted">{sub}</p> : null}
      </div>
      {right}
    </div>
  );
}

const pillTones = {
  green: "bg-success-50 text-success-700",
  amber: "bg-warning-100 text-warning-700",
  red: "bg-danger-100 text-danger-600",
  blue: "bg-brand-50 text-brand-700",
  gray: "bg-[#eef0f4] text-muted",
} as const;

function Pill({ tone, children }: { tone: keyof typeof pillTones; children: ReactNode }) {
  return (
    <span className={cn("inline-flex shrink-0 items-center rounded-full px-2 py-0.5 text-[9px] font-semibold", pillTones[tone])}>
      {children}
    </span>
  );
}

function Avatar({ initials, tone = "blue" }: { initials: string; tone?: "blue" | "violet" | "amber" | "rose" | "green" }) {
  const tones = {
    blue: "bg-brand-100 text-brand-700",
    violet: "bg-violet-100 text-violet-700",
    amber: "bg-amber-100 text-amber-700",
    rose: "bg-rose-100 text-rose-700",
    green: "bg-success-100 text-success-700",
  };
  return (
    <span className={cn("flex size-8 shrink-0 items-center justify-center rounded-full text-[10px] font-bold", tones[tone])}>
      {initials}
    </span>
  );
}

function MiniIcon({ name, className }: { name: AnyIconName; className: string }) {
  return (
    <span className={cn("flex size-7 shrink-0 items-center justify-center rounded-xl", className)}>
      <Icon name={name} size={14} strokeWidth={2} />
    </span>
  );
}

function BottomNav({ labels, active = 0 }: { labels: readonly [string, string, string, string]; active?: number }) {
  const icons: AnyIconName[] = ["home", "users", "clipboard", "more"];
  const item = (i: number) => (
    <span
      key={labels[i]}
      className={cn("flex w-12 flex-col items-center gap-0.5 text-[8.5px] font-semibold", i === active ? "text-brand-600" : "text-subtle")}
    >
      <Icon name={icons[i]} size={16} strokeWidth={2} />
      <span className="max-w-full truncate">{labels[i]}</span>
    </span>
  );
  return (
    <div className="mt-auto flex items-end justify-around border-t border-black/[0.05] bg-white px-2 pt-2 pb-4">
      {item(0)}
      {item(1)}
      <span className="-mt-5 flex size-10 items-center justify-center rounded-full bg-brand-600 text-white">
        <Icon name="plus" size={18} strokeWidth={2.4} />
      </span>
      {item(2)}
      {item(3)}
    </div>
  );
}

/* ───────────────────────── Screens ───────────────────────── */

/** Home screen labels in the app's three languages (copied from the app's translations). */
const dashboardCopy = {
  en: {
    greeting: "Hi, Mahesh",
    search: "Search clients by name or phone",
    overdue: "1 order overdue — tap to view",
    due: "Due Today",
    dueCount: "4 orders",
    revenue: "This Month Revenue",
    owed: "Owed Today",
    newOrder: "New Order",
    nav: ["Home", "Clients", "Orders", "More"],
  },
  hi: {
    greeting: "नमस्ते, Mahesh",
    search: "नाम या फोन से ग्राहक खोजें",
    overdue: "1 ऑर्डर की डिलीवरी छूट गई — देखने के लिए टैप करें",
    due: "आज देय",
    dueCount: "4 ऑर्डर",
    revenue: "इस महीने की आय",
    owed: "आज बकाया",
    newOrder: "नया ऑर्डर",
    nav: ["होम", "ग्राहक", "ऑर्डर", "और"],
  },
  gu: {
    greeting: "નમસ્તે, Mahesh",
    search: "નામ અથવા ફોનથી ગ્રાહક શોધો",
    overdue: "1 ઓર્ડરની ડિલિવરી ચૂકાઈ ગઈ — જોવા માટે ટૅપ કરો",
    due: "આજે દેય",
    dueCount: "4 ઓર્ડર",
    revenue: "આ મહિનાની આવક",
    owed: "આજે બાકી",
    newOrder: "નવો ઓર્ડર",
    nav: ["હોમ", "ગ્રાહકો", "ઓર્ડર", "વધુ"],
  },
} as const;

export function DashboardScreen({ lang = "en", showList = true }: { lang?: keyof typeof dashboardCopy; showList?: boolean }) {
  const t = dashboardCopy[lang];
  return (
    <>
      <div className="flex items-center gap-2.5 px-4 pt-1 pb-3">
        <span className="flex size-8 items-center justify-center rounded-full bg-brand-600 text-[10px] font-bold text-white">ST</span>
        <p className="min-w-0 flex-1 truncate text-[14px] font-extrabold tracking-tight">{t.greeting}</p>
        <span className="relative flex size-8 items-center justify-center rounded-full bg-white ring-1 ring-black/5">
          <Icon name="bell" size={15} strokeWidth={2} />
          <span className="absolute -top-0.5 -right-0.5 flex size-3.5 items-center justify-center rounded-full bg-danger-600 text-[7.5px] font-bold text-white">
            3
          </span>
        </span>
      </div>
      <div className="mx-4 flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-[10px] text-subtle ring-1 ring-black/5">
        <Icon name="search" size={13} strokeWidth={2} />
        <span className="truncate">{t.search}</span>
      </div>
      <div className="mx-4 mt-2.5 flex items-center gap-2 rounded-xl bg-danger-100/70 px-3 py-2 text-[9.5px] font-semibold text-danger-600">
        <Icon name="clock" size={13} strokeWidth={2.2} />
        <span className="truncate">{t.overdue}</span>
      </div>
      <div className="mx-4 mt-2.5 grid grid-cols-2 gap-2">
        <Card className="p-2.5">
          <MiniIcon name="calendar" className="bg-brand-50 text-brand-600" />
          <p className="mt-2 truncate text-[9.5px] text-muted">{t.due}</p>
          <p className="text-[14px] font-extrabold tracking-tight">{t.dueCount}</p>
        </Card>
        <Card className="p-2.5">
          <MiniIcon name="chart" className="bg-success-50 text-success-700" />
          <p className="mt-2 truncate text-[9.5px] text-muted">{t.revenue}</p>
          <p className="text-[14px] font-extrabold tracking-tight">₹48,600</p>
        </Card>
        <Card className="p-2.5">
          <MiniIcon name="rupee" className="bg-warning-100 text-warning-700" />
          <p className="mt-2 truncate text-[9.5px] text-muted">{t.owed}</p>
          <p className="text-[14px] font-extrabold tracking-tight">₹3,200</p>
        </Card>
        <div className="flex flex-col justify-between rounded-2xl bg-linear-to-br from-brand-500 to-brand-700 p-2.5 text-white">
          <span className="flex size-7 items-center justify-center rounded-xl bg-white/20">
            <Icon name="plus" size={15} strokeWidth={2.4} />
          </span>
          <p className="text-[12px] leading-tight font-bold">{t.newOrder}</p>
        </div>
      </div>
      {showList ? (
        <div className="mx-4 mt-3">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-bold">{lang === "en" ? "Due today" : t.due}</p>
            <span className="text-[9.5px] font-semibold text-brand-600">4</span>
          </div>
          <div className="mt-1.5 flex flex-col gap-1.5">
            <OrderRow initials="RP" tone="blue" name="Ramesh Patel" meta="#1042 · 2 + 1" pill={<Pill tone="green">Ready</Pill>} />
            <OrderRow initials="KS" tone="violet" name="Kavita Shah" meta="#1039 · 3" pill={<Pill tone="amber">Stitching</Pill>} />
          </div>
        </div>
      ) : null}
      <BottomNav labels={t.nav} active={0} />
    </>
  );
}

function OrderRow({
  initials,
  tone,
  name,
  meta,
  pill,
}: {
  initials: string;
  tone: "blue" | "violet" | "amber" | "rose" | "green";
  name: string;
  meta: string;
  pill: ReactNode;
}) {
  return (
    <div className="flex items-center gap-2 rounded-xl bg-white px-2.5 py-2 ring-1 ring-black/[0.04]">
      <Avatar initials={initials} tone={tone} />
      <div className="min-w-0 flex-1">
        <p className="truncate text-[10.5px] font-bold">{name}</p>
        <p className="truncate text-[9px] text-muted">{meta}</p>
      </div>
      {pill}
    </div>
  );
}

export function MeasurementsScreen() {
  const rows: [string, string][] = [
    ["Length", "29.5"],
    ["Chest", "40.25"],
    ["Waist", "36"],
    ["Shoulder", "18"],
    ["Sleeve", "24.245"],
    ["Collar", "15.5"],
    ["Cuff", "9.75"],
  ];
  return (
    <>
      <ScreenHeader title="Ramesh Patel" sub="Measurements · updated 3 Dec" />
      <div className="mx-4 flex gap-1.5">
        <span className="rounded-full bg-ink px-3 py-1 text-[9.5px] font-semibold text-white">Shirt</span>
        <span className="rounded-full bg-white px-3 py-1 text-[9.5px] font-semibold text-muted ring-1 ring-black/5">Pant</span>
        <span className="rounded-full bg-white px-3 py-1 text-[9.5px] font-semibold text-muted ring-1 ring-black/5">Kurta</span>
      </div>
      <Card className="mx-4 mt-3 p-0">
        {rows.map(([label, value], i) => (
          <div key={label} className={cn("flex items-center justify-between px-3 py-2", i > 0 && "border-t border-black/[0.05]")}>
            <span className="text-[10.5px] text-muted">{label}</span>
            <span className="text-[11.5px] font-bold tabular-nums">{value}</span>
          </div>
        ))}
      </Card>
      <div className="mx-4 mt-2.5 flex items-center gap-2 rounded-xl border border-dashed border-brand-300 bg-brand-50/60 px-3 py-2 text-[9.5px] font-semibold text-brand-700">
        <Icon name="plus" size={12} strokeWidth={2.4} />
        Add custom field
      </div>
      <div className="mx-4 mt-auto mb-4 flex h-9 items-center justify-center rounded-full bg-brand-600 text-[11px] font-bold text-white">
        Use in new order
      </div>
    </>
  );
}

export function OrderPaymentScreen() {
  return (
    <>
      <ScreenHeader title="Order #1042" sub="Ramesh Patel" right={<Pill tone="amber">Partial</Pill>} />
      <Card className="mx-4">
        <div className="flex items-center justify-between">
          <span className="text-[10px] text-muted">Shirt pieces</span>
          <span className="text-[11px] font-bold">2</span>
        </div>
        <div className="mt-1.5 flex items-center justify-between">
          <span className="text-[10px] text-muted">Pant pieces</span>
          <span className="text-[11px] font-bold">1</span>
        </div>
        <div className="mt-1.5 flex items-center justify-between">
          <span className="text-[10px] text-muted">Delivery Date</span>
          <span className="text-[11px] font-bold">Fri, 12 Dec</span>
        </div>
      </Card>
      <Card className="mx-4 mt-2.5">
        <p className="text-[10px] text-muted">Balance Due</p>
        <p className="text-[22px] leading-tight font-extrabold tracking-tight">₹2,500</p>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#eef0f4]">
          <div className="h-full w-[44%] rounded-full bg-success-600" />
        </div>
        <div className="mt-2 flex justify-between text-[9.5px] text-muted">
          <span>
            Paid <b className="text-ink">₹2,000</b>
          </span>
          <span>
            Total <b className="text-ink">₹4,500</b>
          </span>
        </div>
      </Card>
      <div className="mx-4 mt-2.5 flex flex-col gap-1.5">
        <div className="flex items-center gap-2 rounded-xl bg-white px-2.5 py-2 ring-1 ring-black/[0.04]">
          <MiniIcon name="receipt" className="bg-brand-50 text-brand-600" />
          <span className="flex-1 text-[10px] font-semibold">Advance · UPI</span>
          <span className="text-[10.5px] font-bold">₹1,500</span>
        </div>
        <div className="flex items-center gap-2 rounded-xl bg-white px-2.5 py-2 ring-1 ring-black/[0.04]">
          <MiniIcon name="rupee" className="bg-success-50 text-success-700" />
          <span className="flex-1 text-[10px] font-semibold">Cash · 6 Dec</span>
          <span className="text-[10.5px] font-bold">₹500</span>
        </div>
      </div>
      <div className="mx-4 mt-auto mb-4 flex gap-2">
        <span className="flex h-9 flex-1 items-center justify-center rounded-full bg-brand-600 text-[11px] font-bold text-white">Add payment</span>
        <span className="flex size-9 items-center justify-center rounded-full bg-[#25d366] text-white">
          <Icon name="whatsapp" size={16} strokeWidth={2} />
        </span>
      </div>
    </>
  );
}

export function NewOrderScreen() {
  const steps = ["Who & what", "Measurements & photos", "Delivery & payment"];
  return (
    <>
      <ScreenHeader title="New Order" sub="Step 3 of 3" />
      <div className="mx-4 flex items-center gap-1.5">
        {steps.map((s, i) => (
          <span key={s} className={cn("h-1.5 flex-1 rounded-full", i < 3 ? "bg-brand-600" : "bg-[#e3e6eb]")} />
        ))}
      </div>
      <p className="mx-4 mt-2 text-[10px] font-semibold text-brand-700">{steps[2]}</p>
      <Card className="mx-4 mt-2">
        <p className="text-[9.5px] text-muted">Delivery Date</p>
        <div className="mt-0.5 flex items-center justify-between">
          <span className="text-[13px] font-extrabold tracking-tight">Fri, 12 Dec</span>
          <Pill tone="blue">Suggested</Pill>
        </div>
      </Card>
      <Card className="mx-4 mt-2">
        <p className="text-[9.5px] text-muted">Assign tailor (optional)</p>
        <div className="mt-1 flex items-center gap-2">
          <Avatar initials="SK" tone="rose" />
          <span className="text-[11px] font-bold">Suresh Kumar</span>
        </div>
      </Card>
      <Card className="mx-4 mt-2">
        <div className="flex justify-between">
          <span className="text-[9.5px] text-muted">Total Amount</span>
          <span className="text-[11px] font-bold">₹4,500</span>
        </div>
        <div className="mt-1.5 flex justify-between">
          <span className="text-[9.5px] text-muted">Advance</span>
          <span className="text-[11px] font-bold">₹1,500</span>
        </div>
        <div className="mt-2 grid grid-cols-2 gap-1.5 rounded-full bg-[#eef0f4] p-0.5 text-center text-[9.5px] font-semibold">
          <span className="rounded-full py-1 text-muted">Cash</span>
          <span className="rounded-full bg-white py-1 text-ink">UPI</span>
        </div>
      </Card>
      <div className="mx-4 mt-auto mb-4 flex h-9 items-center justify-center rounded-full bg-brand-600 text-[11px] font-bold text-white">
        Create order
      </div>
    </>
  );
}

/** Chat with the client after TrueFit opens WhatsApp with the message filled in. */
export function ChatScreen() {
  return (
    <div className="flex min-h-0 flex-1 flex-col bg-[#efeae2]">
      <div className="flex items-center gap-2.5 bg-[#f7f7f5] px-4 pt-1 pb-2.5">
        <Icon name="arrowRight" size={13} strokeWidth={2.2} className="rotate-180 text-muted" />
        <Avatar initials="RP" tone="blue" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-[12px] font-bold">Ramesh Patel</p>
          <p className="text-[9px] text-muted">online</p>
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-2 px-3 pt-3">
        <span className="mx-auto rounded-md bg-white/80 px-2 py-0.5 text-[8.5px] font-semibold text-muted">Today</span>
        <Bubble time="6:41 PM">
          Hi Ramesh, here&apos;s your bill summary from Shree Tailors:
          <br />
          Total: ₹4,500
          <br />
          Paid: ₹2,000
          <br />
          Pending: ₹2,500
        </Bubble>
        <Bubble time="6:42 PM">Hi Ramesh, your order #1042 at Shree Tailors is ready for pickup!</Bubble>
        <div className="max-w-[78%] self-start rounded-xl rounded-tl-sm bg-white px-2.5 py-1.5 text-[10.5px]">
          Great, coming this evening 🙏
          <span className="ml-2 align-bottom text-[8px] text-subtle">6:50 PM</span>
        </div>
      </div>
      <div className="m-3 flex items-center gap-2 rounded-full bg-white px-3 py-2 text-[10px] text-subtle">
        <span className="flex-1">Message</span>
        <span className="flex size-6 items-center justify-center rounded-full bg-[#25d366] text-white">
          <Icon name="arrowRight" size={12} strokeWidth={2.4} />
        </span>
      </div>
    </div>
  );
}

function Bubble({ children, time }: { children: ReactNode; time: string }) {
  return (
    <div className="max-w-[84%] self-end rounded-xl rounded-tr-sm bg-[#d9fdd3] px-2.5 py-1.5 text-[10.5px]">
      {children}
      <span className="mt-0.5 flex items-center justify-end gap-0.5 text-[8px] text-subtle">
        {time}
        <Icon name="check" size={10} strokeWidth={2.4} className="text-[#53bdeb]" />
      </span>
    </div>
  );
}

export function RemindersScreen() {
  const items: { icon: AnyIconName; tone: string; title: string; meta: string }[] = [
    { icon: "clock", tone: "bg-danger-100 text-danger-600", title: "Overdue · #1038", meta: "Kavita Shah · 2 days late" },
    { icon: "calendar", tone: "bg-brand-50 text-brand-600", title: "Due today · #1042", meta: "Ramesh Patel · 2 + 1" },
    { icon: "calendar", tone: "bg-violet-50 text-violet-700", title: "Due tomorrow · #1045", meta: "Arjun Mehta · 3" },
    { icon: "rupee", tone: "bg-warning-100 text-warning-700", title: "Payment pending · ₹2,500", meta: "Ramesh Patel · #1042" },
    { icon: "check", tone: "bg-success-50 text-success-700", title: "Order ready · #1036", meta: "Priya Desai" },
  ];
  return (
    <>
      <ScreenHeader title="Notifications" sub="5 new" />
      <div className="mx-4 flex flex-col gap-1.5">
        {items.map((n) => (
          <div key={n.title} className="flex items-center gap-2.5 rounded-xl bg-white px-2.5 py-2.5 ring-1 ring-black/[0.04]">
            <span className={cn("flex size-8 shrink-0 items-center justify-center rounded-full", n.tone)}>
              <Icon name={n.icon} size={15} strokeWidth={2} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[10.5px] font-bold">{n.title}</p>
              <p className="truncate text-[9px] text-muted">{n.meta}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="mx-4 mt-auto mb-4 flex h-9 items-center justify-center gap-1.5 rounded-full bg-[#25d366] text-[11px] font-bold text-white">
        <Icon name="whatsapp" size={14} strokeWidth={2} />
        Send Payment Reminder
      </div>
    </>
  );
}

export function StaffScreen() {
  const staff = [
    { initials: "SK", tone: "rose" as const, name: "Suresh Kumar", type: "Per piece", meta: "Shirt ₹180 · Pant ₹150" },
    { initials: "IK", tone: "blue" as const, name: "Imran Khan", type: "Monthly", meta: "₹14,000 / month" },
    { initials: "LB", tone: "amber" as const, name: "Lata Bhatt", type: "Daily", meta: "₹600 / day" },
  ];
  return (
    <>
      <ScreenHeader title="Staff" sub="3 people" back={false} />
      <div className="mx-4 flex gap-1.5 text-[9.5px] font-semibold">
        <span className="rounded-full bg-ink px-3 py-1 text-white">All</span>
        <span className="rounded-full bg-white px-3 py-1 text-muted ring-1 ring-black/5">Per piece</span>
        <span className="rounded-full bg-white px-3 py-1 text-muted ring-1 ring-black/5">Daily</span>
        <span className="rounded-full bg-white px-3 py-1 text-muted ring-1 ring-black/5">Monthly</span>
      </div>
      <div className="mx-4 mt-3 flex flex-col gap-1.5">
        {staff.map((s) => (
          <div key={s.name} className="flex items-center gap-2 rounded-xl bg-white px-2.5 py-2.5 ring-1 ring-black/[0.04]">
            <Avatar initials={s.initials} tone={s.tone} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[10.5px] font-bold">{s.name}</p>
              <p className="truncate text-[9px] text-muted">{s.meta}</p>
            </div>
            <Pill tone="gray">{s.type}</Pill>
          </div>
        ))}
      </div>
      <Card className="mx-4 mt-2.5">
        <p className="text-[9.5px] text-muted">Work entry · Suresh Kumar</p>
        <div className="mt-1.5 grid grid-cols-2 gap-2">
          <div className="rounded-xl bg-[#f4f6fa] px-2.5 py-2">
            <p className="text-[9px] text-muted">Shirts</p>
            <p className="text-[13px] font-extrabold">6</p>
          </div>
          <div className="rounded-xl bg-[#f4f6fa] px-2.5 py-2">
            <p className="text-[9px] text-muted">Pants</p>
            <p className="text-[13px] font-extrabold">4</p>
          </div>
        </div>
        <div className="mt-2 flex justify-between text-[10px]">
          <span className="text-muted">Pay for this entry</span>
          <span className="font-bold">₹1,680</span>
        </div>
      </Card>
      <BottomNav labels={["Home", "Clients", "Orders", "More"]} active={3} />
    </>
  );
}

export function RevenueScreen() {
  const months: [string, number][] = [
    ["Jul", 52],
    ["Aug", 64],
    ["Sep", 58],
    ["Oct", 80],
    ["Nov", 92],
    ["Dec", 70],
  ];
  return (
    <>
      <ScreenHeader title="Revenue" sub="From payments received" />
      <div className="mx-4 grid grid-cols-2 gap-1 rounded-full bg-[#e9ecf1] p-0.5 text-center text-[9.5px] font-semibold">
        <span className="rounded-full py-1 text-muted">Today</span>
        <span className="rounded-full bg-white py-1">This month</span>
      </div>
      <Card className="mx-4 mt-2.5">
        <p className="text-[9.5px] text-muted">This Month Revenue</p>
        <p className="text-[22px] leading-tight font-extrabold tracking-tight">₹48,600</p>
        <div className="mt-2.5 flex h-16 items-end gap-1.5">
          {months.map(([m, h], i) => (
            <div key={m} className="flex flex-1 flex-col items-center gap-1">
              <div
                className={cn("w-full rounded-md", i === months.length - 1 ? "bg-brand-600" : "bg-brand-100")}
                style={{ height: `${h}%` }}
              />
              <span className="text-[8px] text-subtle">{m}</span>
            </div>
          ))}
        </div>
      </Card>
      <Card className="mx-4 mt-2.5 p-0">
        {[
          ["Staff cost", "− ₹8,280", "text-danger-600"],
          ["Net earnings", "₹40,320", "text-success-700"],
          ["Outstanding from clients", "₹12,450", "text-warning-700"],
        ].map(([label, value, tone], i) => (
          <div key={label} className={cn("flex items-center justify-between px-3 py-2", i > 0 && "border-t border-black/[0.05]")}>
            <span className="text-[10px] text-muted">{label}</span>
            <span className={cn("text-[11px] font-bold", tone)}>{value}</span>
          </div>
        ))}
      </Card>
      <BottomNav labels={["Home", "Clients", "Orders", "More"]} active={3} />
    </>
  );
}

/** Which screen to show on each feature page. */
export const featureScreens: Record<string, { screen: () => ReactNode; label: string }> = {
  measurements: { screen: MeasurementsScreen, label: "TrueFit measurement screen showing a client's saved shirt measurements" },
  orders: { screen: NewOrderScreen, label: "TrueFit new order screen with a suggested delivery date, tailor and advance payment" },
  billing: { screen: OrderPaymentScreen, label: "TrueFit order screen showing total, paid amount and balance due" },
  "whatsapp-reminders": { screen: RemindersScreen, label: "TrueFit notifications listing overdue, due today and pending payment reminders" },
  "staff-wages": { screen: StaffScreen, label: "TrueFit staff screen with per-piece, daily and monthly wages and a work entry" },
  "revenue-reports": { screen: RevenueScreen, label: "TrueFit revenue screen with this month's revenue, staff cost and net earnings" },
};
