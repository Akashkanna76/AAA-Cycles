import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/bundle';
import { Autoplay } from "swiper/modules";
import 'swiper/css/pagination';



const Carousal = () => {
  return (
    <div className='flex justify-center '>
        <Swiper
          modules={[Autoplay]}
          spaceBetween={0}
          slidesPerView={1}
          loop={true}
          autoplay={{
            delay: 1000,
            disableOnInt__eraction: false,            
          }}
        >
      <SwiperSlide>        <img src="https://placehold.co/1300x500" alt="" />      </SwiperSlide>
      <SwiperSlide>        <img src="https://placehold.co/1300x500" alt="" />      </SwiperSlide>
      <SwiperSlide>        <img src="https://placehold.co/1300x500" alt="" />      </SwiperSlide>
      <SwiperSlide>        <img src="https://placehold.co/1300x500" alt="" />      </SwiperSlide>
    </Swiper>
    </div>
  )
}

export default Carousal