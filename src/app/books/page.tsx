import { books } from "@/data/books";
import BookCard from "@/components/BookCard";

export const metadata = {
  title: "Our Books | SSB Publications",
  description: "Browse our collection of premium educational books for children.",
};

export default function BooksPage() {
  return (
    <div className="bg-gray-50 min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 tracking-tight">Our Collection</h1>
          <p className="text-xl text-gray-600">
            Explore our carefully crafted books designed to spark curiosity and foster a love for learning in children.
          </p>
        </div>
        
        <div className="flex flex-wrap gap-4 mb-10 justify-center">
          {/* Simple category filters (visual only for MVP) */}
          <button className="px-6 py-2 rounded-full bg-blue-600 text-white font-medium shadow-sm">All Books</button>
          <button className="px-6 py-2 rounded-full bg-white text-gray-600 font-medium border border-gray-200 hover:border-blue-300 hover:text-blue-600 transition-colors">Toddlers (2-4)</button>
          <button className="px-6 py-2 rounded-full bg-white text-gray-600 font-medium border border-gray-200 hover:border-blue-300 hover:text-blue-600 transition-colors">Preschoolers (4-6)</button>
          <button className="px-6 py-2 rounded-full bg-white text-gray-600 font-medium border border-gray-200 hover:border-blue-300 hover:text-blue-600 transition-colors">Early Readers (6-8)</button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {books.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </div>
    </div>
  );
}
