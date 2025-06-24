"use client";
import Image from "next/image";
import { useState, useEffect } from "react";

// Types matching the API response structure
interface ReviewData {
  id: number;
  source: string;
  supplier: string;
  reviewer_name: string;
  reviewer_picture_url: string;
  rating: number;
  text: string;
  text_html: string;
  url: string;
  title: string;
  language: string;
  published_at: number;
  images: string[];
  response: null | string;
}

interface ReviewsApiResponse {
  status: string;
  result: {
    data: ReviewData[];
  };
}

interface SourceData {
  uri: string;
  supplier: string;
  rating: number;
  reviews_number: number;
  profile_state: [string, number];
  meta: {
    name: string;
    star_ratings: {
      star_5: number | null;
      star_4: number | null;
      star_3: number | null;
      star_2: number | null;
      star_1: number | null;
    };
    ratings_count: number;
    profile_logo_url: string;
    profile_description: string;
    profile_category: string;
    company_data: {
      company_domain: string;
      company_url: string;
    };
    product_data: {
      brand: string;
    };
  };
}

interface SourcesApiResponse {
  status: string;
  result: {
    data: SourceData[];
  };
}

export default function TestimonialSection() {
  const [reviews, setReviews] = useState<ReviewData[]>([]);
  const [sourceData, setSourceData] = useState<SourceData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Function to format Unix timestamp to readable date
  const formatDate = (timestamp: number): string => {
    return new Date(timestamp * 1000).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  // Function to calculate average rating
  const getDisplayRating = (): { rating: number; count: number } => {
    if (sourceData) {
      return {
        rating: sourceData.rating,
        count: sourceData.reviews_number
      };
    }
    // Fallback to calculated rating from reviews
    if (reviews.length === 0) return { rating: 0, count: 0 };
    const sum = reviews.reduce((acc, review) => acc + review.rating, 0);
    return {
      rating: Number((sum / reviews.length).toFixed(1)),
      count: reviews.length
    };
  };

  // Function to render star rating
  const renderStars = (rating: number, size: number = 16) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
          <Image
              key={`full-${i}`}
              src="/filledYellowStar.png"
              alt="Star"
              width={size}
              height={size}
          />
      );
    }

    if (hasHalfStar) {
      stars.push(
          <Image
              key="half"
              src="/filledYellowStar.png"
              alt="Half Star"
              width={size}
              height={size}
          />
      );
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
          <Image
              key={`empty-${i}`}
              src="/notfilledStar.png"
              alt="Empty Star"
              width={size}
              height={size}
          />
      );
    }

    return stars;
  };

  // Fetch reviews and source data from APIs
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch both APIs in parallel
        const [reviewsResponse, sourcesResponse] = await Promise.all([
          fetch(
              "https://service-reviews-ultimate.elfsight.com/data/reviews?uris%5B%5D=https%3A%2F%2Fwww.amazon.com%2Fdp%2FB0BKGLXSJD%3Fref%3Dnb_sb_ss_w_as-reorder-t1_k0_1_15%26amp%3D%26crid%3D3NIXZR6523PN6%26amp%3D%26sprefix%3Dtrafford%2Bceylon&filter_content=text_required&min_rating=5&page_length=100&order=date"
          ),
          fetch(
              "https://service-reviews-ultimate.elfsight.com/data/sources?uris%5B%5D=https%3A%2F%2Fwww.amazon.com%2Fdp%2FB0BKGLXSJD%3Fref%3Dnb_sb_ss_w_as-reorder-t1_k0_1_15%26amp%3D%26crid%3D3NIXZR6523PN6%26amp%3D%26sprefix%3Dtrafford%2Bceylon"
          )
        ]);

        // Handle reviews response
        if (reviewsResponse.ok) {
          const reviewsData: ReviewsApiResponse = await reviewsResponse.json();
          if (reviewsData.status === "success" && reviewsData.result?.data) {
            setReviews(reviewsData.result.data.slice(0, 3));
          }
        }

        // Handle sources response
        if (sourcesResponse.ok) {
          const sourcesData: SourcesApiResponse = await sourcesResponse.json();
          if (sourcesData.status === "success" && sourcesData.result?.data?.[0]) {
            setSourceData(sourcesData.result.data[0]);
          }
        }

        // If both APIs fail, use fallback data
        if (!reviewsResponse.ok && !sourcesResponse.ok) {
          throw new Error("Both APIs failed");
        }
      } catch (err) {
        console.error("Error fetching data:", err);
        setError("Failed to load reviews");

        // Fallback to static data if APIs fail
        const fallbackReviews: ReviewData[] = [
          {
            id: 25174301815,
            source: "https://www.amazon.com/dp/B0BKGLXSJD",
            supplier: "amazon",
            reviewer_name: "Patricia Schmidt",
            reviewer_picture_url: "/User1.png",
            rating: 5,
            text: "Trafford tea gave me a boost to start my day and I enjoyed it's rich flavor and great colour. It's a refreshing cup of tea for any time of the day.",
            text_html: "Trafford tea gave me a boost to start my day and I enjoyed it's rich flavor and great colour. It's a refreshing cup of tea for any time of the day.",
            url: "https://www.amazon.com/gp/customer-reviews/R2K6H4UF0FF1K2",
            title: "Trafford English Breakfast tea",
            language: "en",
            published_at: 1695081600,
            images: [],
            response: null,
          },
          {
            id: 25174301824,
            source: "https://www.amazon.com/dp/B0BKGLXSJD",
            supplier: "amazon",
            reviewer_name: "Begimzhan",
            reviewer_picture_url: "/User2.png",
            rating: 5,
            text: "This tea is ideal combination of strong black tea and a gentle citrusy taste, making it one of the best earl grey teas I've tasted. Highly recommended!",
            text_html: "This tea is ideal combination of strong black tea and a gentle citrusy taste, making it one of the best earl grey teas I've tasted. Highly recommended!",
            url: "https://www.amazon.com/gp/customer-reviews/R93YHJ4AST5P8",
            title: "Amazing tea",
            language: "en",
            published_at: 1691625600,
            images: [],
            response: null,
          },
          {
            id: 25174301871,
            source: "https://www.amazon.com/dp/B0BKGLXSJD",
            supplier: "amazon",
            reviewer_name: "Sean & Kate",
            reviewer_picture_url: "/User3.png",
            rating: 5,
            text: "I am an avid fan of teas and was excited to try this one. My husband and I are both surprised with how delightful this tea was. No bitter taste, super smooth and tasty. I put a slight hint of honey, but I feel like it would still taste good without it. Highly recommend!",
            text_html: "I am an avid fan of teas and was excited to try this one. My husband and I are both surprised with how delightful this tea was. No bitter taste, super smooth and tasty. I put a slight hint of honey, but I feel like it would still taste good without it. Highly recommend!",
            url: "https://www.amazon.com/gp/customer-reviews/R3R0KYJKNTFYOX",
            title: "Great Flavor!",
            language: "en",
            published_at: 1680220800,
            images: [],
            response: null,
          },
        ];
        setReviews(fallbackReviews);

        // Fallback source data
        setSourceData({
          uri: "https://www.amazon.com/dp/B0BKGLXSJD",
          supplier: "amazon",
          rating: 3.9,
          reviews_number: 25,
          profile_state: ["complete", 0],
          meta: {
            name: "Trafford Single-Origin Ceylon English Breakfast Black Tea",
            star_ratings: {
              star_5: null,
              star_4: null,
              star_3: null,
              star_2: null,
              star_1: null
            },
            ratings_count: 25,
            profile_logo_url: "",
            profile_description: "",
            profile_category: "Grocery & Gourmet Food",
            company_data: {
              company_domain: "https://www.amazon.com",
              company_url: "https://www.amazon.com/dp/B0BKGLXSJD"
            },
            product_data: {
              brand: "T TRAFFORD CEYLON"
            }
          }
        });
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
        <section className="bg-white py-20 sm:px-6 lg:px-8 font-[Times] px-8">
          <div className="max-w-7xl mx-auto text-center">
            <div className="animate-pulse">
              <div className="h-12 bg-gray-200 rounded mb-16 mx-auto max-w-md"></div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                {[...Array(3)].map((_, i) => (
                    <div key={i} className="bg-gray-100 rounded-lg p-6 h-64"></div>
                ))}
              </div>
            </div>
          </div>
        </section>
    );
  }

  if (error && reviews.length === 0) {
    return (
        <section className="bg-white py-20 sm:px-6 lg:px-8 font-[Times] px-8">
          <div className="max-w-7xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#3A6802] mb-16">
              What Our Customers Says
            </h2>
            <p className="text-red-600 mb-8">{error}</p>
          </div>
        </section>
    );
  }

  const { rating: averageRating, count: totalReviews } = getDisplayRating();

  return (
      <section className="bg-white py-20 sm:px-6 lg:px-8 font-[Times] px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#3A6802] mb-16">
            What Our Customers Says
          </h2>

          {/* Amazon Review Summary */}
          <div className="flex flex-col items-center mb-10 gap-1">
            <div className="flex items-center gap-1">
              <Image
                  src="/amazontextLogo.png"
                  alt="Amazon"
                  width={280}
                  height={30}
              />
            </div>
            <div className="flex items-center gap-1 text-sm">
              <span className="font-medium text-gray-700">{averageRating}</span>
              {renderStars(averageRating, 16)}
              <span className="text-gray-500 ml-2">({totalReviews} reviews)</span>
            </div>
          </div>

          {/* Testimonial Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {reviews.map((review) => (
                <div
                    key={review.id}
                    className="bg-white shadow-md rounded-lg p-6 text-left flex flex-col justify-between"
                >
                  {/* Star Row */}
                  <div className="flex gap-1 mb-3">
                    {renderStars(review.rating, 20)}
                  </div>

                  {/* Title */}
                  <h3 className="font-semibold mb-3 text-center text-md sm:text-[20px]">
                    {review.title}
                  </h3>

                  {/* Review Text */}
                  <p className="text-md text-gray-800 mb-6 leading-relaxed text-justify">
                    &quot;{review.text}&quot;
                  </p>

                  {/* Footer */}
                  <div className="flex flex-col gap-1">
                    {/* Line 1: Avatar + Name */}
                    <div className="flex items-center gap-2">
                      <Image
                          src={review.reviewer_picture_url.startsWith('http') ?
                              "/user.png" : review.reviewer_picture_url}
                          alt={review.reviewer_name}
                          width={32}
                          height={32}
                          className="rounded-full"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = "/User1.png";
                          }}
                      />
                      <span className="text-[#E2CB29] text-md font-bold">
                    {review.reviewer_name}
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
                      <span>{formatDate(review.published_at)}</span>
                    </div>
                  </div>
                </div>
            ))}
          </div>
        </div>
      </section>
  );
}