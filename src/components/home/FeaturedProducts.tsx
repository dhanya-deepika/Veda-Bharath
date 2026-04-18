"use client";

import React from "react";
import ProductCard from "../product/ProductCard";
import Button from "../ui/Button";

import { PRODUCTS } from "@/lib/data";

const FeaturedProducts = () => {
  return (
    <section className="py-24 sm:py-32 bg-white dark:bg-black">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
          <div className="text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
              Featured Arrivals
            </h2>
            <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400 max-w-xl">
              Our latest collection of premium home essentials, curated for style and quality.
            </p>
          </div>
          <Button variant="outline" className="rounded-full gap-2">
            Explore All 
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCTS.map((product) => (
            <ProductCard
              key={product.id}
              {...product}
              onAddToCart={() => console.log(`Added ${product.name} to cart`)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
