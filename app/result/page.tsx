"use client";

import SearchForm from "@/components/SearchForm";
import HotelsCards from "@/components/HotelsCards";

const rooms = () => {
  return (
    <>
      <div className="relative h-fit mb-25 ">
        <div className="relative w-full h-[350px] bg-[url('/images/RommBanner.jpg')] bg-cover bg-center bg-no-repeat rounded-b-[40px] overflow-hidden">
          <div className="absolute inset-0 bg-black/40 rounded-b-[40px]" />
          <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white">
            <h1 className="text-3xl md:text-5xl font-bold">
              اتاق های موجود برای اقامت شما
            </h1>

            <p className="mt-4 text-lg">
              بهترین اتاق های مجموعه ی ما برای راحتی شما
            </p>
          </div>
        </div>
        <SearchForm buttonText="جستجو مجدد" />
      </div>
      <HotelsCards />
    </>
  );
};

export default rooms;
