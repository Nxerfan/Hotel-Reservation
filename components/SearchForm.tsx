import React from "react";
import GuestSelector from "@/components/GuestSelector";
import DateSelector from "@/components/DateSelector";
type SearchFormProps = {
  buttonText?: string;
};
const SearchForm = ({ buttonText = "جستجو" }: SearchFormProps) => {
  return (
    <div className=" absolute dir-ltr gap-4 md:gap-0 bottom-[-75px] md:bottom-[-50px] flex-col md:flex-row left-1/2 z-50 dir flex md:h-[100px] w-[75%] md:w-[50%] -translate-x-1/2 items-center justify-between rounded-2xl border border-zinc-200 bg-white p-5 shadow-[0px_50px_100px_-20px_rgba(50,50,93,0.25),0px_30px_60px_-30px_rgba(0,0,0,0.3)]">
      <GuestSelector />
      <DateSelector />
      <button
        type="submit"
        className="flex h-[52px] order-lastorder-first items-center justify-center rounded-lg bg-zinc-900 px-8 text-sm font-medium text-white transition-all duration-200 hover:bg-zinc-700 active:scale-[0.98] active:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 focus-visible:ring-offset-2"
      >
        {buttonText}
      </button>
    </div>
  );
};

export default SearchForm;
