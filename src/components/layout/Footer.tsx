'use client';
import React from "react";
import Link from "next/link";
import { FOOTER_DATA } from "@/lib/data";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-black/50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          <div className="space-y-8 xl:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-black dark:bg-white" />
              <span className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                VEDA
              </span>
            </Link>
            <p className="max-w-xs text-sm text-zinc-600 dark:text-zinc-400">
              Modern e-commerce solutions for the conscious collector. Curated
              with care, delivered with love.
            </p>
            <div className="flex space-x-6">
              {FOOTER_DATA.socials.map((item) => (
                <a
                  key={item}
                  href="#"
                  className="text-zinc-400 hover:text-zinc-500 dark:hover:text-zinc-300"
                >
                  <span className="sr-only">{item}</span>
                  <div className="h-5 w-5 rounded-full border border-zinc-300 dark:border-zinc-700" />
                </a>
              ))}
            </div>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-8 xl:col-span-2 xl:mt-0">
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-900 dark:text-zinc-50">
                  Shop
                </h3>
                <ul className="mt-4 space-y-4">
                  {FOOTER_DATA.shop.map(
                    (item) => (
                      <li key={item}>
                        <a
                          href="#"
                          className="text-sm text-zinc-600 hover:text-black dark:text-zinc-400 dark:hover:text-white"
                        >
                          {item}
                        </a>
                      </li>
                    )
                  )}
                </ul>
              </div>
              <div className="mt-12 md:mt-0">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-900 dark:text-zinc-50">
                  Support
                </h3>
                <ul className="mt-4 space-y-4">
                  {FOOTER_DATA.support.map(
                    (item) => (
                      <li key={item}>
                        <a
                          href="#"
                          className="text-sm text-zinc-600 hover:text-black dark:text-zinc-400 dark:hover:text-white"
                        >
                          {item}
                        </a>
                      </li>
                    )
                  )}
                </ul>
              </div>
            </div>
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-900 dark:text-zinc-50">
                  Company
                </h3>
                <ul className="mt-4 space-y-4">
                  {FOOTER_DATA.company.map((item) => (
                    <li key={item}>
                      <a
                        href="#"
                        className="text-sm text-zinc-600 hover:text-black dark:text-zinc-400 dark:hover:text-white"
                      >
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-12 md:mt-0">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-900 dark:text-zinc-50">
                  Newsletter
                </h3>
                <p className="mt-4 text-sm text-zinc-600 dark:text-zinc-400">
                  The latest news, articles, and resources, sent to your inbox.
                </p>
                <form className="mt-4 flex max-w-md gap-x-2">
                  <input
                    type="email"
                    required
                    placeholder="Enter your email"
                    className="w-full min-w-0 flex-auto rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm shadow-sm placeholder:text-zinc-400 focus:border-black focus:outline-none focus:ring-1 focus:ring-black dark:border-zinc-800 dark:bg-black dark:focus:border-white dark:focus:ring-white"
                  />
                  <button className="flex-none rounded-md bg-black px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-zinc-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black dark:bg-white dark:text-black dark:hover:bg-zinc-200">
                    Join
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-zinc-200 pt-8 dark:border-zinc-800">
          <p className="text-center text-xs text-zinc-500 dark:text-zinc-400">
            &copy; {currentYear} VEDA E-commerce. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
