"use client";

import Link from "next/link";

function Footer() {
  return (
    <>
      <div className="px-[6%] lg:px-[8%] 2xl:px-[10%] py-10 md:py-20 lg:py-30 lg:pb-15 relative">
        <div className="footer-shape"></div>
        <div className="footer-shape2"></div>

        <footer>
          <div className="footer-grid">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-5">
              <div className="footer-col">
                <h2 className="text-3xl tracking-wide mb-5">Useful links</h2>
                <div className="flex flex-col gap-2">
                  <Link
                    href="#about"
                    className="text-xl text-gray-800 hover:text-(--prim) hover:ps-1 transition-all duration-300"
                  >
                    About
                  </Link>

                  <Link
                    href="#service"
                    className="text-xl text-gray-800 hover:text-(--prim) hover:ps-1 transition-all duration-300"
                  >
                    Services
                  </Link>

                  <Link
                    href="#pricing"
                    className="text-xl text-gray-800 hover:text-(--prim) hover:ps-1 transition-all duration-300"
                  >
                    Pricing
                  </Link>

                  <Link
                    href="#blog"
                    className="text-xl text-gray-800 hover:text-(--prim) hover:ps-1 transition-all duration-300"
                  >
                    Blogs
                  </Link>

                  <Link
                    href="#faqs"
                    className="text-xl text-gray-800 hover:text-(--prim) hover:ps-1 transition-all duration-300"
                  >
                    Faq's
                  </Link>
                </div>
              </div>

              <div className="footer-col">
                <h2 className="text-3xl tracking-wide mb-5">Our Company</h2>
                <div className="flex flex-col gap-2">
                  <Link
                    href="/"
                    className="text-xl text-gray-800 hover:text-(--prim) hover:ps-1 transition-all duration-300"
                  >
                    Our Srory
                  </Link>

                  <Link
                    href="/"
                    className="text-xl text-gray-800 hover:text-(--prim) hover:ps-1 transition-all duration-300"
                  >
                    News Article
                  </Link>

                  <Link
                    href="/"
                    className="text-xl text-gray-800 hover:text-(--prim) hover:ps-1 transition-all duration-300"
                  >
                    Terms of Services
                  </Link>

                  <Link
                    href="/"
                    className="text-xl text-gray-800 hover:text-(--prim) hover:ps-1 transition-all duration-300"
                  >
                    Case Study
                  </Link>

                  <Link
                    href="/"
                    className="text-xl text-gray-800 hover:text-(--prim) hover:ps-1 transition-all duration-300"
                  >
                    Privacy Policy
                  </Link>
                </div>
              </div>

              <div className="footer-col">
                <h2 className="text-3xl tracking-wide mb-5">Follow Us</h2>
                <div className="flex flex-col gap-2">
                  <Link
                    href="/"
                    className="text-xl text-gray-800 hover:text-(--prim) hover:ps-1 transition-all duration-300"
                  >
                    Facebook
                  </Link>

                  <Link
                    href="/"
                    className="text-xl text-gray-800 hover:text-(--prim) hover:ps-1 transition-all duration-300"
                  >
                    Twitter
                  </Link>

                  <Link
                    href="/"
                    className="text-xl text-gray-800 hover:text-(--prim) hover:ps-1 transition-all duration-300"
                  >
                    Dribble
                  </Link>

                  <Link
                    href="/"
                    className="text-xl text-gray-800 hover:text-(--prim) hover:ps-1 transition-all duration-300"
                  >
                    Insagram
                  </Link>

                  <Link
                    href="/"
                    className="text-xl text-gray-800 hover:text-(--prim) hover:ps-1 transition-all duration-300"
                  >
                    Pinterest
                  </Link>
                </div>
              </div>

              <div className="footer-col">
                <h2 className="text-3xl tracking-wide mb-5">Contact Info</h2>
                <p className="text-xl tracking-wide text-gray-800 font-light">
                  Royal Ln. Mesa, New Jersey 454 New York, USA
                </p>
                <h2 className="text-3xl my-2 text-gray-800">
                  Example@support.com
                </h2>
                <h5 className="text-xl tracking-wide text-gray-800 cursor-pointer hover:text-(--prim) transition-all duration-200">
                  +998 90 451 78 44
                </h5>
              </div>
            </div>
          </div>

          <div className="pt-6">
            <div className="flex flex-wrap justify-center lg:justify-between items-center text-center gap-3 border-t border-gray-300 pt-6">
              <p className="text-xl text-gray-600">
                2026 MyApp. All rights reserved
              </p>
              <div className="flex flex-wrap justify-center items-center gap-3 lg:gap-8">
                <Link
                  href="/"
                  className="text-lg text-gray-800 hover:text-(--prim) hover:-translate-y-1 transition-all duration-200"
                >
                  TERMS & CONDITIONS
                </Link>
                <Link
                  href="/"
                  className="text-lg text-gray-800 hover:text-(--prim) hover:-translate-y-1 transition-all duration-200"
                >
                  PRIVACY POLICY
                </Link>
                <Link
                  href="/"
                  className="text-lg text-gray-800 hover:text-(--prim) hover:-translate-y-1 transition-all duration-200"
                >
                  SECURITY
                </Link>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}

export default Footer;
