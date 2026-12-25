# راهنمای آموزشی صفحه نتایج هتل‌ها

این راهنما کمک می‌کند جریان فیلترشدن و نمایش هتل‌ها را در
`components/HotelsCards.tsx` قدم‌به‌قدم بفهمید. هدف فقط دانستن اینکه کد چه
می‌کند نیست؛ می‌خواهیم ببینیم چرا state در این کامپوننت قرار دارد، داده چطور
بین کامپوننت‌ها حرکت می‌کند و چطور می‌توانید قابلیت‌های بعدی را خودتان اضافه
کنید.

## تصویر کلی

جریان برنامه این است:

```text
data/hotels.ts
      │ فهرست اولیه هتل‌ها
      ▼
components/HotelsCards.tsx ── state فیلترها و محاسبه هتل‌های منطبق
      ├── components/Filtters.tsx ── نمایش کنترل‌ها و گزارش تغییر کاربر
      ├── components/SearchResult.tsx ── نوار بالای نتایج
      └── components/HotelCard.tsx ── نمایش هر هتل
```

صفحه‌ی `app/result/page.tsx` کامپوننت `HotelsCards` را زیر فرم جستجو قرار
می‌دهد. بنابراین `HotelsCards` بخش اصلی نتایج است: فیلترها را نگه می‌دارد،
داده را فیلتر می‌کند و نتیجه را نمایش می‌دهد.

## هر فایل چه مسئولیتی دارد؟

- `data/hotels.ts`: داده‌ی خام هتل‌ها و نوع TypeScript به نام `Hotel`.
- `components/HotelsCards.tsx`: state، منطق تطبیق هتل‌ها و چیدمان کلی.
- `components/Filtters.tsx`: کنترل‌های قیمت، ظرفیت و امکانات. این کامپوننت
  خودش تصمیم نمی‌گیرد چه هتل‌هایی نمایش داده شوند؛ فقط مقدارها را از والد
  می‌گیرد و تغییرها را به والد اعلام می‌کند.
- `components/HotelCard.tsx`: دریافت یک هتل و نمایش اطلاعات آن.
- `components/SearchResult.tsx`: نمایش نوار بالای فهرست نتایج.

## بررسی `HotelsCards.tsx` بخش‌به‌بخش

### ۱. importها

```tsx
import React, { useState } from "react";
import { hotels } from "@/data/hotels";
import Filtters from "./Filtters";
import HotelCard from "./HotelCard";
import SearchResult from "./SearchResult";
```

- `useState` برای نگه‌داری انتخاب‌های کاربر استفاده می‌شود.
- `hotels` داده‌ی اولیه است؛ این آرایه در طول فیلترشدن تغییر نمی‌کند.
- `Filtters`، `HotelCard` و `SearchResult` اجزای بصری‌ای هستند که در JSX
  استفاده می‌شوند.
- علامت `@/` یک alias در تنظیمات پروژه است و به مسیر اصلی پروژه اشاره می‌کند.

### ۲. state فیلترها

```tsx
const [priceRange, setPriceRange] = useState<[number, number]>([
  0,
  5000000,
]);
const [capacities, setCapacities] = useState<number[]>([]);
const [facilities, setFacilities] = useState<string[]>([]);
```

هر فراخوانی `useState` دو چیز می‌دهد:

1. مقدار فعلی؛ مثلاً `priceRange`.
2. تابع تغییر آن؛ مثلاً `setPriceRange`.

`priceRange` یک **tuple** است: آرایه‌ای با دقیقاً دو عدد. عدد اول حداقل قیمت و
عدد دوم حداکثر قیمت است. بنابراین مقدار اولیه یعنی «از صفر تا پنج میلیون
تومان».

`capacities` و `facilities` آرایه‌اند، چون کاربر می‌تواند چند گزینه را هم‌زمان
انتخاب کند. هر دو در ابتدا خالی هستند؛ آرایه‌ی خالی در این پیاده‌سازی یعنی
«برای این گروه محدودیتی اعمال نکن».

چرا state اینجاست، نه داخل `Filtters`؟ چون `HotelsCards` هم کنترل‌ها و هم
فهرست نتیجه را کنار هم مدیریت می‌کند. با قرارگرفتن state در والد، یک تغییر
در فیلتر می‌تواند فوراً نتیجه را دوباره محاسبه کند.

### ۳. محاسبه‌ی هتل‌های منطبق

