
import { useCallback, useEffect, useRef } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const carouselImages = [
  {
    id: 1,
    image: "/Astrology Love Back Services Banner.png",
    title: "Image One",
  },
  {
    id: 2,
    image: "/Astrology Love Solutions Poster.png",
    title: "Image Two",
  },
  {
    id: 3,
    image: "/Black Magic Removal Specialist Banner.png",
    title: "Image Three",
  },
  {
    id: 4,
    image: "/Cosmic Numerology and Astrology Banner.png",
    title: "Image Four",
  },
  {
    id: 5,
    image: "/Mystical Palmistry & Astrology Poster.png",
    title: "Image Five",
  }
];

const ImageCarousel = () => {
  const autoplay = useRef(
    Autoplay({
      delay: 3000,
      stopOnInteraction: false,
      stopOnMouseEnter: true,
    })
  );

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: "start",
      duration: 30,
    },
    [autoplay.current]
  );

  // Start autoplay
  useEffect(() => {
    if (!emblaApi) return;

    autoplay.current.play();

    return () => {
      autoplay.current.stop();
    };
  }, [emblaApi]);

  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext();
  }, [emblaApi]);

  return (
    <section className="w-full relative group ">

      {/* Carousel */}
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">

          {carouselImages.map((item) => (
            <div
              key={item.id}
              className="flex-[0_0_100%] min-w-0"
            >
              <div className="w-full  md:h-[600px] overflow-hidden bg-slate-200">

                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                  loading={item.id === 1 ? "eager" : "lazy"}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />

              </div>
            </div>
          ))}

        </div>
      </div>

      {/* Previous Button */}
      <button
        onClick={scrollPrev}
        aria-label="Previous slide"
        className="absolute left-5 top-1/2 -translate-y-1/2
        w-11 h-11 rounded-full bg-white/90 shadow-lg
        flex items-center justify-center z-10
        hover:scale-110 transition-all"
      >
        <ChevronLeft size={24} />
      </button>

      {/* Next Button */}
      <button
        onClick={scrollNext}
        aria-label="Next slide"
        className="absolute right-5 top-1/2 -translate-y-1/2
        w-11 h-11 rounded-full bg-white/90 shadow-lg
        flex items-center justify-center z-10
        hover:scale-110 transition-all"
      >
        <ChevronRight size={24} />
      </button>

    </section>
  );
};

export default ImageCarousel;
