'use client';
import Image from 'next/image';
import Link from 'next/link';

const inquiries = [
  {
    image: '/inquire1.png',
    text: 'Ceylon Tea Has Been Known As The Finest Tea Around The World',
  },
  {
    image: '/inquire2.png',
    text: 'Explore Rich Tradition Of Ceylon Tea Culture',
    hasButton: true, // this one gets the button
  },
  {
    image: '/inquire3.png',
    text: 'Savor The Rich Taste And Aroma Of Our Premium Ceylon Teas.',
  },
];

export default function InquireSection() {
  return (
    <section className="bg-white py-16 px-4 sm:px-6 lg:px-8 font-[Times]">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl sm:text-5xl lg:text-5xl  font-bold text-[#3A6802] mb-12">
          Make an Inquire
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-8">
          {inquiries.map((item, index) => (
            <div key={index} className="flex flex-col items-center">
              <div className="w-full aspect-[4/3] relative rounded-md overflow-hidden mb-4">
                <Image
                  src={item.image}
                  alt="Inquire"
                  fill
                  className="object-cover"
                />
              </div>
              <p className="text-gray-800 text-lg sm:text-[19px] max-w-xs text-center md:pb-8">
                {item.text}
              </p>

              {/* Only show this button on medium+ screens, centered below middle card */}
              {item.hasButton && (
                <div className="mt-4 hidden md:block ">
                  <Link href="/inquiry">
                    <button className="bg-[#3A6802] text-white text-lg px-6 py-2 rounded-full hover:bg-[#305904] transition">
                      Make An Inquiry
                    </button>
                  </Link>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Button for mobile - shown after all cards */}
        <div className="mt-8  md:hidden">
          <Link href="/inquiry">
            <button className="bg-[#3A6802] text-white text-md px-6 py-3 rounded-full hover:bg-[#305904] transition">
              Make An Inquiry
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}
