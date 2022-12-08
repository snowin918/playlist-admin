import React from 'react'
import { Pagination } from 'swiper';
import { Swiper, SwiperSlide } from 'swiper/react';
import "swiper/css";
import "swiper/css/pagination";
import customersReviews from '../../json/landingPage/customerReviews.json'

const LandingPageCustomersSection = () => {

  return (
    <section className='bg-[#152A4E]'>
      <div className='w-4/5 mx-auto pt-20 pb-24'>
        <h2 className='font-bold text-4xl md:text-[65px] text-[#E3EBFA] leading-[60px] md:leading-[120px] mb-20'>
          What customers are saying
        </h2>
        
        <div className="swiper-container relative">
          <Swiper
            modules={[Pagination]}
            slidesPerView={1}
            pagination={{
                clickable: true,
            }}
          >
            {customersReviews.map((data, i) => {
              return (
                <SwiperSlide key={i}>
                  <div>
                    <img src={data.imgSrc} width={141} height={141} className='rounded-full' />

                    <p className='w-5/6 text-[#E3EBFA] font-medium text-sm md:text-3xl mb-20 md:mb-32 mt-[72px] leading-10 md:leading-[64px]'>
                      {data.review}
                    </p>
                    <p className='text-[#E3EBFA] mb-5 md:mb-0 text-base md:text-4xl text-right'>-{data.name}</p>
                  </div>
                </SwiperSlide>
              )
            })}
          </Swiper>
        </div>
      </div>
    </section>
  )
}

export default LandingPageCustomersSection