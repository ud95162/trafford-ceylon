"use client";
import Image from "next/image";

export default function AboutUS() {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative w-full h-[250px] md:h-[450px] lg:h-[500px] overflow-hidden">
        <Image
          src="/contactUsimg.png"
          alt="Contact Us Background"
          layout="fill"
          objectFit="cover"
          objectPosition="center"
          priority
        />
        <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
          <h1 className="text-white text-3xl md:text-5xl font-bold tracking-wide">
            About Us
          </h1>
        </div>
      </section>

      {/* Welcome to Trafford Ceylon Section */}
      <section className="px-6 md:px-12 lg:px-30 py-16 bg-white font-[Times]">
        <h2 className="text-3xl md:text-4xl font-bold text-[#3A6802] mb-10 text-center">
          Welcome to Trafford Ceylon
        </h2>
        <div className="flex flex-col lg:flex-row items-start gap-10">
          {/* Left Text Content */}
          <div className=" space-y-6 text-gray-800 text-justify text-[16px] leading-relaxed">
            <p>
              We are Trafford Ceylon Pvt Ltd and Trafford Ceylon Inc, wholesale
              exporters dedicated to providing the finest pure Ceylon tea,
              grown, blended, and packed exclusively in Sri Lanka. As a Sri
              Lankan-registered company with a U.S.-registered and FDA-compliant
              subsidiary, Trafford Ceylon Pvt Ltd works closely with Trafford
              Ceylon Inc to bring the exceptional quality of pure Ceylon tea to
              customers around the world.
            </p>
            <p>
              Our teas are sourced from the best high-elevation plantations in
              Sri Lanka, ensuring every batch meets the highest standards of
              quality and flavor. Our diverse range of premium teas is crafted
              to satisfy tea lovers everywhere...
            </p>

            <div className="mt-4 md:pl-50 lg:pl-120 text-center md:text-left py-9 lg:py-4">
              <h3 className="font-bold text-black mb-2">
                Company Registration & Services:
              </h3>
              <ul className="space-y-1">
                <li>
                  <strong>Sri Lankan Company Name:</strong> Trafford Ceylon Pvt
                  Ltd
                </li>
                <li>
                  <strong>Company Registration Number:</strong> PV-00277694
                </li>
                <li>
                  <strong>TIN:</strong> 103593670
                </li>
                <li>
                  <strong>Secretarial Services:</strong> Simple Books Pvt Ltd
                </li>
                <li>
                  <strong>Banking Partner:</strong> Seylan Bank PLC (Sri Lanka)
                </li>
              </ul>
            </div>

            <p>
              We are deeply committed to sharing the exceptional charm of Ceylon
              Tea with tea enthusiasts all over the world. Our dedication to
              quality ensures that our customers can indulge in the distinct and
              delectable flavors of these authentic teas. Ensuring global reach,
              we strive to embody the essence of Ceylon teas in every serving,
              inviting tea lovers to experience its unique allure.
            </p>
            <p>
              We take pride in our unique and distinctive teas, bearing a flavor
              profile exclusive to our brand, which we directly source from
              local plantations in Sri Lanka. Our deep-rooted relationships with
              these local plantations, cultivated over many years, ensure we
              provide the most consistent, high-quality teas that form the core
              of every product we offer. Our teas, grown and hand-picked in
              high-elevation tea gardens above 4000 feet, boast a rich,
              full-bodied flavor and delicate aroma, a testament to our
              meticulous selection and dedication to quality.
            </p>
            <p>
              All our teas are vegan, gluten-free, and ethically sourced. This
              is more than just a point of pride for us. As a U.S.-registered
              company, we adhere to stringent quality controls and regulations
              to ensure that we deliver nothing short of the healthiest, most
              delightful teas to our discerning customers.
            </p>
            <p>
              Our unwavering commitment to excellence is manifested in every cup
              of tea we serve. We invite you to explore the timeless heritage of
              Ceylon Tea with us, and we hope you&apos;ll find as much joy in
              savoring it as we do in sharing it with you. Join us in this
              journey of taste, aroma, and wellness.
            </p>
          </div>
        </div>
      </section>

      {/* Content Image section 1*/}
      <section className="px-6 md:px-12 lg:px-30 lg:pl-55 pb-4 border-gray-300 font-[Times]">
        <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8 lg:gap-8 border-b custom-dashed  pb-4">
          {/* Left Image */}
          <div className="w-full md:w-1/4 flex justify-center ">
            <Image
              src="/about3.png"
              alt="Our Mission Tea"
              width={320}
              height={240}
              className="max-w-[260px] h-auto rounded-md shadow-md "
            />
          </div>

          {/* Right Text */}
          <div className="w-full text-justify px-6">
            <h2 className="text-xl md:text-3xl font-bold text-[#3A6802] lg:mb-14 mb-4 text-center md:text-left">
              Our Mission
            </h2>
            <p className="text-gray-800 text-[17px] mb-2">
              At Trafford Ceylon, we are dedicated to curating an exceptional
              tea experience that celebrates the heritage and artistry of Ceylon
              Tea.
            </p>
            <p className="text-gray-800 text-[17px]">
              Sourced from the lush highlands of Sri Lanka, our premium teas are
              carefully crafted to capture the intricate nuances of flavor and
              aroma. Beyond a beverage, we offer a journey of discovery,
              inviting tea enthusiasts to savor the rich cultural tapestry and
              natural beauty that inspires our craft.
            </p>
          </div>
        </div>
      </section>

      {/* Content Image section 2*/}
      <section className="px-6 md:px-12 lg:px-30 lg:pl-55 pb-4  border-gray-300 font-[Times]">
        <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8 lg:gap-8 border-b custom-dashed  pb-4">
          {/* Left Image */}
          <div className="w-full md:w-1/4 flex justify-center ">
            <Image
              src="/about2.png"
              alt="Our Mission Tea"
              width={320}
              height={540}
              className="max-w-[260px] w-[260px] md:w-[190px]  h-full md:h-[340px] rounded-md shadow-md"
            />
          </div>

          {/* Right Text */}
          <div className="w-full text-justify px-6">
            <h2 className="text-xl md:text-3xl font-bold text-[#3A6802] lg:mb-15 mb-4 text-center md:text-left">
              Our Value
            </h2>
            <p className="text-gray-800 text-[17px] mb-2">
              Our commitment to Ethical Sourcing shines through in our
              close-knit relationships with local farmers and communities. This
              practice ensures our teas are sustainably cultivated and
              responsibly harvested. By doing so, we respect and protect the
              environment, while also uplifting the livelihoods of those
              integral to our tea production process.
            </p>
            <p className="text-gray-800 text-[17px] mb-2">
              Quality and Excellence stand at the forefront of our values. Our
              relentless pursuit of perfection, from the meticulous selection of
              tea leaves to the exacting blending and packaging process, echoes
              in each sip of our tea.
            </p>
            <p>
              These values guide us as we strive to share the charm of Ceylon
              Tea with enthusiasts worldwide. They serve as the daily reminder
              of our mission - to honor and preserve the extraordinary heritage
              of Ceylon Tea.&quot; These principles remind us every day of why
              we do what we do - to celebrate, preserve, and share the unique
              heritage of Ceylon Tea.
            </p>
          </div>
        </div>
      </section>

      {/* Content Image section 3*/}
      <section className="px-6 md:px-12 lg:px-30 lg:pl-55 pb-32 border-gray-300 font-[Times]">
        <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8 lg:gap-8   pb-4">
          {/* Left Image */}
          <div className="w-full md:w-1/4 flex justify-center ">
            <Image
              src="/about1.png"
              alt="Our Mission Tea"
              width={320}
              height={240}
              className="max-w-[260px] h-full rounded-md shadow-md "
            />
          </div>

          {/* Right Text */}
          <div className="w-full text-justify px-6">
            <h2 className="text-xl md:text-3xl font-bold text-[#3A6802] lg:mb-14 mb-4 mt-8 text-center md:text-left">
              Our Orthodox Process
            </h2>
            <p className="text-gray-800 text-[17px] mb-2">
              When it comes to creating fine Ceylon Teas, we do not stray from
              tradition, and as such, Orthodox manufacturing techniques have
              been used in all Trafford Tea blends, which has many health
              benefits.
            </p>
            <div className="flex items-center mt-12 md:mt-18 justify-center text-[#3A6802] font-medium cursor-pointer hover:scale-105 transition-transform">
              <span>Read More</span>
              <svg
                className="w-4 h-4 ml-1 mt-[1px] text-[#3A6802]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
