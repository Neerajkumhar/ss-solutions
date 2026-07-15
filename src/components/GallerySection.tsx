import { useEffect, useRef } from "react";

const baseItems = [
  {
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=600&h=800&q=80",
    title: "Electrical Maintenance",
  },
  {
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=600&h=800&q=80",
    title: "IT Infrastructure",
  },
  {
    image: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=600&h=800&q=80",
    title: "Security & Safety",
  },
  {
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=600&h=800&q=80",
    title: "Housekeeping Services",
  },
  {
    image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=600&h=800&q=80",
    title: "Carpentry Works",
  },
  {
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&h=800&q=80",
    title: "Plumbing Solutions",
  },
  {
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&h=800&q=80",
    title: "Facility Management",
  },
];

// Triplicate the items so the carousel scrolls seamlessly and infinitely
const galleryItems = [...baseItems, ...baseItems, ...baseItems];

export const GallerySection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollPositionRef = useRef(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let animationId: number;
    const speed = 0.8; // Speed of the running marquee (pixels per frame)

    const updateCarousel = () => {
      const totalWidth = container.scrollWidth;
      const singleSetWidth = totalWidth / 3;

      // Animate scroll position continuously
      scrollPositionRef.current += speed;
      
      // Loop back to start once we scroll past the first set
      if (scrollPositionRef.current >= singleSetWidth) {
        scrollPositionRef.current = 0;
      }

      // Translate the container horizontally
      container.style.transform = `translate3d(${-scrollPositionRef.current}px, 0, 0)`;

      // Calculate and apply 3D transform relative to screen center
      const cards = container.children;
      const viewportCenterX = window.innerWidth / 2;

      // Scale factor for 3D coordinates based on screen width (normalized to 1200px desktop)
      const scale3D = Math.max(0.4, Math.min(1.2, window.innerWidth / 1200));

      for (let i = 0; i < cards.length; i++) {
        const card = cards[i] as HTMLDivElement;
        const rect = card.getBoundingClientRect();
        const cardCenterX = rect.left + rect.width / 2;

        const distance = cardCenterX - viewportCenterX;
        
        // Much wider distance threshold (65% of viewport) to create a smooth, gradual perspective shift across the screen
        const maxDistance = window.innerWidth * 0.65; 
        const ratio = Math.max(-1, Math.min(1, distance / maxDistance));

        // Concave Inner Roller shape calculations
        const rotateY = ratio * 38; // Inward facing tilt (facing the center line)
        const translateX = ratio * -110 * scale3D; // Pull side cards inwards responsively to preserve uniform gaps
        const translateZ = ((1 - Math.abs(ratio)) * -220 + Math.abs(ratio) * 110) * scale3D; // Scaled concave depth curve
        const translateY = Math.abs(ratio) * 45 * scale3D;  // Beautiful dipping bottom arch
        const scale = 0.8 + Math.abs(ratio) * 0.35; // Size scaling (0.8x in center, 1.15x at sides)

        // Apply dynamic scale and opacity consistently (no hover dimming)
        card.style.opacity = "1";
        card.style.zIndex = "20";

        // Combine animations into hardware-accelerated matrix transforms
        card.style.transform = `translate3d(${translateX}px, ${translateY}px, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`;
      }

      animationId = requestAnimationFrame(updateCarousel);
    };

    animationId = requestAnimationFrame(updateCarousel);

    return () => {
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <section className="pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden bg-white border-t border-slate-100 relative z-20">
      <div className="container mx-auto px-4 max-w-7xl">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 pt-4">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-slate-900 leading-tight">
            Everything you need, <br className="hidden sm:inline" /> in one place
          </h2>
          <p className="text-slate-500 text-sm md:text-base max-w-2xl mx-auto">
            A premium suite of tools and services to take back control of your facility's operations and maintenance.
          </p>
        </div>

        {/* Outer Wrapper: Sets global 3D perspective context with wider viewport camera */}
        <div 
          className="relative w-full overflow-hidden py-10"
          style={{
            perspective: "1600px", // Increased perspective depth to reduce edge foreshortening and thin stretching
            perspectiveOrigin: "50% 50%",
          }}
        >
          <div 
            ref={containerRef}
            className="flex gap-4 md:gap-5 py-10 w-full select-none"
            style={{
              transformStyle: "preserve-3d",
              overflow: "visible", // Prevent browser flattening of 3D context
            }}
          >
            {galleryItems.map((item, index) => (
              <div
                key={index}
                className="w-[180px] md:w-[210px] aspect-[3/4] flex-shrink-0 cursor-pointer"
                style={{
                  transformStyle: "preserve-3d",
                  willChange: "transform",
                }}
              >
                {/* Static card content that inherits the shared 3D perspective space */}
                <div className="w-full h-full rounded-2xl overflow-hidden border border-slate-100/80 shadow-[0_12px_24px_rgba(0,0,0,0.03)] bg-white relative transition-shadow duration-300 hover:shadow-[0_20px_35px_rgba(0,0,0,0.08)]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover pointer-events-none"
                  />
                  {/* Title overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent flex items-end p-4">
                    <span className="text-white text-xs md:text-sm font-semibold tracking-wide">
                      {item.title}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
