"use client";

import React, { useState } from "react";
import { Slider } from "@/components/ui/slider";
import { DirectionProvider } from "@base-ui/react/direction-provider";

type FilttersProps = {
  priceRange: [number, number];
  maxPrice: number;
  onPriceRangeChange: (range: [number, number]) => void;
  capacities: number[];
  onCapacitiesChange: (capacities: number[]) => void;
  facilities: string[];
  onFacilitiesChange: (facilities: string[]) => void;
};

const capacityOptions = [
  { value: 1, label: "1 نفر" },
  { value: 2, label: "2 نفر" },
  { value: 3, label: "3 نفر" },
  { value: 4, label: "4 نفر یا بیشتر" },
];

const facilityOptions: { value: string; label: string }[] = [
  { value: "wifi", label: "وای فای" },
  { value: "parking", label: "پارکینگ" },
  { value: "breakfast", label: "صبحانه" },
];

const Filtters = ({
  priceRange,
  maxPrice,
  onPriceRangeChange,
  capacities,
  onCapacitiesChange,
  facilities,
  onFacilitiesChange,
}: FilttersProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleValue = <T,>(values: T[], value: T, checked: boolean) =>
    checked ? [...values, value] : values.filter((item) => item !== value);

  return (
    <div className="h-fit w-full rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        className="flex w-full items-center justify-between gap-4 px-4 text-lg font-bold text-slate-900 md:cursor-default"
        aria-expanded={isOpen}
      >
        فیلترها
        <span className="md:hidden">{isOpen ? "−" : "+"}</span>
      </button>
      <div className={`${isOpen ? "grid" : "hidden"} gap-4 md:grid`}>
        <section dir="rtl" aria-label="محدوده قیمت" className="w-full">
          <div className="mb-7">
            <h2 className="text-base font-semibold text-slate-900">
              محدوده قیمت
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              بازه قیمت اقامت خود را انتخاب کنید
            </p>
          </div>
          <DirectionProvider direction="rtl">
            <Slider
              aria-label="محدوده قیمت"
              value={priceRange}
              onValueChange={(value) => {
                if (Array.isArray(value) && value.length === 2) {
                  onPriceRangeChange([value[0], value[1]]);
                }
              }}
              min={0}
              max={maxPrice}
              step={100000}
              minStepsBetweenValues={1}
              className="w-full"
            />
          </DirectionProvider>
          <div className="mt-4 flex justify-between text-xs text-slate-500">
            <span>{priceRange[0].toLocaleString("fa-IR")} تومان</span>
            <span>{priceRange[1].toLocaleString("fa-IR")} تومان</span>
          </div>
        </section>

        <div className="border-t border-slate-200 pt-4">
          <h2 className="mb-1 text-base font-semibold text-slate-900">
            تعداد نفرات
          </h2>
          <p className="mb-4 text-sm text-slate-500">
            تعداد نفرات مورد نظر خود را انتخاب کنید
          </p>
          <div className="grid gap-2">
            {capacityOptions.map(({ value, label }) => (
              <label key={value} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={capacities.includes(value)}
                  onChange={(event) =>
                    onCapacitiesChange(
                      toggleValue(capacities, value, event.target.checked)
                    )
                  }
                  className="accent-[#10B981]"
                />
                {label}
              </label>
            ))}
          </div>
        </div>

        <div className="border-t border-slate-200 pt-4">
          <h2 className="mb-1 text-base font-semibold text-slate-900">
            امکانات
          </h2>
          <p className="mb-4 text-sm text-slate-500">
            امکانات مورد نظر خود را انتخاب کنید
          </p>
          <div className="grid gap-2">
            {facilityOptions.map(({ value, label }) => (
              <label key={value} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={facilities.includes(value)}
                  onChange={(event) =>
                    onFacilitiesChange(
                      toggleValue(facilities, value, event.target.checked)
                    )
                  }
                  className="accent-[#10B981]"
                />
                {label}
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Filtters;
