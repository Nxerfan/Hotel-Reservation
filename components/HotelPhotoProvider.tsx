"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

type PhotoContextValue = {
  selectedPhoto: string;
  selectPhoto: (index: number) => void;
  nextPhoto: () => void;
  previousPhoto: () => void;
};

const PhotoContext = createContext<PhotoContextValue | null>(null);

export function HotelPhotoProvider({
  photos,
  children,
}: {
  photos: string[];
  children: ReactNode;
}) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const value = {
    selectedPhoto: photos[selectedIndex],
    selectPhoto: setSelectedIndex,
    nextPhoto: () =>
      setSelectedIndex((index) => (index + 1) % photos.length),
    previousPhoto: () =>
      setSelectedIndex((index) => (index - 1 + photos.length) % photos.length),
  };

  return <PhotoContext.Provider value={value}>{children}</PhotoContext.Provider>;
}

export function useHotelPhoto() {
  const context = useContext(PhotoContext);
  if (!context) throw new Error("useHotelPhoto must be used inside HotelPhotoProvider");
  return context;
}