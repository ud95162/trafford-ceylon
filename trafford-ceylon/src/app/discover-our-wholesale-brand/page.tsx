"use client";
import Image from "next/image";
import Link from "next/link";

export default function WholeReadMore() {
  return (
    <section className="w-full ">
      <div className="grid grid-cols-2 h-[300px] sm:h-[350px] md:h-[400px] lg:h-[520px]">
        {/* Left Column - Background with Text */}
        <div className="relative w-full h-full">
          <Image
            src="/hero1.png"
            alt="Tea Leaves"
            fill
            className="object-cover "
          />
          <div className="absolute inset-0 flex flex-col items-start justify-end text-left px-4 pl-6 pb-15 md:pb-24 md:pl-10  lg:pl-24">
            <h1 className="text-[#3A6802] font-bold text-2xl sm:text-4xl lg:text-5xl  mb-4 font-[Times]">
              Finest Selection Of Premium Teas
            </h1>
            <Link href="/our-teas">
              <button className="bg-[#3A6802] text-white text-xs sm:text-xl px-4 py-1.5 rounded-full hover:bg-[#2e5601] transition">
                Our Teas →
              </button>
            </Link>
          </div>
        </div>

        {/* Right Column - Product Image */}
        <div className="relative w-full h-full">
          <Image
            src="/wholeHero.png"
            alt="Tea Product"
            fill
            className="object-cover"
          />
        </div>
      </div>
      <div className="px-6 md:px-16 lg:px-32 py-10  font-[Times] text-justify">
        <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-[#3A6802] mb-8  mt-12 text-center">
          Embrace A Healthier Lifestyle With Ceylon Black Tea
        </h2>
        <p className="text-gray-700 mb-4 leading-relaxed">
          We specialize in the import and export of exclusively premium Ceylon
          teas globally. Our selection spans black, green, white teas, in both
          flavored and non-flavored varieties. We offer our teas in bulk,
          blended, and attractively packaged under our premium branding. Our
          teas are known for their unique flavor, aroma, and color, exclusive to
          our brand, encapsulating our commitment to superior quality and
          distinction.
          <br />
          <br />
          We are proud to present a variety of exceptional Ceylon black teas,
          guaranteed to satisfy your customers’ discerning tastes. Adhering to
          the original orthodox manufacturing process, our teas are high grown
          above 3800ft to promise superior quality, unmatched flavor,
          captivating aroma, and vibrant color.
          <br />
          <br />
          Whether you wish to stock traditional black teas or feature unique
          blends that differentiate your offerings, Trafford Ceylon caters to
          every taste and preference. Our teas are carefully selected and
          expertly crafted, delivering an unrivaled level of quality, flavor,
          aroma, and color. This ensures that your customers will consistently
          enjoy an outstanding tea experience.
          <br />
          <br />
          At Trafford Ceylon, we hold a strong commitment to ethical sourcing.
          Our teas are responsibly procured through a fair trade farmer supply
          chain, ensuring that our selections are not just delightfully
          flavorful, but also sustainably grown and harvested.
          <br />
          <br />
          Additionally, the Ceylon tea industry, our source of supply, is a
          well-regulated sector with a unionized workforce under a collective
          labor agreement. This framework ensures the fair treatment and safety
          of tea pickers and workers. Therefore, when you choose our Ceylon
          black tea, you are making a choice that values both the welfare of
          people and the environment.
          <br />
          <br />
          We cordially extend our invitation to wholesalers, distributors,
          brokers, and retailers, as well as hotels, cafes, and restaurants
          wishing to enrich their offerings with our exquisite range of teas. We
          encourage you to reach out to us for a comprehensive understanding of
          our unique products, competitive pricing structures, and the process
          for establishing a rewarding long-term partnership.
        </p>
        <div className="text-center text-gray-800 font-[Times] px-6 md:px-20 py-10">
          <p className="mb-8">
            <strong>
              Act now and elevate your business with our world-class tea
              selection by reaching us at{" "}
            </strong>
            <a
              href="mailto:wholesale@traffordceylon.com"
              className="text-blue-600 underline"
            >
              wholesale@traffordceylon.com
            </a>
            .
          </p>
          <p>
            We sincerely appreciate your interest in our teas and eagerly look
            forward to working with you. Welcome to the Trafford Ceylon
            experience, where superior quality meets exceptional taste.
          </p>
        </div>
      </div>
    </section>
  );
}