```tsx
const filteredHotels = hotels.filter((hotel) => {
  const priceMatch =
    hotel.price >= priceRange[0] && hotel.price <= priceRange[1];

  const capacityMatch =
    capacities.length === 0 ||
    capacities.some((capacity) =>
      capacity === 4 ? hotel.capacity >= 4 : hotel.capacity === capacity
    );

  const facilitiesMatch = facilities.every((facility) =>
    hotel.facilities.includes(facility)
  );

  return priceMatch && capacityMatch && facilitiesMatch;
});
```

`filter` آرایه‌ی اصلی را می‌خواند و **آرایه‌ی جدیدی** شامل مواردی می‌سازد که
تابع داخل آن برایشان `true` برگرداند. اینجا برای هر هتل سه شرط بررسی می‌شود:

#### شرط قیمت

```tsx
hotel.price >= priceRange[0] && hotel.price <= priceRange[1]
```

هتل باید هم از حداقل قیمت بیشتر یا برابر باشد و هم از حداکثر قیمت کمتر یا
برابر. `&&` یعنی هر دو شرط لازم‌اند.

#### شرط ظرفیت

```tsx
capacities.length === 0 || capacities.some(...)
```

- اگر هیچ ظرفیتی انتخاب نشده باشد (`length === 0`)، همه‌ی ظرفیت‌ها از این
  فیلتر عبور می‌کنند.
- در غیر این صورت، `some` بررسی می‌کند که آیا ظرفیت هتل با **حداقل یکی** از
  گزینه‌های انتخاب‌شده منطبق است یا نه. پس انتخاب ظرفیت‌های ۱ و ۲ یعنی هتل
  یک‌نفره **یا** دونفره.
- گزینه‌ی `4` معنای «چهار نفر یا بیشتر» دارد، برای همین شرط آن
  `hotel.capacity >= 4` است. گزینه‌های دیگر تطبیق دقیق دارند.

#### شرط امکانات

```tsx
facilities.every((facility) =>
  hotel.facilities.includes(facility)
)
```

`every` یعنی **تمام** امکانات انتخاب‌شده باید در هتل موجود باشند. برای مثال،
اگر وای‌فای و پارکینگ انتخاب شوند، هتل باید هر دو را داشته باشد.

این با ظرفیت تفاوت دارد:

- ظرفیت‌ها با `some` ترکیب می‌شوند: یکی از گزینه‌های انتخاب‌شده کافی است.
- امکانات با `every` ترکیب می‌شوند: همه‌ی گزینه‌های انتخاب‌شده لازم‌اند.

در پایان:

```tsx
return priceMatch && capacityMatch && facilitiesMatch;
```

سه گروه فیلتر با `&&` ترکیب می‌شوند؛ هتل باید هم‌زمان قیمت، ظرفیت و امکانات
انتخابی را رعایت کند.

### ۴. اتصال فیلترها به state

```tsx
<Filtters
  priceRange={priceRange}
  onPriceRangeChange={setPriceRange}
  capacities={capacities}
  onCapacitiesChange={setCapacities}
  facilities={facilities}
  onFacilitiesChange={setFacilities}
/>
```

این الگو را **کامپوننت کنترل‌شده** می‌گویند:

- والد مقدار فعلی را به فرزند می‌دهد؛ مثلاً `priceRange`.
- فرزند هنگام تغییر، callback را صدا می‌زند؛ مثلاً
  `onPriceRangeChange`.
- callback همان setter مربوط به `useState` در والد است.
- React دوباره `HotelsCards` را render می‌کند و `filteredHotels` با مقادیر
  جدید محاسبه می‌شود.

مسیر یک تغییر قیمت به زبان ساده:

```text
کاربر slider را حرکت می‌دهد
→ Filtters مقدار جدید را به onPriceRangeChange می‌دهد
→ setPriceRange در HotelsCards اجرا می‌شود
→ React دوباره HotelsCards را render می‌کند
→ filteredHotels دوباره محاسبه می‌شود
→ کارت‌های منطبق نمایش داده می‌شوند
```

در `Filtters.tsx`، slider مقدار `priceRange` را به‌عنوان `value` دریافت
می‌کند و checkboxها نیز با `checked` از state والد مقدار می‌گیرند. به همین
دلیل مقدار کنترل‌ها و نتیجه‌ی صفحه با هم هماهنگ می‌مانند.

### ۵. چیدمان و نمایش نتیجه

```tsx
<div
  dir="rtl"
  className="mx-auto my-8 grid max-w-7xl grid-cols-1 gap-6 px-4 md:grid-cols-[280px_minmax(0,1fr)]"
>
```

