"use client";

import Image from "next/image";

import ServiceIcon1 from "@/public/service-icon1.svg";
import ServiceIcon2 from "@/public/service-icon2.svg";
import ServiceIcon3 from "@/public/service-icon3.svg";
import ServiceIcon4 from "@/public/service-icon4.svg";
import ServiceIcon5 from "@/public/service-icon5.svg";
import ServiceIcon6 from "@/public/service-icon6.svg";

const ServiceData = [
  {
    id: 1,
    img: ServiceIcon1,
    title: "Social Influence Tactics",
    desc: "We identify influential voices that conncet authenticall with your audience and strengthen brand credibliltty.",
  },
  {
    id: 2,
    img: ServiceIcon2,
    title: "Targeted Social Advertising",
    desc: "Strategic social media ads designed to reach the right audience, increase engagement, and deliver measurable results for your business.",
  },
  {
    id: 3,
    img: ServiceIcon3,
    title: "Paid Media Strategy",
    desc: "Data-driven paid media campaigns that improve visibility, drive traffic, and ensure consistent marketing performance.",
  },
  {
    id: 4,
    img: ServiceIcon4,
    title: "Click Growth Media",
    desc: "Optimized marketing campaigns built to increase clicks, expand reach, and create meaningful interactions with your audience.",
  },
  {
    id: 5,
    img: ServiceIcon5,
    title: "Social Media Strategy",
    desc: "Customized strategies that help brands grow communities, strengthen relationships, and encourage long-term customer engagement.",
  },
  {
    id: 6,
    img: ServiceIcon6,
    title: "Social Impact Studio",
    desc: "Creative storytelling solutions that align brand values with impactful content across multiple social media platforms.",
  },
];

function Services() {
  return (
    <>
      <section className="px-[6%] lg:px-[8%] 2xl:px-[10%] py-30" id="service">
        <div className="title text-center">
          <h5 className="Syne text-2xl">( POTENTIAL SERVICES )</h5>
          <h1 className="Syne font-extrabold text-4xl marker:text-6xl">
            OUR BEST SERVICE
          </h1>
        </div>

        <div className="mt-10 services-wrap">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-5">
            {ServiceData.map((service, index) => (
              <div
                key={index}
                className="service-card flex flex-col items-center bg-white/50 border border-white p-4 shadow-lg shadow-gray-200 rounded-lg"
              >
                <div className="bg-white flex flex-col items-center shadow-lg shadow-gray-300 rounded-2xl p-4">
                  <Image
                    src={service.img}
                    alt={service.title}
                    width={60}
                    height={60}
                  />
                  <h1 className="Syne 2xl:text-2xl text-xl hover:text-(--prim) cursor-pointer transition-all duration-300 font-semibold my-4">
                    {service.title}
                  </h1>
                  <p className="text-center tracking-wider">{service.desc}</p>

                  <button className="service-btn bg-black text-white px-5 py-2 rounded-lg mt-4 border border-black transition-all duration-300 cursor-pointer">
                    <div className="service-btn-text">
                      Read More <i className="bi bi-arrow-right px-2"></i>
                    </div>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Services;
