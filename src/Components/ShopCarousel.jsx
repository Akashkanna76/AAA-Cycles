import React from 'react'
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";

const ShopCarousel = () => {
  const images = [
    "../assets/WhatsApp Image 2025-08-19 at 15.15.51_bdfdd8da.jpg",
    "../assets/WhatsApp Image 2025-08-19 at 15.49.45_09a517c0.jpg"
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 200,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2500,
    arrows: false
  };

  return (
    <div className="mb-40">
  <div className="w-full sm:w-11/12 md:w-4/5 lg:w-3/4 xl:w-2/3 mx-auto pt-12">
    <Slider {...settings}>
      {images.map((img, index) => (
        <div key={index}>
          <img
            src={img}
            alt={`slide-${index}`}
            className="w-full h-auto max-h-[80vh] sm:max-h-[85vh] md:max-h-[90vh] lg:max-h-[95vh] xl:max-h-[100vh] rounded-2xl shadow-2xl hover:scale-105 transition-transform duration-300 object-contain mx-auto"
          />
        </div>
      ))}
    </Slider>
  </div>
</div>

  );
}

export default ShopCarousel;
