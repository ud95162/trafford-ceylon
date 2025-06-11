"use client";
import Image from "next/image";

const testimonials = [
  {
    name: "Patricia Schmidt",
    avatar: "/User1.png",
    date: "September 19, 2023",
  },
  {
    name: "Begimzhan",
    avatar: "/User2.png",
    date: "August 10, 2023",
  },
  {
    name: "Sean & Kate",
    avatar: "/User3.png",
    date: "March 31, 2023",
  },
];

export default function TestimonialSection() {
  return (
    <section className="bg-white py-20 sm:px-6 lg:px-8 font-[Times] px-8">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#3A6802] mb-16">
          What Our Customers Says
        </h2>

        {/* Amazon Review Summary */}
        
        <div className="flex flex-col items-center mb-10 gap-1 ">
            
          <div className="flex items-center gap-1 ">
            <Image
              src="/amazontextLogo.png"
              alt="Amazon"
              width={280}
              height={30}
            />
          </div>
          <div className="flex items-center gap-1 text-sm">
            <span className="font-medium text-gray-700">3.9</span>
            {[...Array(4)].map((_, i) => (
              <Image
                key={i}
                src="/filledYellowStar.png"
                alt="Star"
                width={16}
                height={16}
              />
            ))}
            <Image src="/notfilledStar.png" alt="Star" width={16} height={16} />
          </div>
          
        </div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="bg-white shadow-md rounded-lg p-6 text-left flex flex-col justify-between"
            >
              {/* Star Row */}
              <div className="flex gap-1 mb-3">
                {[...Array(5)].map((_, j) => (
                  <Image
                    key={j}
                    src="/filledYellowStar.png"
                    alt="Star"
                    width={20}
                    height={20}
                  />
                ))}
              </div>

              {/* Title */}
              <h3 className="font-semibold mb-3 text-center text-md sm:text-[20px] ">
                Trafford English Breakfast tea
              </h3>

              {/* Review */}
              <p className="text-md text-gray-800 mb-6 leading-relaxed text-justify">
                &quot;Trafford tea gave me a boost to start my day and I enjoyed it&apos;s
                rich flavor and great colour. It&apos;s a refreshing cup of tea for
                any time of the day.&quot;
              </p>

              {/* Footer */}
              <div className="flex flex-col gap-1">
                {/* Line 1: Avatar + Name */}
                <div className="flex items-center gap-2">
                  <Image
                    src={t.avatar}
                    alt={t.name}
                    width={32}
                    height={32}
                    className="rounded-full"
                  />
                  <span className="text-[#E2CB29] text-md font-bold">
                    {t.name}
                  </span>
                </div>

                {/* Line 2: Amazon + Date */}
                <div className="flex items-center justify-between text-xs text-gray-500 mt-6">
                  <div className="flex items-center gap-1">
                    <Image
                      src="/amazonLogo.png"
                      alt="Amazon"
                      width={22}
                      height={18}
                    />
                    <span>
                      Posted on{" "}
                      <span className="text-green-700 font-bold">Amazon</span>
                    </span>
                  </div>
                  <span>{t.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
