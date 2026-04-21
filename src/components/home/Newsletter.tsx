"use client";

import React from "react";
import { Button } from "../ui/button";

const Newsletter = () => {
  return (
    <section className="py-24 bg-white dark:bg-black overflow-hidden relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl">
            Join the VEDA Inner Circle
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-zinc-600 dark:text-zinc-400">
            Be the first to hear about new arrivals, exclusive events, and home inspiration. 
            Plus, get 10% off your first order.
          </p>
          <form className="mt-10 mx-auto flex max-w-md gap-x-4">
            <label htmlFor="email-address" className="sr-only">
              Email address
            </label>
            <input
              id="email-address"
              name="email"
              type="email"
              autoComplete="email"
              required
              className="min-w-0 flex-auto rounded-full border border-zinc-200 bg-zinc-50 px-6 py-3 text-zinc-900 shadow-sm transition-all focus:border-black focus:ring-1 focus:ring-black dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-50 dark:focus:border-white dark:focus:ring-white sm:text-sm"
              placeholder="Enter your email"
            />
            <Button type="submit" className="rounded-full px-8">
              Subscribe
            </Button>
          </form>
          <p className="mt-4 text-xs text-zinc-500 dark:text-zinc-400">
            We respect your privacy. Unsubscribe at any time.
          </p>
        </div>
      </div>
      
      {/* Decorative Blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[500px] bg-indigo-50/50 dark:bg-indigo-950/5 blur-3xl -z-0" />
    </section>
  );
};

export default Newsletter;
