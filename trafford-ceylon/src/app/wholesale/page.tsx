"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function WholesaleIntro() {
  const router = useRouter();

  return (
    <section className="px-8 md:px-12 lg:px-24 py-16 bg-white font-[Times]">
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#3A6802] mb-14 text-center">
        WELCOME TO OUR WORLD OF TEA!
      </h2>

      <div className="flex flex-col lg:flex-row items-center gap-10">
         {/* Image Section */}
        <div className="w-full lg:hidden px-12 ">
          <Image
            src="/wholesalePagelmg.png"
            alt="Tea sachets and cup"
            width={400}
            height={400}
            className="w-full max-w-[400px] rounded-lg mx-auto"
          />
        </div>
        {/* Text Section */}
        <div className="w-full lg:w-2/3 text-center lg:text-left">
          <p className="text-gray-700 mb-6 text-md sm:text-[19px] leading-relaxed text-justify">
            As a wholesale tea supplier of premium pure Ceylon tea, Trafford
            Ceylon Pvt. Ltd., based in Sri Lanka, partners with our U.S.-based
            counterpart, Trafford Ceylon Inc., to export and import the finest
            Ceylon tea worldwide. Trafford Ceylon Inc., which is FDA-registered,
            specializes in offering premium black, green, herbal, flavored, and
            non-flavored teas, all under our unique branding. Whether you&apos;re an
            individual tea enthusiast or a business looking to stock up, we
            cater to global customers with packaged and bulk options tailored to
            meet your specific needs. Together, we are committed to being your
            tea partner that you can count on for an unparalleled tea
            experience.
          </p>

          <p className="text-gray-800 font-medium mt-12">
            Contact us at{" "}
            <a
              href="mailto:wholesale@traffordceylon.com"
              className="font-bold cursor-pointer"
            >
              wholesale@traffordceylon.com
            </a>{" "}
            for a rewarding longterm partnership.
          </p>

          <div className="mt-6 flex flex-wrap gap-4 justify-center lg:justify-end">
            <button
              onClick={() => router.push("/learn-more")}
              className="border-3 border-[#E2CB29] text-[#E2CB29] hover:bg-[#E2CB29] hover:text-white px-6 py-2 rounded-full transition font-medium"
            >
              Learn More
            </button>
            <button
              onClick={() => router.push("/contact-us")}
              className="bg-[#3A6802] text-white px-6 py-2 border-3 border-[#3A6802] rounded-full hover:text-[#2c5000] hover:bg-white transition font-medium"
            >
              Inquire
            </button>
          </div>
        </div>

        {/* Image Section */}
        <div className="w-full lg:w-1/3 lg:px-13 hidden lg:block">
          <Image
            src="/wholesalePagelmg.png"
            alt="Tea sachets and cup"
            width={400}
            height={400}
            className="w-full max-w-[400px] rounded-lg mx-auto"
          />
        </div>
      </div>
    </section>
  );
}
