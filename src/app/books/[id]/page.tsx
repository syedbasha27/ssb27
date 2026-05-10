import { books } from "@/data/books";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import ZoomableImage from "@/components/ZoomableImage";
import { ShoppingCart, CheckCircle, ArrowLeft } from "lucide-react";

export async function generateStaticParams() {
  return books.map((book) => ({
    id: book.id,
  }));
}

export default async function BookDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const book = books.find((b) => b.id === resolvedParams.id);

  if (!book) {
    notFound();
  }

  return (
    <div className="bg-white min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link href="/books" className="inline-flex items-center gap-2 text-gray-500 hover:text-blue-600 mb-8 transition-colors font-medium">
          <ArrowLeft className="w-4 h-4" /> Back to Books
        </Link>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Image Gallery */}
          <div className="space-y-6">
            <div className="aspect-[4/3] bg-blue-50 rounded-3xl flex items-center justify-center p-4 border border-blue-100 relative overflow-hidden">
              <ZoomableImage
                src={book.coverImage}
                alt={book.title}
                imageClassName="object-contain p-2"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              {book.previewImages.map((img, idx) => (
                <div key={idx} className="aspect-square bg-gray-50 rounded-2xl relative overflow-hidden border border-gray-100 p-2">
                  <ZoomableImage
                    src={img}
                    alt={`Preview ${idx + 1}`}
                    imageClassName="object-contain p-2"
                  />
                </div>
              ))}
            </div>
          </div>
          
          {/* Book Info */}
          <div className="flex flex-col">
            <div className="inline-flex items-center self-start px-4 py-1.5 rounded-full bg-blue-100 text-blue-700 font-bold text-sm mb-6">
              Age: {book.ageGroup}
            </div>
            
            <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight leading-tight">
              {book.title}
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              {book.longDescription}
            </p>
            
            <div className="bg-gray-50 rounded-2xl p-8 mb-10 border border-gray-100">
              <h3 className="font-bold text-xl text-gray-900 mb-6">Educational Benefits</h3>
              <ul className="space-y-4">
                {book.educationalBenefits.map((benefit, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700 font-medium">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="mt-auto">
              <a
                href={book.amazonLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-yellow-400 text-gray-900 px-10 py-5 rounded-full font-bold text-xl hover:bg-yellow-500 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1"
              >
                <ShoppingCart className="w-6 h-6" />
                Buy on Amazon
              </a>
              <p className="text-sm text-gray-500 mt-4 text-center sm:text-left flex items-center gap-2">
                * You will be redirected to Amazon for secure checkout
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
