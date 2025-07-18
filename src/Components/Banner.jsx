import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import banner4 from "../assets/banner4.jpg"
import banner2 from "../assets/banner2.jpg"
import banner3 from "../assets/banner3.jpg"

const Banner = () => {
  const slides = [
    {
      title: "Find Your Life Partner",
      subtitle: "Join thousands on JibonShathi to start your forever journey.",
      image:`${banner4}`
    },
    {
      title: "Match. Connect. Celebrate.",
      subtitle: "Authentic biodatas, real people, happy stories.",
      image:`${banner3}`
    },
    {
      title: "Your Soulmate Awaits",
      subtitle: "Make the first step toward a beautiful future.",
      image:`${banner2}`
    },
  ];

  return (
    <div className="w-full">
      <Swiper
        modules={[Autoplay, Pagination]}
        autoplay={{ delay: 4000 }}
        pagination={{ clickable: true }}
        loop={true}
        className="h-[75vh]"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div
              className="w-full h-full bg-cover bg-center flex items-center justify-center md:justify-start text-white"
              style={{
                backgroundImage: `url(${slide.image})`,
              }}
            >
              <div className="bg-gray-300/10 bg-opacity-60 p-8 rounded-lg max-w-xl text-center">
                <h2 className="text-2xl md:text-5xl font-bold md:mb-4">
                  {slide.title}
                </h2>
                <p className="text-sm md:text-xl">{slide.subtitle}</p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Banner;
