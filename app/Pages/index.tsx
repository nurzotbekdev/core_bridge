import About from "./About/page";
import Blogs from "./Blogs/page";
import Brands from "./Brands/page";
import Faqs from "./Faqs/page";
import GetInTouch from "./GetInTouch/page";
import Hero from "./Hero/page";
import History from "./History/page";
import MarqueeText from "./MarqueeText/page";
import Pricing from "./Pricing/page";
import Services from "./Services/page";
import Testimonials from "./Testimonials/page";
import VideoBanner from "./VideoBanner/page";

function Index() {
  return (
    <>
      <Hero />
      <Brands />
      <About />
      <Services />
      <History />
      <Testimonials />
      <VideoBanner />
      <Pricing />
      <MarqueeText />
      <Blogs />
      <Faqs />
      <GetInTouch />
    </>
  );
}

export default Index;
