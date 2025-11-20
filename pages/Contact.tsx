import React from 'react';

export const Contact = () => {
  return (
    <div className="pt-32 pb-24 min-h-screen animate-fade-in">
       <div className="max-w-2xl mx-auto px-6">
          <h1 className="text-4xl font-serif mb-8 text-center">Contact Us</h1>
          <p className="text-center text-stone-500 mb-12">We'd love to hear from you. Send us a note.</p>
          
          <form className="space-y-6">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col space-y-2">
                    <label className="text-xs uppercase tracking-widest text-stone-500">Name</label>
                    <input type="text" className="border-b border-stone-300 py-2 bg-transparent focus:border-[#1A1A1A] outline-none transition-colors" />
                </div>
                <div className="flex flex-col space-y-2">
                    <label className="text-xs uppercase tracking-widest text-stone-500">Email</label>
                    <input type="email" className="border-b border-stone-300 py-2 bg-transparent focus:border-[#1A1A1A] outline-none transition-colors" />
                </div>
             </div>
             <div className="flex flex-col space-y-2 pt-4">
                 <label className="text-xs uppercase tracking-widest text-stone-500">Message</label>
                 <textarea rows={5} className="border-b border-stone-300 py-2 bg-transparent focus:border-[#1A1A1A] outline-none resize-none transition-colors"></textarea>
             </div>
             <div className="pt-8 text-center">
                 <button className="bg-[#1A1A1A] text-white px-12 py-3 uppercase tracking-widest text-xs hover:bg-stone-800 transition-colors">Send Message</button>
             </div>
          </form>

          <div className="mt-24 pt-12 border-t border-stone-200 text-center space-y-2">
              <p className="text-stone-900 font-serif text-lg">Customer Support</p>
              <p className="text-stone-500">support@aether.com</p>
              <p className="text-stone-500">+1 (555) 012-3456</p>
          </div>
       </div>
    </div>
  );
};