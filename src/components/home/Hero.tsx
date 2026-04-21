"use client";

import React from "react";
import { Button } from "../ui/button";

const Hero = () => {
  return (
    <section className="relative flex min-h-[85vh] items-center justify-center overflow-hidden bg-zinc-100 dark:bg-zinc-900 pt-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
        <div className="inline-flex items-center rounded-full bg-white px-3 py-1 text-xs font-semibold text-zinc-900 shadow-sm dark:bg-zinc-800 dark:text-zinc-50 mb-6 border border-zinc-200 dark:border-zinc-700 uppercase tracking-tighter">
          ✨ New Spring Collection Available
        </div>
        <h1 className="text-5xl md:text-8xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 mb-8 leading-[1.1]">
          Elegance in <br />
          <span className="text-zinc-400">Every Detail</span>
        </h1>
        <p className="max-w-2xl mx-auto text-lg md:text-xl text-zinc-600 dark:text-zinc-400 mb-12">
          Experience the intersection of timeless design and modern functionality. 
          Curated essentials for the contemporary home.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" className="rounded-full">Shop Collection</Button>
          <Button size="lg" variant="outline" className="rounded-full">View Lookbook</Button>
        </div>
      </div>
      
      {/* Abstract Background Elements */}
      <div className="absolute -bottom-48 -right-48 h-128 w-128 rounded-full bg-indigo-100/40 dark:bg-indigo-900/10 blur-[120px]" />
      <div className="absolute -top-48 -left-48 h-128 w-128 rounded-full bg-zinc-200/50 dark:bg-zinc-800/20 blur-[120px]" />
    </section>
  );
};

export default Hero;
