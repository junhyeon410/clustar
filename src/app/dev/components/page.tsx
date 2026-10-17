// 개발용 컴포넌트 카탈로그 (화면 ID 없음)
import type { ReactNode } from "react";
import { Button } from "@/components/base/Button";
import { IconButton } from "@/components/base/IconButton";
import { Icon, iconNames } from "@/components/icons/Icon";
import { DevNav } from "../DevNav";
import { ThemeToggle } from "../ThemeToggle";

const buttonVariants = ["primary", "secondary", "ghost", "danger"] as const;
const buttonStates = ["default", "disabled", "loading"] as const;
const iconButtonVariants = ["ghost", "subtle"] as const;
const iconButtonSizes = ["sm", "md", "lg"] as const;
const iconButtonStates = ["default", "selected", "disabled"] as const;

const iconSizes = [24, 20, 16] as const;

// 부모 색을 따라가는지 확인용
const iconColors: { name: string; className: string }[] = [
  { name: "icon/primary", className: "text-icon-primary" },
  { name: "icon/secondary", className: "text-icon-secondary" },
  { name: "icon/disabled", className: "text-icon-disabled" },
  { name: "icon/brand", className: "text-icon-brand" },
  { name: "icon/danger", className: "text-icon-danger" },
  { name: "icon/warning", className: "text-icon-warning" },
];

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-16">
      <h2 className="text-title-lg text-text-primary">{title}</h2>
      {children}
    </section>
  );
}

export default function ComponentsPage() {
  return (
    <main className="min-h-screen bg-bg-canvas text-text-primary">
      <div className="mx-auto flex max-w-[1080px] flex-col gap-48 px-32 py-40">
        <header className="flex items-center justify-between">
          <h1 className="text-title-xl">컴포넌트</h1>
          <div className="flex items-center gap-12">
            <DevNav />
            <ThemeToggle />
          </div>
        </header>

        <Section title="Button">
          <p className="text-body-md text-text-secondary">
            hover·pressed는 마우스로, 포커스 링은 Tab으로 확인
          </p>
          <div className="grid grid-cols-[96px_repeat(4,1fr)] items-center gap-x-16 gap-y-12">
            <span />
            {[...buttonStates, "아이콘 없음"].map((state) => (
              <span key={state} className="text-label-sm text-text-tertiary">
                {state}
              </span>
            ))}
            {buttonVariants.flatMap((variant) =>
              (["sm", "md"] as const).map((size) => (
                <div key={`${variant}-${size}`} className="contents">
                  <span className="text-label-sm text-text-tertiary">
                    {variant} / {size}
                  </span>
                  {buttonStates.map((state) => (
                    <div key={state}>
                      <Button label="버튼" variant={variant} size={size} state={state} />
                    </div>
                  ))}
                  <div>
                    <Button label="버튼" variant={variant} size={size} hasIcon={false} />
                  </div>
                </div>
              )),
            )}
          </div>
        </Section>

        <Section title="IconButton">
          <div className="grid grid-cols-[96px_repeat(3,1fr)] items-center gap-x-16 gap-y-12">
            <span />
            {iconButtonStates.map((state) => (
              <span key={state} className="text-label-sm text-text-tertiary">
                {state}
              </span>
            ))}
            {iconButtonVariants.flatMap((variant) =>
              iconButtonSizes.map((size) => (
                <div key={`${variant}-${size}`} className="contents">
                  <span className="text-label-sm text-text-tertiary">
                    {variant} / {size}
                  </span>
                  {iconButtonStates.map((state) => (
                    <div key={state}>
                      <IconButton
                        icon="more"
                        aria-label="더보기"
                        variant={variant}
                        size={size}
                        state={state}
                      />
                    </div>
                  ))}
                </div>
              )),
            )}
          </div>
        </Section>

        <Section title={`Icon (${iconNames.length})`}>
          <div className="grid grid-cols-6 gap-8">
            {iconNames.map((name) => (
              <div
                key={name}
                className="flex flex-col items-center gap-8 rounded-md border border-border-subtle px-8 py-12"
              >
                <div className="flex items-end gap-12 text-icon-primary">
                  {iconSizes.map((size) => (
                    <Icon key={size} name={name} size={size} />
                  ))}
                </div>
                <span className="text-label-sm text-text-secondary">{name}</span>
              </div>
            ))}
          </div>
          <div className="flex gap-24">
            {iconColors.map((color) => (
              <div key={color.name} className="flex flex-col items-center gap-6">
                <div className={`flex gap-8 ${color.className}`}>
                  <Icon name="memo-new" size={20} />
                  <Icon name="ai" size={20} />
                  <Icon name="warning" size={20} />
                </div>
                <span className="text-label-sm text-text-tertiary">{color.name}</span>
              </div>
            ))}
          </div>
        </Section>
      </div>
    </main>
  );
}
