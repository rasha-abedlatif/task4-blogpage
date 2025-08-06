import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';
import { motion } from 'framer-motion';

const slides = [
  {
    image: '/images/image1-task4.jpg',
    category: "AI",
    title: "The Future Through AI Lenses",
    subtitle: "Step into the world of immersive experiences powered by artificial intelligence and augmented reality."
  },
  {
    image: '/images/image2-task4.png',
    category: "Apps",
    title: "Connecting the World Digitally",
    subtitle: "Discover how mobile technology is reshaping global communication and powering modern business networks."
  },
  {
    image: '/images/image5-task4.jpg',
    category: "Security",
    title: "AI-Powered Cybersecurity",
    subtitle: "Learn how artificial intelligence is revolutionizing data protection and safeguarding digital infrastructure."
  },
];

const Banner = () => {
  return (
    <div className="relative w-full h-screen overflow-hidden z-0">
      <Swiper
        modules={[Pagination, Autoplay, EffectFade]}
        pagination={{
          clickable: true,
          el: '.swiper-custom-pagination',
        }}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        loop={true}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        className="h-full"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <motion.div
              className="w-full h-full bg-cover bg-center relative"
              style={{ backgroundImage: `url(${slide.image})` }}
              initial={{ scale: 1.05 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.5 }}
            >
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/10 z-10" />

              {/* Text Content */}
              <motion.div
                className="absolute inset-0 flex items-center justify-start px-6 md:px-20 z-20"
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4, duration: 1 }}
              >
                <div className="text-white max-w-xl space-y-5">
                  <motion.span
                    className="bg-white/20 px-4 py-1 rounded-full text-sm tracking-wide uppercase shadow-md backdrop-blur-sm inline-block"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.6 }}
                  >
                    {slide.category}
                  </motion.span>
                  <motion.h1
                    className="text-4xl md:text-6xl font-extrabold leading-tight drop-shadow-lg"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8, duration: 0.8 }}
                  >
                    {slide.title}
                  </motion.h1>
                  <motion.p
                    className="text-gray-200 text-base md:text-lg leading-relaxed drop-shadow-md"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.0, duration: 0.8 }}
                  >
                    {slide.subtitle}
                  </motion.p>
                </div>
              </motion.div>
            </motion.div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Custom Pagination Dots */}
      <div className="swiper-custom-pagination absolute bottom-6 left-1/2 transform -translate-x-1/2 z-30 flex space-x-2"></div>
    </div>
  );
};

export default Banner;
