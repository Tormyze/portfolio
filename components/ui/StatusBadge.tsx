import Image from "next/image";
import heroOnlineIndicator from "@/assets/hero/hero-online-indicator.svg";

export function StatusBadge() {
  return (
    <div className="inline-flex w-fit items-center gap-2.25 rounded-xs border border-slate-200 bg-surface px-2.75 py-2">
      <span className="relative size-1.75 shrink-0">
        <Image
          src={heroOnlineIndicator}
          alt=""
          aria-hidden="true"
          width={23}
          height={23}
          className="absolute -left-2 -top-2 max-w-none"
        />
      </span>
      <span className="font-mono text-xs font-medium leading-[1.2] tracking-[0.48px] text-dark">
        STATUS: DISPONÍVEL PARA FREELAS
      </span>
    </div>
  );
}
