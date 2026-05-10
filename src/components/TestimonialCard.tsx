"use client";

import { Review } from "@/data/reviews";
import { Star, Quote } from "lucide-react";

export default function TestimonialCard({ review }: { review: Review }) {
  return (
    <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 relative mt-8">
      <div className="absolute -top-6 left-8 bg-blue-100 p-3 rounded-full text-blue-600">
        <Quote className="w-6 h-6 fill-current" />
      </div>
      
      <div className="flex mb-4 mt-2">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-5 h-5 ${
              i < review.rating ? "text-yellow-400 fill-yellow-400" : "text-gray-200"
            }`}
          />
        ))}
      </div>
      
      <p className="text-gray-700 italic mb-6 leading-relaxed">"{review.content}"</p>
      
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white font-bold">
          {review.name.charAt(0)}
        </div>
        <div>
          <h4 className="font-bold text-gray-900">{review.name}</h4>
          <span className="text-sm text-blue-600 font-medium">{review.role}</span>
        </div>
      </div>
    </div>
  );
}
