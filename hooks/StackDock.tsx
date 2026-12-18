"use client";

import { useEffect, useState } from "react";
import { technologies } from "@/data/stack";

const VISIBLE_SLOTS = 6;

type SlotState = {
  current: number;
  previous: number | null;
  flipKey: number;
};

export function StackDock() {
  const [slots, setSlots] = useState<SlotState[]>(() =>
    Array.from({ length: VISIBLE_SLOTS }, (_, index) => ({
      current: index % technologies.length,
      previous: null,
      flipKey: 0,
    })),
  );

  useEffect(() => {
    if (technologies.length <= VISIBLE_SLOTS) return;

    let step = 0;

    const timer = setInterval(() => {
      const slotToUpdate = step % VISIBLE_SLOTS;
      const nextTechIndex = (VISIBLE_SLOTS + step) % technologies.length;

      setSlots((prev) =>
        prev.map((slot, idx) =>
          idx === slotToUpdate
            ? {
                current: nextTechIndex,
                previous: slot.current,
                flipKey: slot.flipKey + 1,
              }
            : slot,
        ),
      );

      step += 1;
    }, 2000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex w-full items-center justify-between gap-1 min-[380px]:gap-2">
      {slots.map((slot, slotIndex) => {
        const CurrentIcon = technologies[slot.current].Icon;
        const currentLabel = technologies[slot.current].label;
        const PreviousIcon =
          slot.previous !== null ? technologies[slot.previous].Icon : null;

        return (
          <span
            key={slotIndex}
            role="img"
            aria-label={currentLabel}
            title={currentLabel}
            className="group relative grid size-8 min-[380px]:size-9 shrink-0 place-items-center overflow-hidden rounded-lg min-[380px]:rounded-xl border border-slate-500/60 bg-canvas transition-colors duration-200 hover:border-royal"
          >
            {PreviousIcon && slot.flipKey > 0 && (
              <PreviousIcon
                key={`out-${slot.flipKey}`}
                aria-hidden="true"
                className="pointer-events-none col-start-1 row-start-1 size-3.5 min-[380px]:size-4 text-dark opacity-0 motion-reduce:hidden transition-colors duration-200 group-hover:text-royal animate-icon-out"
              />
            )}

            <CurrentIcon
              key={`in-${slot.flipKey}`}
              aria-hidden="true"
              className={`col-start-1 row-start-1 size-3.5 min-[380px]:size-4 text-dark opacity-100 transition-colors duration-200 group-hover:text-royal ${
                slot.flipKey > 0 ? "animate-icon-in" : ""
              }`}
            />
          </span>
        );
      })}
    </div>
  );
}