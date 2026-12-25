"use client";

import { useHotelPhoto } from "@/components/HotelPhotoProvider";

export default function HotelHero() {
  const { selectedPhoto, nextPhoto, previousPhoto } = useHotelPhoto();

  return (
    <div
      className="w-full h-100 relative bg-cover bg-center flex justify-end"
      style={{ backgroundImage: `url('${selectedPhoto}')` }}
    >
      <button
        type="button"
        className="bg-white text-base p-2 rounded-2xl h-fit mx-5 mt-5 transition-all duration-500 hover:bg-amber-100 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)]"
      >
        دیدن تمامی اتاق ها
      </button>
      <div className="absolute bottom-5 flex gap-5 right-5">
        <button
          type="button"
          aria-label="تصویر بعدی"
          onClick={nextPhoto}
          className="bg-white p-1 rounded-full"
        >
          →
        </button>
        <button
          type="button"
          aria-label="تصویر قبلی"
          onClick={previousPhoto}
          className="bg-white p-1 rounded-full"
        >
          ←
        </button>
      </div>
    </div>
  );
}
