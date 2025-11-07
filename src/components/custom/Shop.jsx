"use client";

import { Card, CardContent } from "@/components/ui/card";
import { ShoppingCart } from "lucide-react";

export default function Shop() {
  const description = [
    "Discover our latest fashion collection designed for all styles.",
    "Each piece is crafted with quality, comfort, and elegance in mind.",
    "Upgrade your wardrobe with timeless essentials and modern trends.",
  ];

  const products = [
    {
      name: "Classic Denim Jacket",
      price: "$89.99",
      image: "/shirt.jpg",
    },
    {
      name: "Summer Linen Shirt",
      price: "$59.99",
      image: "/shirt.jpg",
    },
    {
      name: "Urban Sneakers",
      price: "$99.99",
      image: "/shirt.jpg",
    },
  ];

  return (
    <section className="w-full py-20 bg-gray-50 flex flex-col items-center px-6">
      {/* Heading */}
      <h2 className="text-4xl font-bold text-gray-800 mb-6 text-center">
        Shop
      </h2>

      {/* Description (three lines) */}
      <div className="space-y-0.5 mb-12 text-center max-w-2xl">
        {description.map((line, index) => (
          <p key={index} className="text-gray-600 text-lg">
            {line}
          </p>
        ))}
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl">
        {products.map((product, index) => (
          <Card
            key={index}
            className="relative group overflow-hidden rounded-2xl shadow-lg border border-gray-200 hover:shadow-2xl transition"
          >
            <CardContent className="p-0">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover transform group-hover:scale-105 transition duration-500"
              />

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition duration-500"></div>

              {/* Shopping Cart Icon */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-500">
                <div className="bg-white/80 p-3 rounded-full shadow-md">
                  <ShoppingCart className="w-6 h-6 text-gray-800" />
                </div>
              </div>

              {/* Name and Price */}
              <div className="absolute bottom-4 left-4 text-white opacity-0 group-hover:opacity-100 transition duration-500">
                <h3 className="text-lg font-semibold">{product.name}</h3>
                <p className="text-sm">{product.price}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
