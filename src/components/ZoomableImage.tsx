"use client";

import { useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";

export default function ZoomableImage({ src, alt, imageClassName }: { src: string, alt: string, imageClassName?: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Image 
        src={src} 
        alt={alt} 
        fill 
        className={`cursor-pointer transition-transform hover:scale-105 ${imageClassName || ""}`} 
        onClick={(e) => { e.preventDefault(); setIsOpen(true); }} 
      />

      {isOpen && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 sm:p-8 backdrop-blur-sm cursor-zoom-out" 
          onClick={(e) => { e.preventDefault(); e.stopPropagation(); setIsOpen(false); }}
        >
          <button className="absolute top-6 right-6 text-white hover:text-gray-300 z-[101] bg-black/50 rounded-full p-2 transition-colors">
            <X className="w-8 h-8" />
          </button>
          <div className="relative w-full h-full max-w-6xl max-h-[90vh]">
            <Image src={src} alt={alt} fill className="object-contain" priority />
          </div>
        </div>
      )}
    </>
  );
}
