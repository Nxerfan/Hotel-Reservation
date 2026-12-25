export type Hotel = {
  id: number;
  name: string;
  price: number;
  capacity: number;
  rating: number;
  image: string;
  facilities: string[];
};

export const hotels: Hotel[] = [
  {
    id: 1,
    name: "هتل پارسیان",
    price: 2500000,
    capacity: 2,
    rating: 4.5,
    image: "/images/hotel-1.jpg",
    facilities: ["wifi", "parking", "breakfast"],
  },
  {
    id: 2,
    name: "هتل آسمان",
    price: 1500000,
    capacity: 1,
    rating: 4,
    image: "/images/hotel-2.jpg",
    facilities: ["wifi"],
  },
  {
    id: 3,
    name: "هتل آرامش",
    price: 4000000,
    capacity: 4,
    rating: 5,
    image: "/images/hotel-3.jpg",
    facilities: ["wifi", "parking"],
  },
  {
    id: 4,
    name: "هتل دریا",
    price: 3000000,
    capacity: 3,
    rating: 4.5,
    image: "/images/hotel-4.jpg",
    facilities: ["breakfast", "wifi"],
  },
];