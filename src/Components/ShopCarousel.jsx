import React from 'react'
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";

const ShopCarousel = () => {
    const images = [
        '../dist/assets/IMG20250726114912.jpg' ,
        '../dist/assets/IMG20250726114843.jpg' 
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
    <div className='mb-40'>
      

 


    <div style={{ width: '60%', margin: '0 auto', paddingTop: '50px' }}>
      <Slider {...settings}>
        {images.map((img, index) => (
          <div key={index}>
            <img src={img} alt={`slide-${index}`} style={{ width: '100%', height: 'auto', borderRadius: '10px' }} />
          </div>
        ))}
      </Slider>
    </div>


    </div>
  )
}

export default ShopCarousel