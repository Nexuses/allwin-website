"use client";

import Image from "next/image";
import { FormEvent, useState } from "react";
import { LOGO_URL } from "./Header";
import { socialLinks } from "./socialLinks";

const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "Mortgage Financing", href: "/mortgage-financing" },
  { label: "SME & Corporate", href: "/sme-corporate-lending" },
  { label: "Consumer Finance", href: "/consumer-finance" },
  { label: "Value-Added Services", href: "/value-added-services" },
];

const companyLinks = [
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy-policy" },
];

function NewsletterForm() {
  const [email, setEmail] = useState("");

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const query = email.trim() ? `?email=${encodeURIComponent(email.trim())}` : "";
    window.location.href = `/contact${query}`;
  };

  return (
    <form
      onSubmit={onSubmit}
      className="flex w-full max-w-md flex-col gap-2 sm:flex-row sm:items-center"
    >
      <label className="sr-only" htmlFor="footer-email">
        Email address
      </label>
      <input
        id="footer-email"
        type="email"
        name="email"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="Enter email address"
        className="h-12 w-full flex-1 rounded-2xl border border-white/15 bg-[#132926] px-4 font-inter text-sm text-[#F3EFE3] shadow-[0_8px_24px_rgba(0,0,0,0.2)] placeholder:text-[#F3EFE3]/45 focus:outline-none focus:ring-2 focus:ring-[#55BBB0]/60"
      />
      <button
        type="submit"
        className="inline-flex h-12 shrink-0 items-center justify-center rounded-2xl bg-[#55BBB0] px-5 font-manrope text-sm font-semibold text-[#132926] transition-colors hover:bg-[#7ed0c7]"
      >
        Subscribe
      </button>
    </form>
  );
}

export default function Footer() {
  return (
    <footer className="relative w-full overflow-hidden bg-[#0F2421] pt-10 pb-8 sm:pt-14 sm:pb-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none text-center font-manrope text-[18vw] font-extrabold leading-none tracking-tight text-white/[0.04]"
      >
        AllWin
      </div>

      <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(260px,0.95fr)_minmax(0,1.55fr)] lg:gap-5">
          {/* Brand panel */}
          <div
            className="relative flex min-h-[320px] flex-col justify-between overflow-hidden rounded-[28px] p-7 sm:min-h-[360px] sm:p-8 lg:rounded-[32px]"
            style={{
              background:
                "linear-gradient(165deg, #0F3F3A 0%, #0C665C 38%, #147A4A 72%, #0A3530 100%)",
            }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-white/10 blur-2xl"
            />
            <a href="/" className="relative inline-flex w-fit">
              <Image
                alt="AllWin Finances"
                className="h-14 w-auto object-contain sm:h-16 lg:h-[4.5rem]"
                src={LOGO_URL}
                width={320}
                height={72}
              />
            </a>

            <div className="relative mt-12 sm:mt-14">
              <p className="max-w-[16ch] font-manrope text-2xl font-semibold leading-snug tracking-tight text-white sm:text-[1.65rem]">
                Seamless finance solutions under one roof.
              </p>
              <p className="mt-4 max-w-[28ch] font-inter text-sm leading-relaxed text-white/75 sm:text-[0.95rem] sm:leading-6">
                We work with all of the UAE banks &amp; financial institutions
                to get you the best offers across mortgage, SME, and consumer
                finance.
              </p>

              <div className="mt-8">
                <p className="mb-3 font-manrope text-sm font-semibold uppercase tracking-wide text-white/85">
                  Stay in touch
                </p>
                <div className="flex flex-wrap items-center gap-2.5">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      aria-label={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0F2421]/80 text-white transition-transform hover:-translate-y-0.5 hover:bg-[#0A1A18]"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="h-[18px] w-[18px] fill-current"
                        aria-hidden="true"
                      >
                        <path d={social.path} />
                      </svg>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Links + newsletter panel */}
          <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#1A3531] p-7 sm:p-8 lg:rounded-[32px] lg:p-10">
            <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-8">
              <div>
                <h4 className="mb-4 font-manrope text-base font-bold text-[#F3EFE3]">
                  Navigation
                </h4>
                <ul className="space-y-2.5 font-inter text-sm text-[#F3EFE3]/70">
                  {navigationLinks.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="transition-colors hover:text-[#55BBB0]"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="mb-4 font-manrope text-base font-bold text-[#F3EFE3]">
                  Company
                </h4>
                <ul className="space-y-2.5 font-inter text-sm text-[#F3EFE3]/70">
                  {companyLinks.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="transition-colors hover:text-[#55BBB0]"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-12 flex flex-col gap-8 border-t border-white/10 pt-8 lg:mt-16 lg:flex-row lg:items-end lg:justify-between">
              <p className="order-2 font-inter text-xs text-[#F3EFE3]/45 lg:order-1">
                © 2026 AllWin Finances. All rights reserved.
              </p>

              <div className="order-1 w-full max-w-md lg:order-2">
                <p className="mb-3 font-inter text-sm leading-snug text-[#F3EFE3]/55">
                  Finance moves fast.{" "}
                  <span className="font-manrope font-semibold text-[#F3EFE3]">
                    Stay ahead with AllWin.
                  </span>
                </p>
                <NewsletterForm />
              </div>
            </div>
          </div>
        </div>

        <p className="mt-5 px-1 font-inter text-[11px] leading-relaxed text-[#F3EFE3]/40 sm:text-xs">
          Authorized Financial &amp; Mortgage Advisory across the United Arab
          Emirates · Business Bay, Dubai ·{" "}
          <a href="tel:+971585666955" className="hover:text-[#55BBB0]">
            +971-58-5666955
          </a>{" "}
          ·{" "}
          <a
            href="mailto:contact@allwinfinances.com"
            className="hover:text-[#55BBB0]"
          >
            contact@allwinfinances.com
          </a>
        </p>
      </div>
    </footer>
  );
}
