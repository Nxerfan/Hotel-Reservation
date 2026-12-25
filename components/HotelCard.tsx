import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { Hotel } from "@/data/hotels";

const facilityLabels: Record<string, string> = {
  wifi: "وای فای",
  parking: "پارکینگ",
  breakfast: "صبحانه",
};

type HotelCardProps = {
  hotel: Hotel;
};

const HotelCard = ({ hotel }: HotelCardProps) => {
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white sm:flex-row">
      <Image
        src={hotel.image}
        alt={hotel.name}
        width={600}
        height={400}
        className="h-52 w-full object-cover sm:h-auto sm:w-56"
      />
      <div className="grid flex-1 gap-3 p-5">
        <h2 className="text-lg font-bold text-slate-900">{hotel.name}</h2>
        <p className="text-sm text-slate-600">{hotel.capacity} نفر ظرفیت</p>
        <p className="text-sm text-slate-600">
          امتیاز {hotel.rating.toLocaleString("fa-IR")}
        </p>
        <p className="font-semibold text-slate-900">
          {hotel.price.toLocaleString("fa-IR")} تومان
        </p>
        <p className="text-sm text-slate-600">
          امکانات:
          {hotel.facilities
            .map((facility) => facilityLabels[facility] ?? facility)
            .join("، ")}
        </p>
        <Link
          href={`/rooms/${hotel.id}`}
          className="w-fit rounded-lg bg-[#0e1a14] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#1f3328] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#315c4a]"
        >
          مشاهد  ه جزئیات اتاق
        </Link>
      </div>
    </article>
  );
};

export default HotelCard;
