"use client";
import Image from "next/image";
import Link from "next/link";

export default function HealthReadMore() {
  return (
    <>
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
                HEALTH BENEFITS OF CEYLON BLACK TEA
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
              src="/honeyTea.png" // Replace with your right image
              alt="Tea Product"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>
      <section className="px-6 md:px-16 lg:px-32 py-10  font-[Times] text-justify">
        <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-[#3A6802] mb-6 mt-8 text-center ">
          Ceylon Black Tea: A Taste Of Tradition
        </h2>
        <p className="text-gray-700 mb-8 leading-relaxed">
          Ceylon Black Tea, cherished globally for its consistent quality, hails
          from the lush highlands of Sri Lanka, formerly known as Ceylon.
          Renowned for its distinct flavor, aroma, and strength, Ceylon Black
          Tea is meticulously hand-plucked, encompassing only the bud and the
          two leaves immediately below it. This artful harvest is then withered,
          fermented, and dried in state-of-the-art factories, where hundreds of
          chemical constituents in the leaves undergo complex transformations to
          yield the unique chemical compounds found predominantly in tea.
        </p>

        <p className="text-gray-700 mb-8 leading-relaxed">
          The result of this intricate process is the captivating color, taste,
          and flavor that characterize Ceylon Black Tea. High-grown black tea
          offers a honey golden liquor, light in taste, while low-grown tea
          provides a stronger flavor with burgundy brown liquor. Four main
          regions in Sri Lanka, each with its unique climatic conditions,
          contribute to the diverse taste, quality, and flavor profiles of this
          revered beverage.
        </p>

        <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-[#3A6802] mb-8  mt-12 text-center">
          Brewing The Perfect Cup Of Ceylon Black Tea
        </h2>
        <p className="text-gray-700 mb-8 leading-relaxed">
          For an ideal brew, start with fresh cold water, brought to a rolling
          boil. Pour this over a single tea bag or a teaspoon of black tea
          leaves in a teacup. Allow the tea to steep for 3–4 minutes, or until
          it reaches your preferred strength. Discard the tea bag or strain the
          leaves, and customize your tea with sugar or milk to taste.
        </p>

        <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-[#3A6802] mb-8  mt-12 text-center">
          The Stimulating Effect Of Caffeine In Ceylon Black Tea
        </h2>
        <p className="text-gray-700 mb-4 leading-relaxed">
          Among teas, black tea boasts a higher caffeine content, stimulating
          alertness and promoting wakefulness. Letting the tea steep longer can
          increase both the caffeine content and flavor intensity. An 8 oz. cup
          of brewed black tea contains approximately 28mg of caffeine, making it
          a healthier alternative to coffee.
        </p>

         <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-[#3A6802] mb-8  mt-12 text-center">
          Embrace A Healthier Lifestyle With Ceylon Black Tea
        </h2>
        <p className="text-gray-700 mb-4 leading-relaxed">
           Ceylon Black Tea is not just a beverage—it’s a wellness routine. Packed with antioxidants, it fortifies your immune system, helping you ward off diseases and infections, and enabling your body to combat harmful viruses and bacteria effectively.
            <br /><br />
            The antioxidants in black tea also enhance heart health by reducing bad cholesterol and blood pressure levels. The tea’s potassium content aids in relaxing arterial pressure, contributing to blood pressure stabilization.
            <br /><br />
            Incorporating Ceylon Black Tea into your daily routine can help maintain steady blood sugar levels, preventing potential adverse effects.
            <br /><br />
            For those seeking a guilt-free indulgence, Ceylon Black Tea is a zero-calorie delight. It can accelerate metabolism, preventing fats and carbohydrates from accumulating in the body, and consequently, aiding in weight loss. Its diuretic properties suggest that black tea could be a potential partner in your journey towards a flatter stomach.
            <br /><br />
            The caffeine content in black tea, paired with an amino acid called L-theanine, which has calming effects, can boost your energy and focus, keeping you active and fit throughout the day.
            <br /><br />
            While regular tea consumption doesn’t guarantee cancer prevention, black tea has been associated with reduced risks of certain types of cancers, including those of the colon, ovary, breast, prostate, and lung.
            <br /><br />
            Next to water, black tea is among the most consumed beverages worldwide. Elevate your tea drinking experience with Ceylon Black Tea and immerse yourself in its rich tradition, incredible taste, and potential health benefits.

        </p>
      </section>
    </>
  );
}
