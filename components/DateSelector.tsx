"use client";

import { useEffect, useState } from "react";
import { DoranRangeDatePicker } from "@doranjs/react";
import { DoranDate } from "@doranjs/core";

export default function DateSelector() {
  const [checkIn, setCheckIn] = useState<DoranDate | null>(null);
  const [checkOut, setCheckOut] = useState<DoranDate | null>(null);

  const [today, setToday] = useState<DoranDate | null>(null);

  useEffect(() => {
    setToday(DoranDate.now().startOf("day"));
  }, []);

  if (!today) {
    return null;
  }
  return (
    <div dir="rtl" className="w-full h-fit max-w-sm">
      <DoranRangeDatePicker
        startPlaceholder="تاریخ ورود"
        endPlaceholder="تاریخ خروج"
        value={{
          start: checkIn,
          end: checkOut,
        }}
        onChange={(range) => {
          setCheckIn(range.start);
          setCheckOut(range.end);
        }}
        min={today}
        mode="auto"
        inputWidth="100%"
        className="
          w-full
          [--doran-input-height:3.25rem]
          [--doran-input-radius:0.5rem]
          [--doran-input-bg:#f3f4f6]
          [--doran-input-border-color:#d4d4d8]
          [--doran-border-strong:#71717a]
          [--doran-input-focus-border-color:#a1a1aa]
          [--doran-input-focus-shadow:0_0_0_2px_#d4d4d8]
          [--doran-input-font-size:0.875rem]
          [--doran-placeholder-color:#71717a]
          [--doran-text:#27272a]
          [--doran-transition:0.2s_ease]
          [&_.doran-datepicker__input]:w-full
          [&_.doran-datepicker__input]:px-4
          [&_.doran-datepicker__icon]:text-zinc-500
        "
      />
    </div>
  );
}
