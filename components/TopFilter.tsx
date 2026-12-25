"use client";
import { useState } from "react";
const TopFilter = () => {
  const [activeFilter, setActiveFilter] = useState("all");

  return (
    <>
      <div className="w-[85%]  bg-gray-100 mx-auto p-5 rounded-xl flex items-center justify-between flex-row">
        <div className="md:flex gap-2 hidden ">
          <div className="hidden md:flex gap-2">
            <button
              onClick={() => setActiveFilter("all")}
              className={`rounded-lg px-5 py-2 ${
                activeFilter === "all"
                  ? "bg-zinc-900 text-white"
                  : "bg-gray-300 text-black"
              }`}
            >
              همه اتاق ها
            </button>

            <button
              onClick={() => setActiveFilter("suite")}
              className={`rounded-lg px-5 py-2 ${
                activeFilter === "suite"
                  ? "bg-zinc-900 text-white"
                  : "bg-gray-300 text-black"
              }`}
            >
              سوییت ها
            </button>

            <button
              onClick={() => setActiveFilter("vip")}
              className={`rounded-lg px-5 py-2 ${
                activeFilter === "vip"
                  ? "bg-zinc-900 text-white"
                  : "bg-gray-300 text-black"
              }`}
            >
              اتاق های vip
            </button>
          </div>
        </div>

        <div className="md:hidden">
          <select
            id="room-sort"
            name="room-sort"
            className="bg-gray-300 py-2 rounded-lg md:px-5 "
          >
            <option> همه اتاق ها</option>
            <option> سوییت ها </option>
            <option> اتاق های vip</option>
          </select>
        </div>

        <div>
          <select
            id="sort-by"
            name="sort-by"
            className="bg-gray-300 py-2 rounded-lg md:px-5 "
          >
            <option disabled>مرتب سازی بر اساس</option>
            <option>ارزانترین </option>
            <option>بیشترین تخفیف</option>
            <option>گران ترین </option>
          </select>
        </div>
      </div>
    </>
  );
};

export default TopFilter;
