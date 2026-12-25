export type Hotel = {
  id: number;
  name: string;
  price: number;
  capacity: number;
  rating: number;
  image: string;
  photos: string[];
  description: string;
  facilities: string[];
};

export const hotels: Hotel[] = [
  {
    id: 1,
    name: "اتاق دو تخته دلوکس",
    price: 2500000,
    capacity: 2,
    rating: 4.5,
    image: "/images/rooms/hotel-1-1.jpg",
    photos: [
      "/images/rooms/hotel-1-1.jpg",
      "/images/rooms/hotel-1-2.jpg",
      "/images/rooms/hotel-1-3.jpg",
      "/images/rooms/hotel-1-4.jpg",
      "/images/rooms/hotel-1-5.jpg",
    ],
    description:
      "اتاقی آرام و لوکس برای دو نفر، با تخت دلباری، نور طبیعی دلنشین و نمایی که اقامت شم را به تجربه‌ای ویژه و به‌یادماندنی تبدیل می‌کند.",
    facilities: ["wifi", "parking", "breakfast"],
  },
  {
    id: 2,
    name: "اتاق یک‌ نفره مدرن",
    price: 1500000,
    capacity: 1,
    rating: 4,
    image: "/images/rooms/hotel-1-2.jpg",
    photos: [
      "/images/rooms/hotel-1-2.jpg",
      "/images/rooms/hotel-1-3.jpg",
      "/images/rooms/hotel-1-1.jpg",
      "/images/rooms/hotel-1-5.jpg",
      "/images/rooms/hotel-1-4.jpg",
    ],
    description:
      "اتاقی دنج و مدرن برای مسافران مجرد، طراحی‌شده برای استراحتی مطمئن و خصوصی با امکانات ضروری برای یک اقامت راحت.",
    facilities: ["wifi"],
  },
  {
    id: 3,
    name: "سوئیت خانوادگی",
    price: 4000000,
    capacity: 4,
    rating: 5,
    image: "/images/rooms/hotel-1-3.jpg",
    photos: [
      "/images/rooms/hotel-1-3.jpg",
      "/images/rooms/hotel-1-1.jpg",
      "/images/rooms/hotel-1-4.jpg",
      "/images/rooms/hotel-1-2.jpg",
      "/images/rooms/hotel-1-5.jpg",
    ],
    description:
      "سوئیت خانواده‌پسند و простор با دو اتاق خواب مجزا، فضای نشیمن راحت و امکانات ویژه برای اقامتی بی‌دغدغه کنار عزیزانتان.",
    facilities: ["wifi", "parking"],
  },
  {
    id: 4,
    name: "اتاق سه‌ نفره",
    price: 3000000,
    capacity: 3,
    rating: 4.5,
    image: "/images/rooms/hotel-1-4.jpg",
    photos: [
      "/images/rooms/hotel-1-4.jpg",
      "/images/rooms/hotel-1-5.jpg",
      "/images/rooms/hotel-1-2.jpg",
      "/images/rooms/hotel-1-1.jpg",
      "/images/rooms/hotel-1-3.jpg",
    ],
    description:
      "اتاقی روشن و خوش‌چشم برای خانواده یا دوستان، با چیدمانی راحت، فضای ذخیره‌سازی کافی و صبحانه‌ای تازه برای شروع روزی دلپذیر.",
    facilities: ["breakfast", "wifi"],
  },
  {
    id: 5,
    name: "سوئیت رویال",
    price: 5500000,
    capacity: 4,
    rating: 4.9,
    image: "/images/rooms/hotel-1-5.jpg",
    photos: [
      "/images/rooms/hotel-1-5.jpg",
      "/images/rooms/hotel-1-1.jpg",
      "/images/rooms/hotel-1-3.jpg",
      "/images/rooms/hotel-1-2.jpg",
      "/images/rooms/hotel-1-4.jpg",
    ],
    description:
      "سوئیتی مجلل با دو خواب، سالن پذیرایی اختصاصی و جزئیات طراحی لوکس؛ انتخابی خاص برای مهمانی‌هایی که به آسایش و شکوه سفر اهمیت می‌دهند.",
    facilities: ["wifi", "parking", "breakfast"],
  },
  {
    id: 6,
    name: "اتاق شاه‌ نشین",
    price: 3500000,
    capacity: 2,
    rating: 4.7,
    image: "/images/rooms/hotel-1-1.jpg",
    photos: [
      "/images/rooms/hotel-1-1.jpg",
      "/images/rooms/hotel-1-5.jpg",
      "/images/rooms/hotel-1-4.jpg",
      "/images/rooms/hotel-1-2.jpg",
      "/images/rooms/hotel-1-3.jpg",
    ],
    description:
      "اتاقی خاص برای زوج‌ها و مسافران عاشق جزئیات، با تخت بزرگ، چیدمان رمانتیک و فضایی آرام که هر لحظه اقامت را دلنشین‌تر می‌کند.",
    facilities: ["wifi", "breakfast"],
  },
  {
    id: 7,
    name: "اتاق اقتصادی شهر",
    price: 900000,
    capacity: 1,
    rating: 4.2,
    image: "/images/rooms/hotel-1-2.jpg",
    photos: [
      "/images/rooms/hotel-1-2.jpg",
      "/images/rooms/hotel-1-4.jpg",
      "/images/rooms/hotel-1-1.jpg",
      "/images/rooms/hotel-1-5.jpg",
      "/images/rooms/hotel-1-3.jpg",
    ],
    description:
      "گزینه‌ای اقتصادی اما شیک و تمیز برای گردشگرهای مستقل، با دسترسی آسان، اینترنت پایدار و فضایی آرام برای استراحت پس از روزهای پرماجرا.",
    facilities: ["wifi"],
  },
];