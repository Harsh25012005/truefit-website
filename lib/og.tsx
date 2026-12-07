/**
 * Social share images (Open Graph / Twitter), drawn with next/og at build time.
 * next/og lays out with flexbox only, so every element with children sets display: flex.
 */
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import type { ReactNode } from "react";
import { iconPaths, type AnyIconName } from "@/components/icons";
import { TF_MARK_F, TF_MARK_T } from "@/components/logo";
import type { Accent } from "./content";

export const ogSize = { width: 1200, height: 630 };

const colors = {
  ink: "#0a0f1c",
  muted: "#586171",
  line: "#e3e6eb",
  canvas: "#f6f7f9",
  brand: "#2563eb",
};

const accents: Record<Accent, { solid: string; soft: string }> = {
  blue: { solid: "#2563eb", soft: "#eff6ff" },
  green: { solid: "#16a34a", soft: "#f0fdf4" },
  amber: { solid: "#d97706", soft: "#fffbeb" },
  rose: { solid: "#e11d48", soft: "#fff1f2" },
  violet: { solid: "#7c3aed", soft: "#f5f3ff" },
  cyan: { solid: "#0891b2", soft: "#ecfeff" },
};

// Loaded once when the module is first imported (not during render), so the images can be
// generated at build time.
const fontDir = join(process.cwd(), "assets/fonts");
const [extraBold, semiBold] = await Promise.all([
  readFile(join(fontDir, "PlusJakartaSans_800ExtraBold.ttf")),
  readFile(join(fontDir, "PlusJakartaSans_600SemiBold.ttf")),
]);
const fonts = [
  { name: "Jakarta", data: extraBold, weight: 800 as const, style: "normal" as const },
  { name: "Jakarta", data: semiBold, weight: 600 as const, style: "normal" as const },
];

function Mark({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 1024 1024">
      <rect width="1024" height="1024" rx="232" fill={colors.brand} />
      <path d={TF_MARK_T} fill="#fff" />
      <path d={TF_MARK_F} fill="#fff" />
    </svg>
  );
}

function Glyph({ name, size, color }: { name: AnyIconName; size: number; color: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {iconPaths[name].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}

function Chip({ children }: { children: string }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        flexShrink: 0,
        gap: 10,
        padding: "10px 20px",
        borderRadius: 999,
        background: "#ffffff",
        border: `2px solid ${colors.line}`,
        whiteSpace: "nowrap",
        fontSize: 21,
        fontWeight: 600,
        color: colors.ink,
      }}
    >
      <div style={{ display: "flex", width: 10, height: 10, borderRadius: 999, background: "#16a34a" }} />
      {children}
    </div>
  );
}

function StatCard({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        padding: "18px 22px",
        borderRadius: 22,
        background: "#ffffff",
        border: `2px solid ${colors.line}`,
      }}
    >
      <div style={{ display: "flex", fontSize: 20, fontWeight: 600, color: colors.muted }}>{label}</div>
      <div style={{ display: "flex", fontSize: 36, fontWeight: 800, color, letterSpacing: -1 }}>{value}</div>
    </div>
  );
}

function Frame({ children }: { children: ReactNode }) {
  return (
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        padding: 64,
        background: `radial-gradient(circle at 85% 10%, #dbeafe 0%, ${colors.canvas} 45%)`,
        fontFamily: "Jakarta",
        color: colors.ink,
      }}
    >
      {children}
    </div>
  );
}

function Brand() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
      <Mark size={64} />
      <div style={{ display: "flex", fontSize: 40, fontWeight: 800, letterSpacing: -1.5 }}>TrueFit</div>
    </div>
  );
}

/** The site-wide social image. */
export function renderHomeImage() {
  return new ImageResponse(
    (
      <Frame>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 700 }}>
          <Brand />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: 70, fontWeight: 800, lineHeight: 1.02, letterSpacing: -3 }}>
              The simple app for running a tailor shop
            </div>
            <div style={{ display: "flex", marginTop: 22, fontSize: 27, fontWeight: 600, color: colors.muted }}>
              Measurements · Orders · Payments · WhatsApp
            </div>
          </div>
          <div style={{ display: "flex", gap: 12 }}>
            <Chip>Free in early access</Chip>
            <Chip>Android</Chip>
            <Chip>English · Hindi · Gujarati</Chip>
          </div>
        </div>
        <div style={{ display: "flex", flex: 1, justifyContent: "flex-end", alignItems: "center" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 16,
              width: 330,
              padding: 22,
              borderRadius: 48,
              background: "#eef1f6",
              border: `12px solid ${colors.ink}`,
              boxShadow: "0 40px 80px -30px rgba(10,15,28,0.45)",
            }}
          >
            <div style={{ display: "flex", fontSize: 28, fontWeight: 800, letterSpacing: -1, padding: "4px 4px 0" }}>
              Hi, Mahesh
            </div>
            <StatCard label="Due Today" value="4 orders" color={colors.ink} />
            <StatCard label="This Month Revenue" value="₹48,600" color="#15803d" />
            <StatCard label="Balance Due · #1042" value="₹2,500" color="#b45309" />
          </div>
        </div>
      </Frame>
    ),
    { ...ogSize, fonts },
  );
}

/** A feature page's social image. */
export function renderFeatureImage({
  name,
  headline,
  summary,
  icon,
  accent,
}: {
  name: string;
  headline: string;
  summary: string;
  icon: AnyIconName;
  accent: Accent;
}) {
  const tone = accents[accent];
  return new ImageResponse(
    (
      <Frame>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 760 }}>
          <Brand />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: 28, fontWeight: 800, color: tone.solid }}>{name}</div>
            <div
              style={{ display: "flex", marginTop: 14, fontSize: 64, fontWeight: 800, lineHeight: 1.04, letterSpacing: -2.5 }}
            >
              {/* No trailing full stop: next/og doesn't apply kerning, so it would float. */}
              {headline.replace(/\.$/, "")}
            </div>
            <div style={{ display: "flex", marginTop: 22, fontSize: 28, fontWeight: 600, color: colors.muted, lineHeight: 1.35 }}>
              {summary}
            </div>
          </div>
          <div style={{ display: "flex", fontSize: 24, fontWeight: 600, color: colors.muted }}>
            Tailor shop app · Free in early access
          </div>
        </div>
        <div style={{ display: "flex", flex: 1, justifyContent: "flex-end", alignItems: "center" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 260,
              height: 260,
              borderRadius: 72,
              background: tone.soft,
              border: `3px solid ${colors.line}`,
              boxShadow: "0 40px 80px -36px rgba(10,15,28,0.35)",
            }}
          >
            <Glyph name={icon} size={150} color={tone.solid} />
          </div>
        </div>
      </Frame>
    ),
    { ...ogSize, fonts },
  );
}
