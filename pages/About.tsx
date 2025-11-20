import React from 'react';

export const About = () => {
  return (
    <div className="pt-32 pb-24 min-h-screen animate-fade-in">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <h1 className="text-5xl md:text-6xl font-serif mb-12 text-center">Our Story</h1>
        
        <div className="aspect-[16/9] w-full bg-stone-200 mb-16 overflow-hidden">
             <img src="https://picsum.photos/seed/about_main/1200/800" alt="Studio" className="w-full h-full object-cover" />
        </div>

        <div className="prose prose-stone prose-lg mx-auto font-light">
          <p className="mb-6 leading-relaxed text-stone-800">
            AETHER was founded on the principle that the objects we surround ourselves with shape our daily rituals. 
            In a world of noise, we seek silence. In a world of excess, we seek essence.
          </p>
          <p className="mb-6 leading-relaxed text-stone-800">
            Our collection is curated from artisans around the globe who share our dedication to natural materials, 
            ethical production, and timeless design. We believe that a well-made object should last a lifetime, 
            aging beautifully alongside its owner.
          </p>
          <blockquote className="text-2xl font-serif italic my-12 pl-6 border-l-2 border-[#1A1A1A] text-stone-600">
            "Simplicity is the ultimate sophistication."
          </blockquote>
          <p className="mb-6 leading-relaxed text-stone-800">
            From the clay of our ceramics to the fibers of our linens, every texture is chosen to ground you in the present moment.
            Welcome to a slower way of living.
          </p>
        </div>

        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
           <div>
             <h3 className="font-serif text-xl mb-4">Ethical Sourcing</h3>
             <p className="text-sm text-stone-500">We partner directly with makers to ensure fair wages and safe working conditions.</p>
           </div>
           <div>
             <h3 className="font-serif text-xl mb-4">Natural Materials</h3>
             <p className="text-sm text-stone-500">Organic cotton, solid wood, and pure stoneware. No synthetics where nature suffices.</p>
           </div>
           <div>
             <h3 className="font-serif text-xl mb-4">Carbon Neutral</h3>
             <p className="text-sm text-stone-500">We offset 100% of our shipping emissions through reforestation projects.</p>
           </div>
        </div>
      </div>
    </div>
  );
};