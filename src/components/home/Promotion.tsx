"use client";

import React from "react";
import Image from "next/image";
import { Button } from "../ui/button";

const Promotion = () => {
  return (
    <section className="py-24 sm:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-zinc-900 px-8 py-20 shadow-2xl sm:px-20 sm:py-32">
          <Image
            src="https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&q=80&w=1600"
            alt="Promotion Background"
            fill
            className="absolute inset-0 object-cover opacity-50 transition-transform duration-1000 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-zinc-900 via-zinc-900/40 to-transparent" />
          
          <div className="relative z-10 max-w-2xl">
            <span className="text-sm font-bold uppercase tracking-[0.3em] text-indigo-400">
              Limited Edition
            </span>
            <h2 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-6xl">
              The Artisan <br />
              Collection 2024
            </h2>
            <p className="mt-6 text-lg text-zinc-300">
              Discover unique, hand-crafted pieces from independent artisans around the globe. 
              Each item tells a story of tradition and craftsmanship.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button size="lg" className="rounded-full bg-white text-zinc-900 hover:bg-zinc-200 border-none">
                Shop Early Access
              </Button>
              <Button size="lg" variant="ghost" className="rounded-full text-white hover:bg-white/10">
                Explore The Story
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Promotion;
