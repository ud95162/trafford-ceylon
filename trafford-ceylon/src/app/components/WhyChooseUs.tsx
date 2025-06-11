'use client';
import Image from 'next/image';

const features = [
  {
    title: 'High Quality Ingredients',
    description:
      'Our teas are single origin and processed with orthodox method. Only high-grown tea leaves above 3800 feet are selected to create distinct flavors that define our brand.',
    icon: '/choose1.png',
  },
  {
    title: 'Health-Conscious',
    description:
      'Our tea bags are made from 100% unbleached, compostable materials. Each bag is equipped with a natural cotton string ensuring every customer enjoys a clean, healthy tea-drinking experience.',
    icon: '/choose2.png',
  },
  {
    title: 'Unique Blends',
    description:
      'Our blends offer a taste experience you won’t find anywhere else. Each blend stands out with its depth of flavor, providing exceptional tea experience.',
    icon: '/choose3.png',
  },
  {
    title: 'Eye-Catching Design',
    description:
      'Our packaging boasts a modern design that stands out on any shelf. The sleek and stylish box also makes it an ideal gift for tea lovers.',
    icon: '/choose4.png',
  },
  {
    title: 'Functional Packaging',
    description:
      'Each tea bag is sealed in high quality aluminum foil to lock the full aroma and flavor. The reclosable feature of our packaging ensures that your tea stays fresh even after multiple uses.',
    icon: '/choose5.png',
  },
  {
    title: 'Sustainability Commitment',
    description:
      'By using compostable materials we are dedicated to reducing our environmental footprint. Our brand stands as a leader in providing an eco-friendly tea option supporting a healthier planet.',
    icon: '/choose6.png',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-white py-20 px-4 sm:px-6 lg:px-8 font-[Times]">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#3A6802] text-center mb-14">
          Why Choose Us?
        </h2>

        <div className="px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white shadow-sm rounded-md p-6 text-center border border-dashed border-gray-200"
            >
              <div className="relative w-50 h-26 mx-auto mb-4">
                <Image
                  src={feature.icon}
                  alt={feature.title}
                  fill
                  className="object-contain"
                />
              </div>
              <h3 className="text-[#3A6802] font-semibold text-md mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-700 text-sm text-justify">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
