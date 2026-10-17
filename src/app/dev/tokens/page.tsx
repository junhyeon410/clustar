// 개발용 토큰 카탈로그 (화면 ID 없음)
import type { ReactNode } from "react";
import { DevNav } from "../DevNav";
import { ThemeToggle } from "../ThemeToggle";

const colorGroups: { title: string; names: string[] }[] = [
  {
    title: "Background",
    names: [
      "bg-canvas",
      "bg-subtle",
      "bg-muted",
      "bg-elevated",
      "bg-inverse",
      "bg-hover",
      "bg-pressed",
      "bg-selected",
      "bg-overlay",
      "bg-brand",
      "bg-brand-hover",
      "bg-brand-pressed",
      "bg-brand-subtle",
      "bg-danger",
      "bg-danger-hover",
      "bg-danger-pressed",
      "bg-danger-subtle",
      "bg-warning-subtle",
      "bg-highlight",
      "bg-highlight-active",
      "bg-text-selection",
    ],
  },
  {
    title: "Text",
    names: [
      "text-primary",
      "text-secondary",
      "text-tertiary",
      "text-disabled",
      "text-inverse",
      "text-on-brand",
      "text-brand",
      "text-danger",
      "text-warning",
    ],
  },
  {
    title: "Border",
    names: [
      "border-subtle",
      "border-default",
      "border-strong",
      "border-focus",
      "border-brand",
      "border-brand-subtle",
      "border-danger",
      "border-warning",
    ],
  },
  {
    title: "Icon",
    names: [
      "icon-primary",
      "icon-secondary",
      "icon-disabled",
      "icon-inverse",
      "icon-brand",
      "icon-danger",
      "icon-warning",
    ],
  },
];

const tagColors = [
  "rose",
  "orange",
  "amber",
  "lime",
  "green",
  "teal",
  "cyan",
  "sky",
  "violet",
  "magenta",
  "default",
];

// 클래스 이름을 문자열로 조립하면 Tailwind가 못 찾으므로 그대로 적는다
const textStyles: { name: string; className: string }[] = [
  { name: "display/xl", className: "text-display-xl" },
  { name: "display/lg", className: "text-display-lg" },
  { name: "display/md", className: "text-display-md" },
  { name: "display/sm", className: "text-display-sm" },
  { name: "title/xl", className: "text-title-xl" },
  { name: "title/lg", className: "text-title-lg" },
  { name: "title/md", className: "text-title-md" },
  { name: "title/sm", className: "text-title-sm" },
  { name: "body/lg", className: "text-body-lg" },
  { name: "body/md", className: "text-body-md" },
  { name: "label/lg", className: "text-label-lg" },
  { name: "label/md", className: "text-label-md" },
  { name: "label/sm", className: "text-label-sm" },
];

const spacings = [0, 2, 4, 6, 8, 12, 16, 20, 24, 32, 40, 48, 64];

const radii: { name: string; className: string }[] = [
  { name: "none", className: "rounded-none" },
  { name: "sm · 4", className: "rounded-sm" },
  { name: "md · 8", className: "rounded-md" },
  { name: "lg · 12", className: "rounded-lg" },
  { name: "xl · 16", className: "rounded-xl" },
  { name: "full", className: "rounded-full" },
];

function Swatch({ name }: { name: string }) {
  return (
    <div className="flex flex-col gap-6">
      <div
        className="h-48 rounded-md border border-border-subtle"
        style={{ background: `var(--color-${name})` }}
      />
      <span className="text-label-sm text-text-secondary">{name.replace("-", "/")}</span>
    </div>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-16">
      <h2 className="text-title-lg text-text-primary">{title}</h2>
      {children}
    </section>
  );
}

export default function TokensPage() {
  return (
    <main className="min-h-screen bg-bg-canvas text-text-primary">
      <div className="mx-auto flex max-w-[1080px] flex-col gap-48 px-32 py-40">
        <header className="flex items-center justify-between">
          <h1 className="text-title-xl">토큰</h1>
          <div className="flex items-center gap-12">
            <DevNav />
            <ThemeToggle />
          </div>
        </header>

        {colorGroups.map((group) => (
          <Section key={group.title} title={group.title}>
            <div className="grid grid-cols-6 gap-16">
              {group.names.map((name) => (
                <Swatch key={name} name={name} />
              ))}
            </div>
          </Section>
        ))}

        <Section title="Tag">
          <div className="grid grid-cols-6 gap-16">
            {tagColors.map((color) => (
              <div key={color} className="flex flex-col gap-6">
                <div
                  className="flex h-48 items-center gap-8 rounded-md px-12"
                  style={{ background: `var(--color-tag-${color}-bg)` }}
                >
                  <span
                    className="size-8 rounded-full"
                    style={{ background: `var(--color-tag-${color}-dot)` }}
                  />
                  <span
                    className="text-label-md"
                    style={{ color: `var(--color-tag-${color}-text)` }}
                  >
                    태그
                  </span>
                </div>
                <span className="text-label-sm text-text-secondary">tag/{color}</span>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Text style">
          <div className="flex flex-col gap-16">
            {textStyles.map((style) => (
              <div key={style.name} className="flex items-baseline gap-24">
                <span className="w-96 shrink-0 text-label-sm text-text-tertiary">
                  {style.name}
                </span>
                <span className={style.className}>흩어진 메모를 모아 결과물로</span>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Spacing">
          <div className="flex flex-col gap-8">
            {spacings.map((value) => (
              <div key={value} className="flex items-center gap-16">
                <span className="w-32 text-label-sm text-text-tertiary">{value}</span>
                <div
                  className="h-16 bg-bg-brand"
                  style={{ width: `calc(var(--spacing) * ${value})` }}
                />
              </div>
            ))}
          </div>
        </Section>

        <Section title="Radius">
          <div className="flex gap-24">
            {radii.map((radius) => (
              <div key={radius.name} className="flex flex-col items-center gap-6">
                <div
                  className={`size-64 border border-border-strong bg-bg-muted ${radius.className}`}
                />
                <span className="text-label-sm text-text-secondary">{radius.name}</span>
              </div>
            ))}
          </div>
        </Section>
      </div>
    </main>
  );
}
