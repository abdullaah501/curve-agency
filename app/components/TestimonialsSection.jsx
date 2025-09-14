"use client";

import Slider from "react-slick";
import TestimonialsCard from "./TestimonialsCard";

export default function TestimonialsSection({ data = [] }) {

  const settings = {
    // dots: true,
    infinite: true,
    speed: 500,
    autoplay: true,
    autoplaySpeed: 3000,
    slidesToShow: 4,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
    pauseOnHover: true,
    arrows: false,
  };
  
  return (
    <div className="mt-32 px-1 " id="testimonials">
      <div className="text-center relative z-10 text-white selection:bg-lightYellow selection:text-gray-800">
        <p className="text-3xl font-bold">آراء بعض عملائنا</p>
        <h2 className="text-3xl scale-[2] z-[-1] absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-gray-700/25">
          آراء بعض عملائنا
        </h2>
      </div>

            {
                <div className="mt-16">
                <Slider {...settings}>

                {
                  data?.length > 0 ? (
                    data.map((item, i) => (
                      <TestimonialsCard key={item.id} data={item} i={i} />
                    ))
                  ) : (
                    <p className="text-center font-bold text-lg">No comments yet</p>
                  )
                }

                </Slider>
              </div>
            }
    </div>
  );
}
