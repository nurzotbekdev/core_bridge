"use client";

const PricingData = [
  {
    id: 1,
    plan: "Basic Plan",
    price: "$39",
    desc: "Perfect for freelance and small business owners worldwide",
    includes: [
      "Up to 3 Members",
      "Unlimatd usage",
      "Unlimated Drive Storage",
      "Concierge Help Center",
      "Priority Email Support",
    ],
  },
  {
    id: 2,
    plan: "Standard Plan",
    price: "$49",
    desc: "Ideal for growing businesses that need hands-on support",
    includes: [
      "Up to 10 Members",
      "Unlimited Usage",
      "Unlimited Drive Storage",
      "Concierge Help Center",
      "Priority Email Support",
    ],
  },
  {
    id: 3,
    plan: "Premium Plan",
    price: "$59",
    desc: "Designed for high-growth companies that demand full-service",
    includes: [
      "Up to 15 Members",
      "Unlimited Usage",
      "Unlimited Drive Storage",
      "Concierge Help Center",
      "Priority Email Support",
    ],
  },
];

function Pricing() {
  return (
    <>
      <section
        className="px-[6%] lg:px-[8%] 2xl:px-[10%] py-10 md:py-20 lg:py-30"
        id="pricing"
      >
        <div className="flex flex-col items-center">
          <div className="title text-center w-full lg:w-[50%]">
            <h5 className="Syne text-2xl">( PRICING TABLE )</h5>
            <h1 className="Syne font-extrabold text-4xl marker:text-6xl">
              Select The Best Pckage To Meet Your Needs
            </h1>
          </div>
        </div>

        <div className="mt-20 md:mt-30 Pricing-wrap">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {PricingData.map((plan) => (
              <div
                key={plan.id}
                className="flex bg-white/50 border border-white p-2 2xl:p-4 shadow-lg flex-col rounded-lg"
              >
                <div className="flex flex-col shadow-lg shadow-gray-300 rounded-xl overflow-hidden w-full">
                  <div className="p-4 pb-2 bg-white/70 Pricing-box">
                    <h1 className="Syne text-2xl font-semibold mb-2">
                      {plan.plan}
                    </h1>

                    <h2 className="Syne text-4xl font-extrabold text-black mb-3">
                      {plan.price}
                      <span className="text-base font-medium text-gray-500">
                        /month
                      </span>
                    </h2>

                    <p className="tracking-wider mb-5">{plan.desc}</p>

                    <button>
                      <div className="btn bg-white hover:bg-black hover:text-white px-6 py-2 rounded-full mb-5 border border-black/30 transition-all duration-300 cursor-pointer">
                        <div className="btn-text">
                          Buy Plan
                          <i className="bi bi-arrow-right ps-2"></i>
                        </div>
                      </div>
                    </button>
                  </div>

                  <ul className="w-full space-y-2 p-6 bg-white">
                    {plan.includes.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-center gap-2 text-lg text-gray-800"
                      >
                        <i className="bi bi-check2 text-xl text-black"></i>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Pricing;
