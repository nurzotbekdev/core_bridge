"use client";

import Image from "next/image";
import starImg from "@/public/Stars-spage.svg";

const MarqueeData = [
  { id: 1, title: "Analysis", img: starImg },
  { id: 2, title: "Tracking", img: starImg },
  { id: 3, title: "Marketing", img: starImg },
  { id: 4, title: "Research", img: starImg },
  { id: 5, title: "Strategy", img: starImg },
  { id: 6, title: "Analysis", img: starImg },
  { id: 7, title: "Tracking", img: starImg },
  { id: 8, title: "Marketing", img: starImg },
];

function MarqueeText() {
  return (
    <>
      <div className="marquee-wrapper py-20 pt-10">
        <div className="marquee-track">
          {[...MarqueeData, ...MarqueeData].map((item) => (
            <div key={item.id} className="marquee-item">
              <Image
                src={item.img}
                alt="Star"
                width={40}
                height={40}
                className="me-4"
              />
              <span className="text-4xl md:text-5xl font-medium">
                {item.title}
              </span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default MarqueeText;
