"use client";

import Image from "next/image";
import Link from "next/link";
import ZoomableImage from "./ZoomableImage";
import { Book } from "@/data/books";
import { ShoppingCart, Eye } from "lucide-react";


export default function BookCard({ book }: { book: Book }) {
  return (
    <div
      className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden border border-gray-100 flex flex-col h-full"
    >
      <div className="relative h-64 w-full bg-blue-50">
        <ZoomableImage
          src={book.coverImage}
          alt={book.title}
          imageClassName="object-contain p-2"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold text-blue-700 shadow-sm z-10">
          {book.ageGroup}
        </div>
      </div>
      
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-gray-900 mb-2">{book.title}</h3>
        <p className="text-gray-600 mb-6 flex-grow">{book.shortDescription}</p>
        
        <div className="flex items-center gap-3 mt-auto">
          <Link
            href={`/books/${book.id}`}
            className="flex-1 flex items-center justify-center gap-2 bg-blue-50 text-blue-700 py-2.5 rounded-xl font-semibold hover:bg-blue-100 transition-colors"
          >
            <Eye className="w-4 h-4" />
            Details
          </Link>
          <a
            href={book.amazonLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 bg-yellow-400 text-gray-900 py-2.5 rounded-xl font-bold hover:bg-yellow-500 transition-colors shadow-sm"
          >
            <ShoppingCart className="w-4 h-4" />
            Order
          </a>
        </div>
      </div>
    </div>
  );
}
