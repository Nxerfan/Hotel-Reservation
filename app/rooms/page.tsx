"use client";
import { useState } from "react";
import Rooms from "@/components/Rooms";
import Filtters from "@/components/Filtters";
import { hotels } from "@/data/hotels";

const MyRooms = () => {
  const maxPrice = Math.max(...hotels.map((hotel) => hotel.price));
  const [priceRange, setPriceRange] = useState<[number, number]>([0, maxPrice]);
  const [capacities, setCapacities] = useState<number[]>([]);
  const [facilities, setFacilities] = useState<string[]>([]);

  const filteredHotels = hotels.filter((hotel) => {
    const priceMatch =
      hotel.price >= priceRange[0] && hotel.price <= priceRange[1];
    const capacityMatch =
      capacities.length === 0 ||
      capacities.some((capacity) =>
        capacity === 4 ? hotel.capacity >= 4 : hotel.capacity === capacity,
      );
    const facilitiesMatch = facilities.every((facility) =>
      hotel.facilities.includes(facility),
    );

    return priceMatch && capacityMatch && facilitiesMatch;
  });

  return (
    <div className="">
      <h1 className="text-center text-3xl font-bold text-[#0e1a14] pt-20">
        اتاق ها
      </h1>
      <div className="grid grid-cols-1 gap-4 px-4 py-8 md:grid-cols-[300px_1fr] align-items-start md:px-8 lg:px-16">
        <Filtters
          priceRange={priceRange}
          maxPrice={maxPrice}
          onPriceRangeChange={setPriceRange}
          capacities={capacities}
          onCapacitiesChange={setCapacities}
          facilities={facilities}
          onFacilitiesChange={setFacilities}
        />
        <Rooms hotels={filteredHotels}  />
      </div>
    </div>
  );
};

export default MyRooms;
