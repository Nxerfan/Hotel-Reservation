"use client";

import React, { useState } from "react";
import { hotels } from "@/data/hotels";
import Filtters from "./Filtters";
import HotelCard from "./HotelCard";
import SearchResult from "./SearchResult";

const maxPrice = Math.max(...hotels.map((hotel) => hotel.price));

const HotelsPage = () => {
  const [priceRange, setPriceRange] = useState<[number, number]>([
    0,
    maxPrice,
  ]);
  const [capacities, setCapacities] = useState<number[]>([]);
  const [facilities, setFacilities] = useState<string[]>([]);

  const filteredHotels = hotels.filter((hotel) => {
    const priceMatch =
      hotel.price >= priceRange[0] && hotel.price <= priceRange[1];
    const capacityMatch =
      capacities.length === 0 ||
      capacities.some((capacity) =>
        capacity === 4 ? hotel.capacity >= 4 : hotel.capacity === capacity
      );
    const facilitiesMatch = facilities.every((facility) =>
      hotel.facilities.includes(facility)
    );

    return priceMatch && capacityMatch && facilitiesMatch;
  });

  return (
    <div
      dir="rtl"
      className="mx-auto my-8 grid max-w-7xl grid-cols-1 gap-6 px-4 md:grid-cols-[280px_minmax(0,1fr)]"
    >
      <Filtters
        priceRange={priceRange}
        maxPrice={maxPrice}
        onPriceRangeChange={setPriceRange}
        capacities={capacities}
        onCapacitiesChange={setCapacities}
        facilities={facilities}
        onFacilitiesChange={setFacilities}
      />
      <main className="min-w-0 space-y-4">
        <SearchResult />
        <h1 className="text-xl font-bold">
          هتل‌های موجود ({filteredHotels.length})
        </h1>
        {filteredHotels.length > 0 ? (
          filteredHotels.map((hotel) => (
            <HotelCard key={hotel.id} hotel={hotel} />
          ))
        ) : (
          <p className="rounded-xl bg-slate-100 p-6 text-center text-slate-500">
            هتلی با مشخصات انتخابی شما پیدا نشد.
          </p>
        )}
      </main>
    </div>
  );
};

export default HotelsPage;