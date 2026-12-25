"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";

const HOTEL_NAME = "آلتورا";
const HOTEL_FULL_NAME = "اقامتگاه گنبدی آلتورا";

const QUICK_LINKS = [
  { label: "اتاق‌ها و سوئیت‌ها", href: "#rooms" },
  { label: "امکانات", href: "#facilities" },
  { label: "رستوران", href: "#dining" },
  { label: "تماس", href: "#contact" },
];

const CONTACT = {
  address: "[نشانی]",
  phone: "[تلفن]",
  email: "stay@example.com",
};

const SOCIALS = [
  { label: "اینستاگرام", href: "#" },
  { label: "تلگرام", href: "#" },
];

const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e0a05a]";

const link = `block py-1 opacity-80 transition-opacity hover:opacity-100 ${focus}`;

const heading = "mb-3 text-[15px] font-semibold text-white";

type Props = {
  onSubscribe?: (email: string) => Promise<void> | void;
};

export default function Footer({ onSubscribe }: Props) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");
  const [year, setYear] = useState("");

  useEffect(() => {
    setYear(
      new Date().toLocaleDateString("fa-IR", {
        year: "numeric",
      }),
    );
  }, []);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setStatus("یک ایمیل معتبر وارد کنید.");
      return;
    }

    try {
      await onSubscribe?.(email.trim());
      setStatus("عضویت شما ثبت شد.");
      setEmail("");
    } catch {
      setStatus("ثبت عضویت انجام نشد. دوباره تلاش کنید.");
    }
  }

  return (
    <footer
      dir="rtl"
      className="bg-[#0e1a14] pb-10 pt-16 text-[15px] text-[#c9d1cb]"
    >
      <div className="mx-auto max-w-[1240px] px-5 md:px-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
          <div>
            <a
              href="#top"
              className={`text-2xl font-light text-white ${focus}`}
            >
              {HOTEL_NAME}
            </a>

            <p className="mt-3 max-w-[30ch]">
              سوئیت‌های گنبدی در دل جنگل. فقط رزرو مستقیم.
            </p>
          </div>

          <nav aria-label="دسترسی سریع">
            <h3 className={heading}>دسترسی سریع</h3>

            {QUICK_LINKS.map((l) => (
              <a key={l.href} href={l.href} className={link}>
                {l.label}
              </a>
            ))}
          </nav>

          <div>
            <h3 className={heading}>تماس</h3>

            <a href="#contact" className={link}>
              {CONTACT.address}
            </a>

            <a
              href={`mailto:${CONTACT.email}`}
              dir="ltr"
              className={`${link} text-right`}
            >
              {CONTACT.email}
            </a>

            <a href="#contact" className={link}>
              {CONTACT.phone}
            </a>

            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className={link}
              >
                {s.label}
              </a>
            ))}
          </div>

          <div>
            <h3 className={heading}>خبرنامه</h3>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="mt-2 flex gap-2"
            >
              <input
                type="email"
                dir="ltr"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ایمیل شما"
                aria-label="نشانی ایمیل"
                className={`w-full rounded-sm border border-[#2c3d33] bg-[#15251c] px-3 py-3 text-white placeholder:text-[#9aa89e] ${focus}`}
              />

              <button
                type="submit"
                className={`shrink-0 rounded-sm bg-[#e0a05a] px-5 py-3 font-semibold text-[#1a1209] hover:brightness-110 ${focus}`}
              >
                عضویت
              </button>
            </form>

            <p role="status" className="mt-2 min-h-6">
              {status}
            </p>
          </div>
        </div>

        <p className="mt-12 border-t border-[#2c3d33] pt-5 text-[13px] opacity-80">
          © {year} {HOTEL_FULL_NAME}. تمامی حقوق محفوظ است.
        </p>
      </div>
    </footer>
  );
}
