"use client";

import Image from "next/image";
import Slider from "react-slick";
import { CiPen } from "react-icons/ci";

export default function BrandsSlider({data = []}) {

  const settings = {
    infinite: true,
    slidesToShow: 5,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 0,
    speed: 1500,
    cssEase: "linear",
    arrows: false,
    pauseOnHover: true,
    responsive: [
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 5,
        },
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 4,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 2,
        },
      },
    ],
  };

  return (
    <div className="pt-10 px-3 mt-10" id="brands">
      <div className="bg-lightYellow max-w-6xl mx-auto rounded-3xl px-4">
        <div className="py-5 relative flex justify-center items-center">
          <span className="absolute top-1/2 left-0 transform -translate-y-1/2 md:w-[40%] w-[23%] h-0.5 bg-darkerGreen" />
          <h2 className="text-center text-sm md:text-base text-darkerGreen flex items-center gap-1 font-semibold">
            <CiPen className="text-xl -rotate-90" />
            1k+ Brands Trust Us
          </h2>
          <span className="absolute top-1/2 right-0 transform -translate-y-1/2 md:w-[40%] w-[23%] h-0.5 bg-darkerGreen" />
        </div>

        <div className="slider-container max-w-6xl mx-auto overflow-hidden pb-5">
          <Slider {...settings}>
            {
              data?.length > 0 ? data.map((brand, index) => (
                <div
                  key={brand.key}
                  title={brand.companyName}
                  className="!flex justify-center items-center !h-full cursor-pointer grayscale transition-all hover:grayscale-0"
                >
                  <Image
                    src={brand.url}
                    alt={`Brand ${index + 1}`}
                    width={100}
                    height={100}
                    className="h-[80px] sm:h-[100px] scale-110 object-contain"
                  />
                </div>
              )) : <p className="text-center font-bold text-lg">No comments yet</p>

            }
          </Slider>
        </div>
      </div>
    </div>
  );
}
