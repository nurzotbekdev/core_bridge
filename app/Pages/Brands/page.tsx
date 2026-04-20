"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

import brand1 from "@/public/Brand-1.svg";
import brand2 from "@/public/Brand-2.svg";
import brand3 from "@/public/Brand-3.svg";
import brand4 from "@/public/Brand-4.svg";
import brand5 from "@/public/Brand-5.svg";

const BrandsData = [brand1, brand2, brand3, brand4, brand5, brand3, brand4];

function Brands() {
  return (
    <>
      <div className="px-[6%] lg:px-[8%] 2xl:px-[10%] 2xl:py-6 py-4 bg-black brands-wrap">
        <Swiper
          slidesPerView={6}
          spaceBetween={20}
          loop={true}
          autoplay={{
            delay: 1500,
          }}
          modules={[Autoplay]}
          breakpoints={{
            1400: { slidesPerView: 6 },
            1200: { slidesPerView: 5 },
            991: { slidesPerView: 4 },
            600: { slidesPerView: 3 },
            500: { slidesPerView: 2 },
            0: { slidesPerView: 2 },
          }}
        >
          {BrandsData.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="flex w-37.5 h-25 items-center justify-center">
                <Image
                  src={item}
                  alt="brands"
                  className="hover:scale-105 cursor-pointer transition-all duration-300 object-contain"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </>
  );
}

export default Brands;
