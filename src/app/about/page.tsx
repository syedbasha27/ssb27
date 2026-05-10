import { BookOpen, Heart, Users, Lightbulb } from "lucide-react";
import Image from "next/image";

export const metadata = {
  title: "About Us | SSB Publications",
  description: "Learn about our mission to provide high-quality educational books for children.",
};

export default function AboutPage() {
  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <section className="bg-blue-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 tracking-tight">Our Story</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We believe that every child deserves access to books that inspire, educate, and spark a lifelong love for learning.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Empowering the Next Generation</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                At SSB Publications, we are passionate about creating educational resources that are not only informative but also highly engaging. We understand that early childhood is a critical time for cognitive development, and our books are designed to support this growth.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Our team of experienced educators, writers, and illustrators work collaboratively to ensure that each book meets the highest standards of educational quality while remaining fun and accessible for young readers.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-blue-50 p-8 rounded-3xl text-center">
                <BookOpen className="w-12 h-12 text-blue-500 mx-auto mb-4" />
                <h3 className="font-bold text-xl text-gray-900 mb-2">Quality Books</h3>
                <p className="text-gray-600 text-sm">Crafted with care and precision</p>
              </div>
              <div className="bg-purple-50 p-8 rounded-3xl text-center mt-8">
                <Heart className="w-12 h-12 text-purple-500 mx-auto mb-4" />
                <h3 className="font-bold text-xl text-gray-900 mb-2">Made with Love</h3>
                <p className="text-gray-600 text-sm">For children's development</p>
              </div>
              <div className="bg-yellow-50 p-8 rounded-3xl text-center -mt-8">
                <Lightbulb className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
                <h3 className="font-bold text-xl text-gray-900 mb-2">Inspiring Minds</h3>
                <p className="text-gray-600 text-sm">Sparking curiosity daily</p>
              </div>
              <div className="bg-green-50 p-8 rounded-3xl text-center">
                <Users className="w-12 h-12 text-green-500 mx-auto mb-4" />
                <h3 className="font-bold text-xl text-gray-900 mb-2">For Families</h3>
                <p className="text-gray-600 text-sm">Building stronger bonds</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