- `dir="rtl"` جهت نوشتار و چیدمان را راست‌به‌چپ می‌کند.
- در صفحه‌ی کوچک، `grid-cols-1` باعث می‌شود فیلتر و نتایج زیر هم باشند.
- از breakpoint `md` به بعد، دو ستون داریم: ستون ۲۸۰ پیکسلی برای فیلتر و
  ستون باقی‌مانده برای نتایج.
- چون جهت صفحه راست‌به‌چپ است و فیلتر در JSX اول آمده، ستون فیلتر در سمت راست
  قرار می‌گیرد.

در بخش اصلی نتایج:

```tsx
<SearchResult />
<h1>هتل‌های موجود ({filteredHotels.length})</h1>
```

عدد عنوان از طول آرایه‌ی فیلترشده می‌آید، پس با تغییر فیلترها به‌روز می‌شود.

برای نمایش کارت‌ها:

```tsx
filteredHotels.map((hotel) => (
  <HotelCard key={hotel.id} hotel={hotel} />
))
```

- `map` برای هر هتل یک `HotelCard` می‌سازد.
- `hotel={hotel}` اطلاعات همان هتل را به کارت می‌دهد.
- `key={hotel.id}` به React کمک می‌کند آیتم‌های فهرست را بین renderها با
  شناسه‌ی پایدار تشخیص دهد.

اگر نتیجه‌ای نمانده باشد، به‌جای کارت‌ها پیام زیر دیده می‌شود:

```tsx
{filteredHotels.length > 0 ? (
  ...
) : (
  <p>هتلی با مشخصات انتخابی شما پیدا نشد.</p>
)}
```

## مثال با داده‌ی فعلی

در `data/hotels.ts` هتل «هتل آسمان» قیمت `1500000`، ظرفیت ۱ و فقط امکان
`wifi` دارد.

- اگر بازه‌ی قیمت شامل `1500000` باشد و فیلتر ظرفیت خالی بماند، این هتل از
  شرط قیمت و ظرفیت عبور می‌کند.
- اگر ظرفیت ۲ انتخاب شود، از فیلتر ظرفیت عبور نمی‌کند.
- اگر فقط وای‌فای انتخاب شود، از فیلتر امکانات عبور می‌کند.
- اگر وای‌فای و پارکینگ با هم انتخاب شوند، عبور نمی‌کند؛ چون پارکینگ ندارد و
  امکانات باید همگی موجود باشند.

## چطور فیلتر جدید اضافه کنیم؟

مثلاً برای فیلتر امتیاز:

1. در `HotelsCards.tsx` state جدیدی مثل `minimumRating` تعریف کنید.
2. شرط `hotel.rating >= minimumRating` را به محاسبه‌ی `filteredHotels`
   اضافه کنید.
3. کنترل امتیاز را در `Filtters.tsx` بسازید.
4. مقدار فعلی و callback تغییر را از `HotelsCards` به `Filtters` بفرستید.
5. نوع props آن را در `FilttersProps` تعریف کنید.

قاعده‌ی مهم این است که **state در والد باقی بماند** و کنترل فرزند فقط مقدار را
نمایش دهد و تغییر را گزارش کند.

## تمرین‌های پیشنهادی

1. شرطی اضافه کنید که امتیاز هتل حداقل ۴ باشد.
2. یک دکمه‌ی «پاک‌کردن فیلترها» بسازید که قیمت را به `[0, 5000000]` و دو
   آرایه‌ی دیگر را به `[]` برگرداند.
3. منطق ترکیب امکانات را از «همه‌ی امکانات انتخابی» به «حداقل یکی» تغییر
   دهید. برای این کار بررسی کنید `every` را با `some` عوض‌کردن چه رفتاری
   ایجاد می‌کند.
4. برای هر تغییر، با یک مثال کوچک از `hotels` بررسی کنید انتظار دارید کدام
   هتل باقی بماند و سپس نتیجه را در صفحه امتحان کنید.

## نکته درباره‌ی نوار بالای نتایج

`SearchResult` در حال حاضر `TopFilter` را نمایش می‌دهد. این نوار در این
پیاده‌سازی هنوز در محاسبه‌ی `filteredHotels` دخالت ندارد؛ بنابراین گزینه‌های
دسته‌بندی یا مرتب‌سازی آن را نباید با فیلترهای قیمت، ظرفیت و امکانات اشتباه
گرفت. برای فعال‌کردن مرتب‌سازی، باید state مرتب‌سازی را هم در والد نگه دارید 
و ترتیب آرایه‌ی `filteredHotels` را بر اساس آن تغییر دهید.
