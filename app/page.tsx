import React from "react";
import About from "@/components/About";
import Rooms from "@/components/Rooms";
import SearchForm from "@/components/SearchForm";
import { hotels } from "@/data/hotels";
import Link from "next/link";
const HomePage = () => {
  return (
    <>
      <div className="relative h-fit">
        <div className="relative w-full h-[450px] bg-[url('/images/banner.png')] bg-cover bg-center bg-no-repeat rounded-b-[40px] overflow-hidden">
          <div className="absolute inset-0 bg-black/40 rounded-b-[40px]" />
          <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white">
            <h1 className="text-3xl md:text-5xl font-bold">
              بهترین هتل‌ها را پیدا کنید
            </h1>

            <p className="mt-4 text-lg">
              اقامتی راحت و خاطره‌انگیز را تجربه کنید
            </p>
          </div>
        </div>
        <SearchForm />
      </div>
      <div className="w-full h-full md:px-12 md:px-72  mt-24">
        <About />
        <div className="mt-16 mb-5">
          <Rooms hotels={hotels.slice(0, 6)} />
        </div>
        <Link href="/rooms" className="flex justify-center mb-5">
          <button className=" w-full bg-[#0d1a14] text-white font-bold py-2 px-4 rounded hover:bg-[#1a3025]/90 transition-all duration-500">
            مشاهده همه اتاق‌ها
          </button>
        </Link>
      </div>
    </>
  );
};

export default HomePage;
