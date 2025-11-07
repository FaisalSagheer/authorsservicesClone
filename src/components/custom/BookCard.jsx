"use client";

import { Card, CardContent } from "@/components/ui/card";

export default function BookCard({ book }) {
  return (
    <div className="flex flex-col w-full">
      {/* Card with Image */}
      <Card className="p-4 shadow-lg hover:shadow-xl transition rounded-2xl overflow-hidden">
        <CardContent className="p-0">
          <img
            src={book.image}
            alt={book.name}
            className="w-full h-64 object-cover rounded-xl"
          />
        </CardContent>
      </Card>

      {/* Bottom Info (outside the card) */}
      <div className="flex justify-between items-start mt-3">
        {/* Left side */}
        <div>
          <h3 className="text-lg font-semibold text-gray-800">{book.name}</h3>
          <p className="text-gray-500 text-sm">{book.genre}</p>
        </div>

        {/* Right side */}
        <p className="text-gray-800 font-semibold">{book.price}</p>
      </div>
    </div>
  );
}
