
import React from 'react';
import { ArrowRight, Star, Heart, ChefHat, Truck, Clock, ShieldCheck } from 'lucide-react';
import Button from '../components/Button';
import { Page, Product, SiteContent } from '../types';

interface HomeProps {
  onNavigate: (page: Page) => void;
  onProductSelect: (id: string) => void;
  products: Product[];
  content: SiteContent | null;
}

const Home: React.FC<HomeProps> = ({ onNavigate, onProductSelect, products, content }) => {
  const bestSellers = products.filter(p => p.tags.includes('bestseller') || p.tags.includes('popular')).slice(0, 3);

  // Fallback if content isn't loaded yet
  if (!content) return null;

  return (
    <div className="overflow-hidden w-full">
      {/* Hero Section */}
      <section className="relative min-h-[auto] md:min-h-[90vh] flex items-center pt-24 pb-16 md:py-0">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-accent/10 hidden lg:block rounded-l-[100px] z-0"></div>
        <div className="absolute top-40 left-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl z-0"></div>
        
        <div className="container mx-auto px-4 md:px-12 relative z-10 h-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center h-full">
            {/* Text Content */}
            <div className="animate-fade-in-up order-2 lg:order-1 text-center lg:text-left flex flex-col justify-center">
              <div className="inline-flex items-center gap-3 px-5 py-2 md:px-6 md:py-3 bg-white border border-primary/20 rounded-full shadow-sm mb-6 md:mb-8 mx-auto lg:mx-0 w-fit">
                <span className="w-2 h-2 md:w-3 md:h-3 bg-success rounded-full animate-pulse"></span>
                <span className="text-xs md:text-sm font-bold uppercase tracking-widest text-primary">Taking Orders for Today</span>
              </div>
              
              <h1 className="font-display text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-bold mb-6 md:mb-8 leading-[1.1] text-textDark tracking-tight whitespace-pre-line">
                {content.hero.title}
              </h1>
              
              <p className="text-base md:text-xl text-mutedText mb-8 md:mb-12 max-w-2xl leading-relaxed mx-auto lg:mx-0 font-medium px-2 md:px-0">
                {content.hero.subtitle}
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center lg:justify-start px-4 md:px-0">
                <Button onClick={() => onNavigate(Page.MENU)} size="lg" className="shadow-xl shadow-primary/30 w-full sm:w-auto py-4 md:py-5 text-base md:text-lg">
                  {content.hero.ctaText} <ArrowRight size={20} className="ml-2 md:ml-3" />
                </Button>
                <Button onClick={() => onNavigate(Page.BUILDER)} variant="secondary" size="lg" className="bg-white hover:bg-stone-50 border border-stone-200 w-full sm:w-auto py-4 md:py-5 text-base md:text-lg">
                  Custom Order
                </Button>
              </div>

              <div className="mt-12 md:mt-16 flex flex-row flex-wrap items-center gap-8 md:gap-12 justify-center lg:justify-start border-t border-stone-100 pt-8 md:pt-10 w-full md:w-fit mx-auto lg:mx-0">
                <div>
                   <h4 className="font-bold text-2xl md:text-4xl text-textDark">500+</h4>
                   <p className="text-xs md:text-sm text-mutedText uppercase tracking-widest font-bold mt-1">Happy Customers</p>
                </div>
                <div className="w-px h-12 md:h-16 bg-stone-200 hidden sm:block"></div>
                <div>
                   <h4 className="font-bold text-2xl md:text-4xl text-textDark">4.9</h4>
                   <div className="flex text-yellow-400 gap-1 mt-1 justify-center lg:justify-start">
                     <Star size={14} fill="currentColor" />
                     <Star size={14} fill="currentColor" />
                     <Star size={14} fill="currentColor" />
                     <Star size={14} fill="currentColor" />
                     <Star size={14} fill="currentColor" />
                   </div>
                   <p className="text-xs md:text-sm text-mutedText uppercase tracking-widest font-bold mt-1">Average Rating</p>
                </div>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative animate-fade-in-up delay-200 order-1 lg:order-2 flex justify-center lg:justify-end items-center py-4 lg:py-0">
              <div className="relative z-10 w-64 md:w-[500px] xl:max-w-[600px] aspect-square rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-floating border-4 md:border-8 border-white bg-white">
                <img 
                  src={content.hero.image} 
                  alt="Delicious Cake" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
                />
              </div>
              {/* Floating Badge 1 */}
              <div className="absolute top-10 -right-2 md:top-20 md:-right-4 lg:right-0 xl:-right-12 z-20 bg-white p-4 md:p-6 rounded-2xl md:rounded-3xl shadow-xl animate-float delay-100 hidden sm:block max-w-[160px] md:max-w-[200px]">
                <div className="flex items-center gap-3 md:gap-4">
                  <div className="w-10 h-10 md:w-14 md:h-14 rounded-full bg-accent/30 flex items-center justify-center text-orange-600">
                    <ChefHat size={20} className="md:w-7 md:h-7" />
                  </div>
                  <div>
                    <p className="text-xs md:text-sm font-bold text-textDark">Master Chef</p>
                    <p className="text-[10px] md:text-xs text-mutedText font-medium mt-0.5">Artisan Baked</p>
                  </div>
                </div>
              </div>
               {/* Floating Badge 2 */}
              <div className="absolute -bottom-4 left-4 md:bottom-10 md:left-0 lg:-left-12 z-20 bg-white p-4 md:p-6 rounded-2xl md:rounded-3xl shadow-xl animate-float delay-500 hidden sm:block">
                 <div className="flex gap-1 mb-1 md:mb-2">
                   {[1,2,3,4,5].map(i => <Star key={i} size={16} className="text-yellow-400 md:w-5 md:h-5" fill="currentColor" />)}
                 </div>
                 <p className="text-xs md:text-sm font-bold text-textDark">"Best cake ever!"</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-white border-y border-stone-100">
        <div className="container mx-auto px-4 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10 lg:gap-16">
            {content.features.map((feature, idx) => (
              <div key={idx} className="group p-6 md:p-10 rounded-[2rem] md:rounded-[2.5rem] bg-stone-50/50 hover:bg-white hover:shadow-card transition-all duration-300 border border-stone-100 flex flex-col items-center text-center md:items-start md:text-left gap-4 md:gap-6">
                <div className="w-16 h-16 md:w-20 md:h-20 flex-shrink-0 rounded-2xl md:rounded-3xl bg-primary/5 text-primary flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-sm border border-primary/10">
                  {idx === 0 ? <ShieldCheck size={32} className="md:w-9 md:h-9" /> : idx === 1 ? <Clock size={32} className="md:w-9 md:h-9" /> : <Truck size={32} className="md:w-9 md:h-9" />}
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl md:text-2xl text-textDark mb-2 md:mb-3">{feature.title}</h3>
                  <p className="text-mutedText text-base md:text-lg leading-relaxed">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-20 md:py-32 bg-cream relative">
        <div className="container mx-auto px-4 md:px-12">
          <div className="text-center mb-12 md:mb-20 animate-fade-in-up">
            <span className="text-primary font-bold tracking-widest text-xs md:text-sm uppercase mb-3 block">{content.bestSellers?.badge || 'Our Favorites'}</span>
            <h2 className="font-display text-3xl md:text-5xl lg:text-6xl font-bold text-textDark mb-6 md:mb-8">{content.bestSellers?.title || 'Sweetest Best Sellers'}</h2>
            <div className="w-24 md:w-32 h-1.5 md:h-2 bg-primary mx-auto rounded-full opacity-20"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10 max-w-7xl mx-auto">
            {bestSellers.map((product, idx) => (
              <div 
                key={product.id} 
                className={`group bg-white rounded-[2rem] md:rounded-[2.5rem] p-4 md:p-6 shadow-sm hover:shadow-floating transition-all duration-500 animate-fade-in-up delay-${(idx+1)*100} border border-stone-100/50`}
                onClick={() => onProductSelect(product.id)}
              >
                <div className="relative aspect-square overflow-hidden rounded-[1.5rem] md:rounded-[2rem] mb-4 md:mb-6 bg-stone-100">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-3 right-3 md:top-4 md:right-4 bg-white/40 backdrop-blur-md p-2 md:p-3 rounded-full text-white hover:bg-white hover:text-red-500 transition-colors cursor-pointer shadow-md">
                    <Heart size={20} className="md:w-6 md:h-6" />
                  </div>
                  {idx === 0 && (
                    <div className="absolute top-3 left-3 md:top-4 md:left-4 bg-accent text-textDark px-3 py-1.5 md:px-4 md:py-2 text-[10px] md:text-xs font-bold rounded-full shadow-md uppercase tracking-wider">
                      #1 Choice
                    </div>
                  )}
                </div>
                <div className="px-2 pb-2">
                  <h3 className="font-display font-bold text-xl md:text-2xl text-textDark mb-2 md:mb-3 group-hover:text-primary transition-colors truncate">{product.name}</h3>
                  <p className="text-mutedText text-sm md:text-base mb-4 md:mb-6 line-clamp-2 min-h-[3em] leading-relaxed">{product.description}</p>
                  <div className="flex items-center justify-between pt-4 border-t border-stone-100">
                    <div className="flex flex-col">
                      <span className="text-[10px] md:text-xs text-mutedText uppercase font-bold tracking-wider mb-1">Starting at</span>
                      <span className="font-bold text-xl md:text-2xl text-primary">₹{product.variants[0].price}</span>
                    </div>
                    <Button size="md" className="rounded-2xl px-6 md:px-8 py-2 md:py-3 text-sm md:text-base" onClick={(e) => {
                      e.stopPropagation();
                      onProductSelect(product.id);
                    }}>
                      View
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12 md:mt-20">
            <Button onClick={() => onNavigate(Page.MENU)} variant="outline" size="lg" className="border-2 px-8 md:px-12 py-3 md:py-4 text-base md:text-lg w-full sm:w-auto">
              View All Cakes
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Strip */}
      <section className="py-20 md:py-32 bg-primary text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-white/5 rounded-full blur-3xl -mr-40 -mt-40 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-black/10 rounded-full blur-3xl -ml-20 -mb-20 pointer-events-none"></div>
        
        <div className="container mx-auto px-4 md:px-12 relative z-10 flex flex-col lg:flex-row items-center justify-center gap-10 md:gap-16 lg:gap-24 text-center lg:text-left">
          <div className="lg:w-1/2 max-w-2xl">
            <h2 className="font-display text-3xl md:text-5xl lg:text-6xl font-bold mb-6 md:mb-8 leading-tight">{content.cta?.title}</h2>
            <p className="text-stone-100 text-lg md:text-xl mb-8 md:mb-10 leading-relaxed opacity-90 font-medium">
              {content.cta?.subtitle}
            </p>
            <Button onClick={() => onNavigate(Page.BUILDER)} variant="secondary" size="lg" className="text-primary hover:bg-white shadow-xl px-8 md:px-10 py-4 md:py-5 text-lg md:text-xl font-bold rounded-full w-full sm:w-auto">
              {content.cta?.buttonText}
            </Button>
          </div>
          <div className="lg:w-auto flex justify-center">
            <div className="relative w-64 h-64 md:w-96 md:h-96 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 shadow-2xl animate-pulse-slow">
              <div className="text-center p-6 md:p-8">
                <ChefHat size={60} className="mx-auto mb-4 md:mb-6 opacity-90 md:w-20 md:h-20" />
                <p className="font-display font-bold text-xl md:text-3xl whitespace-pre-line leading-tight">{content.cta?.badgeText.replace(', ', ',\n')}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container mx-auto px-4 md:px-12 text-center">
          <h2 className="font-display text-3xl md:text-5xl font-bold text-textDark mb-10 md:mb-16">What Our Customers Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 max-w-7xl mx-auto">
            {content.testimonials.map((t, i) => (
              <div key={i} className="bg-cream p-8 md:p-10 rounded-[2rem] md:rounded-[2.5rem] relative border border-stone-50 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                <div className="absolute -top-5 md:-top-6 left-1/2 -translate-x-1/2 w-10 h-10 md:w-14 md:h-14 bg-primary text-white rounded-full flex items-center justify-center font-serif text-xl md:text-3xl font-bold border-4 border-white shadow-md">
                  "
                </div>
                <div className="mt-6 md:mt-8 mb-4 md:mb-6 flex justify-center text-yellow-400 gap-1.5">
                  {[...Array(t.rating)].map((_, r) => <Star key={r} size={16} className="md:w-5 md:h-5" fill="currentColor" />)}
                </div>
                <p className="text-textDark text-base md:text-lg italic mb-6 md:mb-8 leading-relaxed font-medium">"{t.text}"</p>
                <div className="w-12 h-1.5 bg-stone-200 mx-auto mb-4 rounded-full"></div>
                <h4 className="font-bold text-textDark font-display text-lg md:text-xl">{t.name}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
