"use client";

import Image from "next/image";
import CountUp from "react-countup";

import HeroImg from "@/public/Hero.webp";
import clutchImg from "@/public/clutch.svg";
import arrowImg from "@/public/arrow-shape-1.svg";
import textArrowImg from "@/public/text-arrow.svg";

function Hero() {
  return (
    <>
      <div className="hero-header items-center relative">
        <div className="ps-[6%] lg:ps-[8%] 2xl:ps-[10%] py-10">
          <div className="w-full flex flex-col lg:flex-row justify-between items-center gap-3">
            <div className="w-full lg:w-1/2">
              <div className="hero-content w-full">
                <h1 className="Syne text-5xl xl:text-7xl tracking-wide font-bold">
                  AGENCY
                </h1>
                <h1 className="Syne text-5xl xl:text-7xl tracking-wide font-bold">
                  <span>OFFERING</span>
                </h1>
                <h1 className="Syne text-5xl xl:text-7xl tracking-wide font-bold">
                  LEAD CAPTURE
                </h1>
                <h1 className="Syne text-5xl xl:text-7xl tracking-wide font-bold flex items-center gap-2">
                  SOFWARE{" "}
                  <Image
                    src={textArrowImg}
                    alt="textArrowImg"
                    width={40}
                    height={40}
                  />
                </h1>
                <p className="mt-5 text-xl 2xl:w-[60%]">
                  Success in marketing comes from well-synchronised and steady
                  tactics
                </p>

                <div className="mt-10 2xl:w-[75%] pr-[6%]">
                  <div className="flex justify-between items-center px-4 py-2 bg-white rounded-lg shadow-lg shadow-gray-200">
                    <input
                      type="text"
                      placeholder="Enter Your Email"
                      className="sm:w-[60%] w-[45%] outline-none"
                    />
                    <button className="bg-black px-4 py-1.5 text-white rounded-md flex gap-2 border border-black hover:bg-transparent hover:text-black transition-all duration-300 cursor-pointer group">
                      Start for free{" "}
                      <i className="bi bi-arrow-up-right group-hover:rotate-45 transition-all duration-300 cursor-pointer"></i>
                    </button>
                  </div>

                  <p className="tracking-wider text-gray-700 mt-5">
                    30 Day Free Trial No Credit Cart Required
                  </p>
                </div>
              </div>
            </div>

            <div className="w-full lg:w-1/2">
              <p className="opacity-0">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ullam,
                iusto.
              </p>
              <div className="hero-img relative lg:absolute bottom-0 right-0">
                <div className="relative">
                  <Image
                    src={HeroImg}
                    alt="HeroImg"
                    width={500}
                    height={500}
                    priority
                    className="object-contain"
                  />
                </div>
                <div className="hero-image-wrapper">
                  <div className="clutchImg">
                    <Image src={clutchImg} alt="clutchImg" />
                  </div>
                  <div className="arrowImg">
                    <Image src={arrowImg} alt="arrowImg" />
                  </div>
                  <div className="hero-info-wrap hidden md:block">
                    <div className="hero-info shadow-lg shadow-gray-300 bg-white p-4 rounded-lg">
                      <div className="starts flex gap-1">
                        <i className="bi bi-star-fill text-yellow-400"></i>
                        <i className="bi bi-star-fill text-yellow-400"></i>
                        <i className="bi bi-star-fill text-yellow-400"></i>
                        <i className="bi bi-star-fill text-yellow-400"></i>
                        <i className="bi bi-star-fill text-yellow-400"></i>
                      </div>
                      <p className="tracking-wider text-gray-700 bg-white font-semibold Syne">
                        Trusted by 1 Million users
                      </p>
                    </div>

                    <div className="hero-info shadow-lg shadow-gray-300 bg-white p-4 rounded-lg mt-3">
                      <div className="flex items-center gap-2">
                        <div className="flex items-center justify-center rounded-lg text-2xl font-semibold border border-gray-300 px-2 py-2">
                          <CountUp
                            start={0}
                            end={5}
                            duration={5}
                            enableScrollSpy
                            scrollSpyOnce
                          />
                          K
                        </div>
                        <div className="flex flex-col text-gray-700 font-semibold Syne">
                          <p>Happy</p>
                          <p>Customers</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Hero;
