import React from "react";
import Image from "next/image";
import { Wifi, Coffee, Car, Utensils } from "lucide-react";

function About() {
  return (
    <>
      <div className="grid md:grid-cols-2 md:gap-16 gap-4 mx-12 md:mx-0">
        <div className="">
          <Image
            src="/images/HotelOutside.png"
            alt="hotel Pic"
            width={500}
            height={500}
            className="w-full h-fit rounded-2xl"
          ></Image>
        </div>
        <div className="grid gap-6">
          <h2 className="md:text-3xl text-2xl font-bold leading-tight text-center">
            اقامتی آرام و دلنشین در محیطی راحت و صمیمی
          </h2>
          <p className=" text-right">
            هتل ما با فراهم کردن فضایی آرام، اتاق‌هایی تمیز و امکانات رفاهی
            مناسب، تلاش می‌کند اقامتی خاطره‌انگیز برای شما رقم بزند. چه برای سفر
            کاری و چه برای تفریح به شهر آمده باشید، راحتی و رضایت شما اولویت
            ماست.
          </p>
          <ul className="grid md:grid-cols-2 md:gap-16 gap-4">
            <li className="grid gap-4">
              <h2 className="md:text-[20px] font-bold text-1xl leading-tight flex gap-2 text-right items-center flex-row-reverse">
                <Wifi size={28} />
                اینترنت رایگان
              </h2>
              <p className="text-right">
                در تمام بخش‌های هتل به اینترنت پرسرعت و رایگان دسترسی دارید.
              </p>
            </li>

            <li className="grid gap-4">
              <h2 className="md:text-[20px] font-bold text-1xl leading-tight flex gap-2 text-right items-center flex-row-reverse">
                <Coffee size={28} />
                صبحانه متنوع
              </h2>
              <p className="text-right">
                روز خود را با صبحانه‌ای تازه و متنوع در محیطی دلنشین آغاز کنید.
              </p>
            </li>

            <li className="grid gap-4">
              <h2 className="md:text-[20px] font-bold text-1xl leading-tight flex gap-2 text-right items-center flex-row-reverse">
                <Car size={28} />
                پارکینگ اختصاصی
              </h2>
              <p className="text-right">
                با استفاده از پارکینگ هتل، خودروی خود را با خیال راحت پارک کنید.
              </p>
            </li>

            <li className="grid gap-4">
              <h2 className="md:text-[20px] font-bold text-1xl leading-tight flex gap-2 text-right items-center flex-row-reverse">
                <Utensils size={28} />
                رستوران هتل
              </h2>
              <p className="text-right">
                از انواع غذاهای خوش‌طعم و باکیفیت در رستوران هتل لذت ببرید.
              </p>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
}

export default About;
