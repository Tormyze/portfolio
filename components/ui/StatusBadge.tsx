export function StatusBadge() {
  return (
    <div className="inline-flex w-fit items-center gap-2.25 rounded-xs border border-slate-200 bg-surface px-2.75 py-2">
      <span
        aria-hidden="true"
        className="size-1.5 shrink-0 rounded-full bg-support shadow-[0_0_7px_1px_rgba(6,145,212,0.62)]"
      />
      <span className="font-mono text-xs font-medium leading-[1.2] tracking-[0.48px] text-dark">
        STATUS: DISPONÍVEL PARA FREELAS
      </span>
    </div>
  );
}
