"use client";

import React from "react";
import Image from "next/image";
import Button from "../ui/Button";

interface ProductCardProps {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  isNew?: boolean;
  onAddToCart?: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({
  name,
  category,
  price,
  image,
  isNew = false,
  onAddToCart,
}) => {
  return (
    <div className="group relative flex flex-col items-start overflow-hidden rounded-xl bg-white transition-all hover:shadow-xl dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800">
      {/* Image Container */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-zinc-100 dark:bg-zinc-800">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        
        {/* Badge */}
        {isNew && (
          <div className="absolute left-3 top-3 rounded-full bg-black px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white dark:bg-white dark:text-black shadow-lg">
            New Arrival
          </div>
        )}

        {/* Quick Add Overlay */}
        <div className="absolute inset-x-0 bottom-0 translate-y-full p-4 transition-transform duration-300 group-hover:translate-y-0">
          <Button
            onClick={onAddToCart}
            className="w-full shadow-2xl"
            size="sm"
          >
            Add to Cart
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="flex w-full flex-col p-4">
        <p className="text-xs font-medium text-zinc-500 uppercase tracking-widest">
          {category}
        </p>
        <h3 className="mt-1 text-base font-semibold text-zinc-900 dark:text-zinc-50 truncate w-full">
          {name}
        </h3>
        <div className="mt-2 flex items-center justify-between">
          <p className="text-lg font-bold text-black dark:text-white">
            ${price.toFixed(2)}
          </p>
          <button className="rounded-full border border-zinc-200 p-1.5 text-zinc-600 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-400 dark:hover:bg-zinc-800 md:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14m-7-7v14" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
