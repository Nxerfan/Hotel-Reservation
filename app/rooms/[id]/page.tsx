import React from "react";
import { hotels } from "@/data/hotels";
import HotelGallery from "@/components/HotelGallery";
import HotelHero from "@/components/HotelHero";
import { HotelPhotoProvider } from "@/components/HotelPhotoProvider";
import { Coffee, CarFront, Sparkles, Star, Users, Wifi } from "lucide-react";

export function generateStaticParams() {
  return hotels.map((hotel) => ({ id: String(hotel.id) }));
}

const MyRooms = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  const hotel = hotels.find((item) => item.id === Number(id));
  if (!hotel)
    return (
      <div className="h-screen w-full flex items-center justify-center text-center ">
        <span className="text-5xl p-15 bg-amber-400 rounded-full">
          404 <br />
          اتاق مورد نظر پیدا نشد!
        </span>
      </div>
    );
  const facilityLabels: Record<string, string> = {
    wifi: "وای فای",
    parking: "پارکینگ",
    breakfast: "صبحانه",
  };

  const facilityIcons: Record<string, React.ReactNode> = {
    wifi: <Wifi size={26} strokeWidth={1.8} />,
    parking: <CarFront size={26} strokeWidth={1.8} />,
    breakfast: <Coffee size={26} strokeWidth={1.8} />,
  };
  const Features2 = hotel.facilities.length;
  const Features = `repeat(${Features2}, minmax(0, 1fr))`;
  return (
    <HotelPhotoProvider photos={hotel.photos}>
      <div className="">
        <HotelHero />
        <div className="h-fit w-full py-12 px-18 grid grid-cols-[75%_25%] gap-8 justify-center">
          <div className="flex flex-col gap-5 w-full justify-center items-center rounded-[28px] bg-[#fbfbf8] p-8 shadow-[0_12px_40px_rgba(14,26,20,0.12)]">
            <div className="grid gap-2 ">
              <div className="mx-auto mb-3 flex  gap-2 rounded-full border border-[#dfe4df] bg-white px-4 py-1.5 text-sm font-medium text-[#466052] shadow-sm">
                اتاق شماره ی {hotel.id}
              </div>
              <div className="flex gap-5 items-center justify-center ">
                <div className="border-l-2 border-gray-300 pl-12 flex flex-col gap-2 w-full items-center justify-center">
                  <h2 className="text-4xl text-[#0e1a14] ">
                    اتاق {hotel.name}
                  </h2>
                  <div className="flex items-center gap-1.5 text-[#b88a32]">
                    <Star size={18} fill="currentColor" strokeWidth={1.5} />
                    <span>{hotel.rating} / 5</span>
                  </div>
                </div>
                <div className="w-full flex flex-col gap-2 items-center justify-center">
                  <span className="flex items-center gap-2 text-lg bg-[#eef2ee] text-[#0e1a14] px-4 py-2.5 rounded-xl">
                    <Users size={20} strokeWidth={1.8} />
                    ظرفیت: {hotel.capacity} نفر
                  </span>
                </div>
              </div>
              <span className="text-lg px-4 justify-self-center py-2 rounded-xl mb-4">
                {hotel.description}
              </span>
            </div>
            <div className="flex w-full justify-center items-center pt-5 px-16">
              <div className="w-full items-center justify-center flex border-t-1 h-16 items-center justify-center flex-col">
                <button className=" text-xl bg-[#0d1a14] text-white  py-2 rounded-xl w-[70%]  hover:bg-[#0e1a14]/90 transition-all duration-500">
                  رزرو اتاق
                </button>
              </div>
              <div className="text-center w-full border-t-1 h-16 items-center justify-center flex flex-col">
                <p className="text-xl font-bold">قیمت: {hotel.price} تومان</p>
                <span>برای هر شب</span>
              </div>
            </div>
          </div>
          <div className="">
            <HotelGallery photos={hotel.photos} hotelName={hotel.name} />
          </div>
        </div>
        <div
          className="grid border-t border-[#e5e7e5] mt-4 py-7 px-18 "
          style={{ gridTemplateColumns: Features }}
        >
          {hotel.facilities.map((facility) => (
            <div
              key={facility}
              className="mr-4 flex min-h-24 items-center justify-center gap-3 rounded-2xl border border-[#e4e8e4] bg-white p-4 text-center text-[#1f3328] shadow-[0_8px_24px_rgba(14,26,20,0.08)] transition-transform duration-300 hover:-translate-y-1"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#eef3ef] text-[#315c4a]">
                {facilityIcons[facility] ?? (
                  <Sparkles size={26} strokeWidth={1.8} />
                )}
              </span>
              {facilityLabels[facility] ?? facility}
            </div>
          ))}
        </div>
      </div>
    </HotelPhotoProvider>
  );
};

export default MyRooms;
