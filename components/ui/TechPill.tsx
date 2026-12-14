import type { IconType } from "react-icons";

type TechPillProps = {
  icon: IconType;
  label: string;
};

export function TechPill({ icon: Icon, label }: TechPillProps) {
  return (
    <div className="flex shrink-0 items-center justify-center gap-2 rounded-2xl p-2">
      <Icon aria-hidden="true" className="size-5 shrink-0 opacity-50" />
      <span className="whitespace-nowrap font-display text-xl font-semibold leading-6 text-dark/50">
        {label}
      </span>
    </div>
  );
}
