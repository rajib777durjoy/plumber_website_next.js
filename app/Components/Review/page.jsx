'use client'
import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';

// Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

// Modules
import { Autoplay, Pagination, Navigation } from 'swiper/modules';

const reviews = [
  {
    name: "Kimberly E.",
    location: "Charlotte, NC",
    review:
      "Excellent Price! Was able to do same day service! Highly recommend!",
    rating: 5,
  },
  {
    name: "Staci C.",
    location: "Raleigh, NC",
    review:
      "We called USA Plumbing and they immediately came to help us out. The service was quick, pricing was reasonable and all around enjoyed their technicians. Great job. Will use them again.",
    rating: 5,
  },
  {
    name: "Amy A.",
    location: "Columbia, SC",
    review:
      "Jonah got the job done and was professional. I could tell he takes pride in his work, thats hard to find these days. Cost was reasonable. Will use USA plumbing again.",
    rating: 5,
  },
  {
    name: "Amy T.",
    location: "Charleston, SC",
    review:     
`USA Plumbing is definitely my go to for plumbing needs. I have used them twice now, and will again if needed. They are very friendly (from answering the call to the techs sent out) and they do excellent work! We live 4 hours away and cannot always be there when work is needed, so they have done a great job keeping us informed of what needs to be done and when the work is completed. I recommend USA Plumbing for anyone needing a plumber.`,
    rating: 5,
  },
  {
    name: "Jennie I.",
    location: "Raleigh, NC",
    review:     
`I have used USA Plumbing a couple times. Each time I have been very pleased with their work and professionalism. I highly recommend them.`,
    rating: 5,
  },
  {
    name: "Otis M.",
    location: "Charlotte, NC",
    review:     
`Outstanding service!!! Call on Monday with a problem. They handled it the same day. The tech was great explained the repair and left zero mess. Even updated us on his arrival time. They are down in our book.`,
    rating: 5,
  },
];

const ReviewPage = () => {
  return (
    <div id='reviews' className="w-full py-16 bg-gray-100">
      
      {/* TITLE */}
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
          What Our Customers Say
        </h2>
        <p className="text-gray-500 mt-2">
          Real reviews from satisfied customers
        </p>
      </div>

      {/* SWIPER */}
      <div className="w-[90%] md:w-[70%] mx-auto">
        <Swiper
          spaceBetween={30}
          centeredSlides={true}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          pagination={{ clickable: true }}
          navigation={true}
          modules={[Autoplay, Pagination, Navigation]}
        >
          {reviews.map((item, index) => (
            <SwiperSlide key={index}>
              
              <div className="bg-white  shadow-xl p-6 md:p-10 text-center">
                
                {/* Avatar */}
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-blue-500 text-white flex items-center justify-center text-xl font-bold">
                  {item.name.charAt(0)}
                </div>

                {/* Review Text */}
                <p className="text-gray-600 italic mb-4">
                  “{item.review}”
                </p>

                {/* Rating */}
                <div className="mb-3">
                  {"⭐".repeat(item.rating)}
                </div>

                {/* Name */}
                <h3 className="font-semibold text-lg text-gray-800">
                  {item.name}
                </h3>

                {/* Location */}
                <p className="text-sm text-gray-500">
                  {item.location}
                </p>

              </div>

            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default ReviewPage;