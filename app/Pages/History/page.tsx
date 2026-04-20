"use client";

import Image from "next/image";

import sectionBG from "@/public/section-bg.webp";

function History() {
  return (
    <>
      <div className="px-[6%] lg:px-[8%] 2xl:px-[10%] py-10 md:py-20 lg:py-30 relative">
        <Image
          src={sectionBG}
          alt="sectionBG"
          className="absolute top-20 left-0 w-full h-full object-cover -z-1"
        />

        <div className="flex flex-col lg:flex-row justify-between gap-5 z-5">
          <div className="w-full lg:w-[40%] lg:sticky top-40 left-0 h-full">
            <div className="title">
              <h5 className="Syne text-2xl">( OUR HISTORY )</h5>
              <h1 className="Syne font-extrabold text-4xl marker:text-6xl">
                A HISTORY OF INNOVATION AND IMPACT
              </h1>

              <p className="tracking-wide text-lg text-gray-600 w-full mt-5 lg:w-[80%]">
                We're passionate about solving problems creative communications.
              </p>

              <button className="mt-5 border border-gray-400 px-8 py-2 text-xl rounded-full hover:bg-black hover:text-white transition-all duration-300 cursor-pointer">
                Explore More
                <i className="bi bi-arrow-right ps-2 text-lg"></i>
              </button>
            </div>
          </div>

          <div className="w-full lg:w-[60%] lg:mt-0 mt-5">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-6">
              <div className="history-card bg-white p-7 rounded-lg">
                <div className="history-box flex flex-col gap-3 bg-[#f4f3f8] p-8 rounded-2xl">
                  <div>
                    <span className="px-4 py-2 bg-white text-xl shadow rounded-lg">
                      2005
                    </span>
                  </div>
                  <h2 className="mt-4 text-3xl">Launch Corebridge 1.0</h2>
                </div>
                <div className="px-5 pt-5">
                  <p className="text-gray-500 font-light text-lg tracking-wide">
                    Corebridge was established with a clear mission: to simlify
                    comlex financial strategies and empower bussiness of all
                    sizes smarter financial solutions.
                  </p>
                </div>
              </div>

              <div className="history-card bg-white p-7 rounded-lg">
                <div className="history-box flex flex-col gap-3 bg-[#f4f3f8] p-8 rounded-2xl">
                  <div>
                    <span className="px-4 py-2 bg-white text-xl shadow rounded-lg">
                      2012
                    </span>
                  </div>
                  <h2 className="mt-4 text-3xl">AWARDED FOR EXCELLENCE</h2>
                </div>
                <div className="px-5 pt-5">
                  <p className="text-gray-500 font-light text-lg tracking-wide">
                    Corebridge was recognized by a leading industry association
                    for excellence in corporate financial strategy, validating
                    our commitment to ethical guidance and measurable results.
                  </p>
                </div>
              </div>

              <div className="history-card bg-white p-7 rounded-lg">
                <div className="history-box flex flex-col gap-3 bg-[#f4f3f8] p-8 rounded-2xl">
                  <div>
                    <span className="px-4 py-2 bg-white text-xl shadow rounded-lg">
                      2016
                    </span>
                  </div>
                  <h2 className="mt-4 text-3xl">REGIONAL OFFICE OPENED</h2>
                </div>
                <div className="px-5 pt-5">
                  <p className="text-gray-500 font-light text-lg tracking-wide">
                    To better serve clients outside the founding city, Xelo
                    opened its first regional office, extending its reach and
                    strengthening client relationships across the region.
                  </p>
                </div>
              </div>

              <div className="history-card bg-white p-7 rounded-lg">
                <div className="history-box flex flex-col gap-3 bg-[#f4f3f8] p-8 rounded-2xl">
                  <div>
                    <span className="px-4 py-2 bg-white text-xl shadow rounded-lg">
                      2026
                    </span>
                  </div>
                  <h2 className="mt-4 text-3xl">CELEBRATING 20 YEARS</h2>
                </div>
                <div className="px-5 pt-5">
                  <p className="text-gray-500 font-light text-lg tracking-wide">
                    Corebridge 20th anniversary marked the launch of a bold new
                    vision: empowering clients with financial strategies built
                    for sustainability, resilience, and growth.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default History;
