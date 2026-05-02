"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

type Testimonial = {
  id: number;
  name: string;
  image: string;
  review: string;
};

const data: Testimonial[] = [
  {
    id: 1,
    name: "Urvija Srivastava",
    image: "/Urvija.jpg",
    review:
      "SSODL's Online MBA: Learning on My Time, with Stellar Resources. Best part is flexibility.",
  },
  
  
  {
    id: 3,
    name: "Navjot Kaur",
    image: "/Navjot-Kaur.jpg",
    review:
      "MBA programme enhanced my employability skills as a software engineer.",
  },
 
  {
    id: 5,
    name: "Shailendra Kumar",
    image: "/Shailendra Kumar.jpg",
    review:
      "Loved the flexibility and support. Perfect for working professionals.",
  },
  {
    id: 6,
    name: "Rahul Sharma",
    image: "/Dev.jpg",
    review:
      "Course content is very practical and career-focused.",
  },
];

export default function TestimonialsSection() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === "left" ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
    }
  };

  return (
    <section className="bg-gradient-to-r from-red-700 to-red-900 py-32 relative group">
      <h2 className="text-white text-4xl font-bold text-center mb-12">
        Testimonials
      </h2>

      <div className="max-w-6xl mx-auto relative px-12">
        {/* Navigation Buttons */}
        <button 
          onClick={() => scroll("left")}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 p-2 bg-white/10 hover:bg-white/20 rounded-full text-white transition-all backdrop-blur-sm hidden md:block"
        >
          <ChevronLeft className="w-8 h-8" />
        </button>
        
        <button 
          onClick={() => scroll("right")}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 p-2 bg-white/10 hover:bg-white/20 rounded-full text-white transition-all backdrop-blur-sm hidden md:block"
        >
          <ChevronRight className="w-8 h-8" />
        </button>

        <div 
          ref={scrollRef}
          className="flex gap-6 lg:gap-8 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-4"
        >
          {data.map((item) => (
            <div
              key={item.id}
              className="min-w-full md:min-w-[calc(33.333%-1.33rem)] lg:min-w-[calc(33.333%-1.5rem)] bg-white rounded-2xl p-6 shadow-md snap-center md:snap-start flex flex-col"
            >
              <div className="flex items-center gap-3 mb-3">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h3 className="font-semibold">{item.name}</h3>
                  <div className="text-yellow-400 text-sm">
                    ★★★★★
                  </div>
                </div>
              </div>

              <p className="text-black text-sm">
                {item.review}
              </p>
            </div>
          ))}
        </div>

      
      </div>
    </section>
  );
}