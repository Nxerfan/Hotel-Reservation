import React from "react";
import About from "@/components/About";
import Rooms from "@/components/Rooms";
import SearchForm from "@/components/SearchForm";
const page = () => {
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
        <Rooms />
      </div>
    </>
  );
};

export default page;
