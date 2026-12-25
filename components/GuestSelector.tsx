"use client";

import { useState } from "react";

export default function GuestSelector() {
  const [isOpen, setIsOpen] = useState(false);
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const Passengers = children + adults;

  return (
    <>
      <div dir="rtl" className="relative w-full h-fit max-w-sm  ">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          className="flex w-full items-center justify-between rounded-lg border border-zinc-300 bg-gray-100 p-4 text-sm transition-colors duration-200 hover:border-zinc-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400">
          <span className="text-zinc-500">مسافران</span>

          <div className="flex items-center gap-2">
            <span className="font-medium text-zinc-800">
              {Passengers} مسافر
            </span>

            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={`text-zinc-500 transition-transform duration-300 ease-in-out ${
                isOpen ? "rotate-180" : "rotate-0"
              }`}
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </div>
        </button>

        <div
          className={`absolute top-full right-4 left-4 z-50 mt-2 origin-top transform-gpu transition-all duration-300 ease-out ${
            isOpen
              ? "visible translate-y-0 scale-100 opacity-100"
              : "invisible pointer-events-none -translate-y-2 scale-[0.98] opacity-0"
          }`}
        >
          <div className="rounded-xl border border-zinc-200 bg-white p-4 text-zinc-800 shadow-[0_12px_32px_-12px_rgba(0,0,0,0.18)] sm:p-5">
            <div className="mb-4">
              <h3 className="text-sm font-semibold text-zinc-900">
                تعداد مسافران
              </h3>
            </div>

            <div className="flex items-center justify-between gap-3 py-3">
              <div>
                <p className="text-sm font-medium text-zinc-800">بزرگسال</p>
                <p className="mt-1 text-xs text-zinc-400">۱۲ سال و بیشتر</p>
              </div>

              <div className="flex shrink-0 items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    if (adults > 1) {
                      setAdults(adults - 1);
                    }
                  }}
                  disabled={adults <= 1}
                  className="flex h-9 w-9 items-center justify-center rounded-md border border-zinc-200 bg-white text-lg text-zinc-700 transition-colors hover:border-zinc-400 hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-30"
                >
                  −
                </button>

                <span className="w-5 text-center text-sm font-semibold tabular-nums text-zinc-900">
                  {adults}
                </span>

                <button
                  type="button"
                  onClick={() => {
                    if (adults >= 1) {
                      setAdults(adults + 1);
                    }
                  }}
                  className="flex h-9 w-9 items-center justify-center rounded-md border border-zinc-200 bg-white text-lg text-zinc-700 transition-colors hover:border-zinc-400 hover:bg-zinc-50 active:bg-zinc-100"
                >
                  +
                </button>
              </div>
            </div>

            <div className="my-2 h-px bg-zinc-100" />

            <div className="flex items-center justify-between gap-3 py-3">
              <div>
                <p className="text-sm font-medium text-zinc-800">کودک</p>
                <p className="mt-1 text-xs text-zinc-400">زیر ۱۲ سال</p>
              </div>

              <div className="flex shrink-0 items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    if (children > 0) {
                      setChildren(children - 1);
                    }
                  }}
                  disabled={children <= 0}
                  className="flex h-9 w-9 items-center justify-center rounded-md border border-zinc-200 bg-white text-lg text-zinc-700 transition-colors hover:border-zinc-400 hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-30"
                >
                  −
                </button>

                <span className="w-5 text-center text-sm font-semibold tabular-nums text-zinc-900">
                  {children}
                </span>

                <button
                  type="button"
                  onClick={() => {
                    if (children >= 0) {
                      setChildren(children + 1);
                    }
                  }}
                  className="flex h-9 w-9 items-center justify-center rounded-md border border-zinc-200 bg-white text-lg text-zinc-700 transition-colors hover:border-zinc-400 hover:bg-zinc-50 active:bg-zinc-100"
                >
                  +
                </button>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-zinc-100 pt-4">
              <span className="text-sm text-zinc-500">
                مجموع: {Passengers} نفر
              </span>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="rounded-md bg-zinc-900 px-5 py-2.5 text-xs font-medium text-white transition-colors duration-200 hover:bg-zinc-700 active:bg-zinc-800"
              >
                تأیید
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
