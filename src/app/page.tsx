"use client";

import Link from "next/link";
import Image from "next/image";
import { books } from "@/data/books";
import { reviews } from "@/data/reviews";
import BookCard from "@/components/BookCard";
import TestimonialCard from "@/components/TestimonialCard";
import { ArrowRight, CheckCircle2, BookOpen, Star, ShieldCheck } from "lucide-react";


export default function Home() {
  const featuredBooks = books.slice(0, 3);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-blue-50 to-white overflow-hidden py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div 
              className="text-center lg:text-left animate-in slide-in-from-bottom-5 fade-in duration-500"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-blue-800 font-semibold text-sm mb-6">
                <Star className="w-4 h-4 fill-current" /> Trusted by 10,000+ Parents
              </div>
              <h1 className="text-5xl lg:text-6xl font-extrabold text-gray-900 tracking-tight mb-6 leading-tight">
                Spark Joy in <br className="hidden lg:block" />
                <span className="text-blue-600">Every Page</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto lg:mx-0">
                Premium educational books designed to make learning fun, engaging, and memorable for children of all ages.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link
                  href="/books"
                  className="bg-blue-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center justify-center gap-2"
                >
                  Explore Books <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  href="/contact"
                  className="bg-white text-blue-600 border-2 border-blue-100 px-8 py-4 rounded-full font-bold text-lg hover:border-blue-200 hover:bg-blue-50 transition-all flex items-center justify-center"
                >
                  School Bulk Orders
                </Link>
              </div>
            </div>
            
            <div 
              className="relative hidden lg:block animate-in zoom-in-95 fade-in duration-500 delay-200 fill-mode-both"
            >
              <div className="relative w-full aspect-square max-w-lg mx-auto">
                <div className="absolute inset-0 bg-blue-200 rounded-full opacity-20 animate-pulse"></div>
                <div className="absolute inset-10 bg-gradient-to-tr from-blue-100 to-purple-100 rounded-[2rem] rotate-3 shadow-xl"></div>
                <div className="absolute inset-10 flex items-center justify-center space-x-4">
                   <div className="relative w-48 h-64 shadow-2xl -rotate-6 transform hover:rotate-0 transition-transform duration-300 rounded-xl overflow-hidden bg-white">
                     <Image src="/books/1.png" alt="Detective Mind" fill className="object-contain p-2" />
                   </div>
                   <div className="relative w-48 h-64 shadow-2xl rotate-6 transform hover:rotate-0 transition-transform duration-300 rounded-xl overflow-hidden bg-white mt-12">
                     <Image src="/books/11.png" alt="My Smart World" fill className="object-contain p-2" />
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Factors */}
      <section className="py-12 border-y border-gray-100 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: ShieldCheck, title: "Child Safe", desc: "Premium Quality" },
              { icon: BookOpen, title: "Educator Approved", desc: "Curriculum Aligned" },
              { icon: Star, title: "Top Rated", desc: "4.9/5 Average" },
              { icon: CheckCircle2, title: "Age Appropriate", desc: "Tailored Content" }
            ].map((feature, idx) => (
              <div key={idx} className="text-center">
                <feature.icon className="w-10 h-10 mx-auto text-blue-500 mb-3" />
                <h4 className="font-bold text-gray-900">{feature.title}</h4>
                <p className="text-sm text-gray-500">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Books */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Bestsellers</h2>
            <p className="text-lg text-gray-600">Discover our most loved books that parents and children can't put down.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredBooks.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link
              href="/books"
              className="inline-flex items-center gap-2 text-blue-600 font-bold text-lg hover:text-blue-700 transition-colors"
            >
              View All Books <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Loved by Families & Schools</h2>
            <p className="text-lg text-gray-600">Don't just take our word for it. Here's what our community has to say.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reviews.slice(0, 3).map((review) => (
              <TestimonialCard key={review.id} review={review} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Looking for Books for Your School?</h2>
          <p className="text-xl text-blue-100 mb-10">
            We offer special pricing for bulk orders. Get in touch with us today to discuss your requirements.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-blue-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1"
          >
            Inquire Now
          </Link>
        </div>
      </section>
    </div>
  );
}
