 "use client";

import BookCard from "./BookCard";

 

export default function Books () {
  const books = [
    {
      name: "The Silent Patient",
      genre: "Psychological Fiction",
      price: "$14.99",
      image: "/book.jpg",
    },
    {
      name: "Atomic Habits",
      genre: "Self-Improvement",
      price: "$19.99",
      image: "/book.jpg",
    },
    {
      name: "Where the Crawdads Sing",
      genre: "Literary Fiction",
      price: "$17.99",
      image: "/book.jpg",
    },
    {
      name: "The Midnight Library",
      genre: "Fantasy Fiction",
      price: "$15.99",
      image: "/book.jpg",
    },
  ];

  return (
    <section className="w-full py-32 px-6 bg-gray-50 flex flex-col items-center">
      {/* Heading */}
      <h2 className="text-4xl font-bold text-gray-800 mb-12 text-center">
        Books
      </h2>

      {/* Grid of Book Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl w-full">
        {books.map((book, index) => (
          <BookCard key={index} book={book} />
        ))}
      </div>
    </section>
  );
}
