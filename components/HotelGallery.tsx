
"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useHotelPhoto } from "@/components/HotelPhotoProvider";

type Props = {
  photos: string[];
  hotelName: string;
};

export default function HotelGallery({ photos, hotelName }: Props) {
  const [showAll, setShowAll] = useState(false);
  const { selectedPhoto, selectPhoto } = useHotelPhoto();

  return (
    <div className="grid grid-cols-2 gap-4">
      {photos
        .slice(0, showAll ? photos.length : 4)
        .map((photo, index) => (
          <button
            key={index}
            type="button"
            onClick={() => selectPhoto(index)}
            aria-label={`انتخاب عکس ${index + 1} از ${hotelName}`}
            aria-pressed={selectedPhoto === photo}
            className="block w-full rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#315c4a]"
          >
            <Image
              width={2000}
              height={2000}
              src={photo}
              alt={`${hotelName} - عکس ${index + 1}`}
              className={`w-full h-auto rounded-xl object-cover ${
                selectedPhoto === photo ? "ring-2 ring-[#315c4a]" : ""
              }`}
            />
          </button>
        ))}

      {photos.length > 4 && !showAll && (
        <button
          type="button"
          className="col-span-2 flex items-center justify-center gap-2 bg-[#eef2ee] p-4 rounded-xl text-[#1f3328] transition-colors hover:bg-[#e3eae5]"
          onClick={() => setShowAll(true)}
        >
          <ChevronDown size={20} strokeWidth={1.8} />
          نمایش بیشتر +{photos.length - 4}
        </button>
      )}
    </div>
  );
}
