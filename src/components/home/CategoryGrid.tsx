"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

import { CATEGORIES } from "@/lib/data";

const CategoryGrid = () => {
  return (
    <section className="py-24 bg-zinc-50 dark:bg-zinc-950">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center md:text-left">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            Shop by Category
          </h2>
          <p className="mt-2 text-zinc-600 dark:text-zinc-400">
            Fine pieces for every corner of your home.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 grid-rows-2 gap-4 h-[600px]">
          {CATEGORIES.map((category) => (
            <Link
              key={category.name}
              href={category.href}
              className={`group relative overflow-hidden rounded-2xl bg-zinc-200 dark:bg-zinc-800 ${category.span}`}
            >
              <Image
                src={category.image}
                alt={category.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent transition-opacity duration-300 group-hover:opacity-80" />
              <div className="absolute bottom-6 left-6">
                <h3 className="text-xl font-bold text-white uppercase tracking-wider">
                  {category.name}
                </h3>
                <p className="text-sm text-zinc-300 transform translate-y-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  Shop Now →
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryGrid;
