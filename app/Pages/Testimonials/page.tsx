"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/autoplay";

import test1 from "@/public/testimoni-01.jpg";
import test2 from "@/public/testimoni-02.jpg";
import quote from "@/public/quote-left.png";
import sectionBG from "@/public/section-bg.webp";

const testimonialData = [
  {
    id: 1,
    title:
      "They turned our idea into a fully functional product within weeks. The communication and execution were flawless!",
    name: "Thomas Lopez",
    position: "Product Manager",
  },
  {
    id: 2,
    title:
      "From UI design to deployment, everything was handled with precision and care. Highly recommended!",
    name: "Amber Page",
    position: "Developer",
  },
  {
    id: 3,
    title:
      "The team at Corebridge went above and beyond. Their creative approach transformed our ideas into a powerful online presence.",
    name: "Marvin Mckinney",
    position: "UX Designer",
  },
];

function Testimonials() {
  return (
    <>
      <section
        className="px-[6%] lg:px-[8%] 2xl:px-[10%] py-10 md:py-20 lg:py-30 relative"
        id="testimonial"
      >
        <Image
          src={sectionBG}
          alt="sectionBG"
          className="absolute top-0 left-0 opacity-80 w-full h-full object-cover z-0 "
        />

        <div className="flex flex-col lg:flex-row justify-between gap-5">
          <div className="md:w-2/3 lg:w-1/2 relative">
            <div className="test-image-wrap w-full lg:w-3/4">
              <div className="test-img">
                <Image
                  src={test1}
                  alt="test1"
                  className="rounded-2xl w-full h-full"
                />
              </div>
              <div className="p-5 lg:p-3 w-full lg:w-2/3 bg-white/50 backdrop-blur-2xl rounded-2xl shadow-lg absolute -bottom-50 md:bottom-8 xl:bottom-14 right-0 md:-right-70 lg:-right-8">
                <Image src={test2} alt="test2" className="rounded-2xl" />
              </div>
            </div>
          </div>

          <div className="w-full lg:w-1/2 mt-55 md:mt-0">
            <div className="">
              <div className="title">
                <h5 className="Syne text-2xl">( TESTIMONIALS )</h5>
                <h1 className="Syne font-extrabold text-4xl marker:text-6xl">
                  FORM TRUSTED CLIENTS
                </h1>

                <p className="tracking-wide text-lg text-gray-600 lg:w-full mt-4 w-[60%] ">
                  We’re proud to be trusted by clients who believe in our
                  vision. Their experiences reflect, and delivering results that
                  truly make an impact.
                </p>
              </div>
            </div>

            <div className="mt-5 lg:mt-0 2xl:mt-35 p-0 lg:p-8">
              <div className="flex gap-1 lg:gap-5">
                <div>
                  <Image src={quote} alt="quote" width={90} height={90} />

                  <div className="w-full lg:w-2/3">
                    <Swiper
                      slidesPerView={1}
                      spaceBetween={0}
                      loop={true}
                      autoplay={{ delay: 3000 }}
                      navigation={{
                        nextEl: ".swiper-button-next-custom",
                        prevEl: ".swiper-button-prev-custom",
                      }}
                      modules={[Autoplay, Navigation]}
                    >
                      {testimonialData.map((item, index) => (
                        <SwiperSlide key={index}>
                          <div className="test-card">
                            <p className="tracking-wide text-2xl">
                              {item.title}
                            </p>
                            <h1 className="Syne text-3xl font-semibold mt-4">
                              {item.name}
                            </h1>
                            <h5 className="text-2xl text-gray-500">
                              {item.position}
                            </h5>
                          </div>
                        </SwiperSlide>
                      ))}
                    </Swiper>

                    <div className="flex gap-2 mt-3 md:mt-6">
                      <div className="swiper-button-prev-custom cursor-pointer w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-black hover:text-white transition-all duration-300">
                        <i className="bi bi-arrow-left text-xl"></i>
                      </div>
                      <div className="swiper-button-next-custom cursor-pointer w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-black hover:text-white transition-all duration-300">
                        <i className="bi bi-arrow-right text-xl"></i>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Testimonials;
