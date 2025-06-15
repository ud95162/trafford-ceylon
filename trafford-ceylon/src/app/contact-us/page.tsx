"use client";
import Image from "next/image";

export default function ContactUS() {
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
            CONTACT US
          </h1>
        </div>
      </section>

      {/* Intro Section */}
      <section className="px-6 md:px-12 lg:px-24 py-15 bg-white font-[Times] text-center md:text-left">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-[#3A6802] mb-8 text-center md:text-left">
          Get in Touch with Trafford Ceylon
        </h2>
        <p className="text-gray-800 text-base md:text-lg leading-relaxed mb-6 text-justify">
          If you have any questions, comments, or suggestions regarding our
          wholesale tea products, whether for bulk or packaged orders, please
          don&apos;t hesitate to reach out to us through the contact form.
          Alternatively, you can also connect with us via phone or email.
        </p>
        <p className="text-gray-800 text-base md:text-lg">
          Thank you for choosing our tea company, and we look forward to
          assisting you soon!
        </p>
      </section>

      <section className="w-full px-6 md:px-12 lg:px-24 pt-4 pb-12 bg-white font-[Times] text-center md:text-left">
        {/* tab and mobile column */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-y-12 gap-x-16 text-md text-black lg:hidden md:pl-24">
          {/* Column 1: More Info */}
          <div className="border-r border-gray-200 pr-4">
            <h6 className="text-lg font-bold uppercase text-[#3A6802] mb-4">
              More Information
            </h6>
            <ul className="space-y-2 text-md text-black">
              <li>
                <a href="/faq" className="hover:underline">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  Cookie Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="/wholesale" className="hover:underline">
                  Wholesale
                </a>
              </li>
            </ul>
          </div>

          {/* Column 2: Mobile + WhatsApp */}
          <div>
            <h6 className="text-[#3A6802] font-bold uppercase mb-2 text-lg">
              Mobile
            </h6>
            <p>
              <a href="tel:+15626155561" className=" hover:text-amber-300">
                +94 70 722 5955
              </a>
            </p>
            <p>
              <a href="tel:+15626155561" className=" hover:text-amber-300">
                +94 70 733 5955
              </a>
            </p>
            <h6 className="text-[#3A6802] font-bold uppercase mt-6 mb-2 text-lg">
              WhatsApp
            </h6>
            <p>
              {" "}
              <a
                href="https://wa.me/94703660278"
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:opacity-80"
              >
                <span className="pl-3 hover:text-amber-300 ">+94 70 366 0278</span>
              </a>
            </p>
          </div>

          {/* Column 3: Email + Office */}
          <div>
            <h6 className="text-[#3A6802] font-bold uppercase mb-2 text-lg">
              Email
            </h6>
            <p>
              <a
                href="mailto:wholesale@traffordceylon.com"
                className="hover:text-yellow-300"
              >
                wholesale@traffordceylon.com
              </a>
            </p>
            <p>
              <a
                href="mailto:info@traffordceylon.com"
                className="hover:text-yellow-300"
              >
                info@traffordceylon.com
              </a>
            </p>
            <h6 className="text-[#3A6802] font-bold uppercase mt-6 mb-2 text-lg">
              Office
            </h6>
            <p>
              <a href="tel:+15626155561" className=" hover:text-amber-300">
                +1 562 615 5561
              </a>
            </p>
            <p>1800 322 0616</p>
            <p>1800 322 0616</p>
          </div>

          {/* Column 4: Address */}
          <div>
            <h6 className="text-[#3A6802] font-bold mb-2 text-lg">
              Trafford Ceylon Inc
            </h6>
            <p>167 Madison Avenue</p>
            <p>New York NY 10016</p>
            <p>United States</p>
            <h6 className="text-[#3A6802] font-bold mt-6 mb-2 text-lg">
              Trafford Ceylon Pvt. Ltd
            </h6>
            <p>85 Sri Dhammdara Road</p>
            <p>Ratmalana 10390</p>
            <p>Sri Lanka</p>
          </div>
        </div>

        {/* Desktop Layout */}
        <div className="hidden lg:flex flex-col lg:flex-row gap-10">
          {/* Left: More Information */}
          <div className="w-full lg:w-1/5 border-r border-gray-200 pr-4">
            <h6 className="text-lg font-bold uppercase text-[#3A6802] mb-4">
              More Information
            </h6>
            <ul className="space-y-2 text-md text-black">
              <li>
                <a href="/faq" className="hover:underline">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  Cookie Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="/wholesale" className="hover:underline">
                  Wholesale
                </a>
              </li>
            </ul>
          </div>

          {/* Right: Contact Info in 3 parts */}
          <div className="w-full lg:w-2/3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 text-md text-black md:pl-16 ">
            {/* Column 1: Phone & WhatsApp */}
            <div>
              <h6 className="text-[#3A6802] font-bold uppercase mb-2 text-lg">
                Mobile
              </h6>
              <p>
                <a href="tel:+15626155561" className=" hover:text-amber-300">
                  +94 70 722 5955
                </a>
              </p>
              <p>
                <a href="tel:+15626155561" className=" hover:text-amber-300">
                  +94 70 733 5955
                </a>
              </p>

              <h6 className="text-[#3A6802] font-bold uppercase mt-6 mb-2 text-lg">
                WhatsApp
              </h6>
              <a
                href="https://wa.me/94703660278"
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:opacity-80"
              >
                <span className=" hover:text-amber-300 ">+94 70 366 0278</span>
              </a>
            </div>

            {/* Column 2: Email & Office */}
            <div>
              <h6 className="text-[#3A6802] font-bold uppercase mb-2 text-lg">
                Email
              </h6>
              <p>
                {" "}
                <a
                  href="mailto:wholesale@traffordceylon.com"
                  className="hover:text-yellow-300"
                >
                  wholesale@traffordceylon.com
                </a>
              </p>
              <p>
                <a
                  href="mailto:info@traffordceylon.com"
                  className="hover:text-yellow-300"
                >
                  info@traffordceylon.com
                </a>
              </p>

              <h6 className="text-[#3A6802] font-bold uppercase mt-6 mb-2 text-lg">
                Office
              </h6>
              <p>
                <a href="tel:+15626155561" className=" hover:text-amber-300">
                  +1 562 615 5561
                </a>
              </p>
              <p>1800 322 0616</p>
              <p>1800 322 0616</p>
            </div>

            {/* Column 3: Addresses */}
            <div>
              <h6 className="text-[#3A6802] font-bold mb-2 text-lg">
                Trafford Ceylon Inc
              </h6>
              <p>167 Madison Avenue</p>
              <p>New York NY 10016</p>
              <p>United States</p>

              <h6 className="text-[#3A6802] font-bold mt-6 mb-2 text-lg">
                Trafford Ceylon Pvt. Ltd
              </h6>
              <p>85 Sri Dhammdara Road</p>
              <p>Ratmalana 10390</p>
              <p>Sri Lanka</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
