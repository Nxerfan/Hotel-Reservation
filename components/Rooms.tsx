import React from "react";
import Image from "next/image";
import { hotels as hotelData, Hotel } from "@/data/hotels";

const facilityLabels: Record<string, string> = {
  wifi: "وای فای",
  parking: "پارکینگ",
  breakfast: "صبحانه",
};

function Rooms({ hotels = hotelData }: { hotels?: Hotel[] }) {
  return (
    <div dir="rtl" className="grid grid-cols-1 gap-4  sm:grid-cols-2 xl:grid-cols-3">
      {hotels.map((hotel) => (
        <article
          key={hotel.id}
          className="overflow-hidden rounded-sm border border-neutral-200 transition-colors hover:border-neutral-400"
        >
          <Image
            src={hotel.image}
            alt={hotel.name}
            width={600}
            height={400}
            className="h-45 w-full object-cover md:h-72"
          />

          <div className="grid gap-3 p-4 md:p-5">
            <h2 className="text-right text-xl font-bold leading-tight">
              {hotel.name}
            </h2>
            <p className="text-right font-semibold">
              {hotel.price.toLocaleString("fa-IR")} تومان
            </p>

            <table className="w-full border-y border-neutral-200 text-right">
              <thead>
                <tr className="divide-x divide-neutral-200">
                  <th className="px-2 pb-1 pt-3 text-xs font-normal text-neutral-500">
                    ظرفیت
                  </th>
                  <th className="px-2 pb-1 pt-3 text-xs font-normal text-neutral-500">
                    امتیاز
                  </th>
                  <th className="px-2 pb-1 pt-3 text-xs font-normal text-neutral-500">
                    امکانات
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="divide-x divide-neutral-200">
                  <td className="px-2 pb-3 pt-1 font-medium">
                    {hotel.capacity} نفر
                  </td>
                  <td className="px-2 pb-3 pt-1 font-medium">
                    {hotel.rating.toLocaleString("fa-IR")}
                  </td>
                  <td className="px-2 pb-3 pt-1 text-sm font-medium">
                    {hotel.facilities
                      .map((facility) => facilityLabels[facility] ?? facility)
                      .join("، ")}
                  </td>
                </tr>
              </tbody>
            </table>
            <div className="flex gap-5 justify-center">
              <button
                type="button"
                className="cursor-pointer rounded-sm bg-[#e0a05a] px-7 py-3.5 text-[15px] font-semibold text-[#1a1209] transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#e0a05a] disabled:cursor-not-allowed disabled:opacity-50"
              >
                رزرو کردن
              </button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

export default Rooms;
