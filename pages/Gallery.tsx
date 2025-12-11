
import React from 'react';
import { Instagram } from 'lucide-react';
import Button from '../components/Button';

interface GalleryProps {
  images: string[];
}

const Gallery: React.FC<GalleryProps> = ({ images }) => {
  return (
    <div className="bg-stone-50 min-h-screen py-10 md:py-16">
      <div className="container mx-auto px-4 md:px-12 max-w-7xl">
        <div className="text-center mb-10 md:mb-16 animate-fade-in-up">
          <h1 className="font-display text-3xl md:text-5xl font-bold mb-3 md:mb-4 text-textDark">Our Gallery</h1>
          <p className="text-mutedText text-base md:text-lg max-w-2xl mx-auto mb-6 md:mb-8">
            A visual feast of our recent creations. Follow us on Instagram for daily updates.
          </p>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
             <Button variant="outline" size="md" className="gap-2">
               <Instagram size={20} className="mr-2" /> Follow @HomeBaking
             </Button>
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6">
          {images.map((imgUrl, idx) => (
            <div 
              key={idx} 
              className="group relative aspect-square overflow-hidden bg-stone-200 cursor-pointer rounded-xl md:rounded-2xl animate-fade-in-up"
              style={{ animationDelay: `${idx * 50}ms` }}
            >
              <img 
                src={imgUrl} 
                alt="Cake Gallery" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center text-white backdrop-blur-[2px]">
                <div className="flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                   <Instagram size={20} className="md:w-6 md:h-6" />
                   <span className="font-bold text-base md:text-xl">Like</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Gallery;
