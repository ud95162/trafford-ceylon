'use client';
import Image from 'next/image';

const offers = [
  {
    title: 'Variety Of Teas',
    description: 'We offer black, green and herbal teas in flavored and non-flavored, bulk and packaged options',
    image: '/offer1.png',
  },
  {
    title: 'Custom Blending',
    description: 'We create authentic tea blends according to a your specification',
    image: '/offer2.png',
  },
  {
    title: 'Private Labeling',
    description: 'We produce customized packaged design and branding that reflect your unique identity',
    image: '/offer3.png',
  },
];

export default function OfferSection() {
  return (
    <section className="bg-white lg:py-4 px-4 sm:px-6 lg:px-8 font-[Times]">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-4xl sm:text-5xl lg:text-5xl font-bold text-[#3A6802] mb-14">
          What We Offer?
        </h2>

        {/* Cards Grid */}
        <div className="px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          {offers.map((offer, index) => (
            <div key={index} className="flex flex-col items-center text-center">
              <div className="w-full aspect-[4/3] relative rounded-lg overflow-hidden shadow-md mb-4">
                <Image
                  src={offer.image}
                  alt={offer.title}
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="text-[#3A6802] font-bold text-xl mb-2">{offer.title}</h3>
              <p className="text-gray-700 text-md sm:text-[19px] max-w-xs ">{offer.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
