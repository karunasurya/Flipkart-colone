import React from 'react'
import './BannerCarousel.css'
import Slider from 'react-slick'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";



const BannerCarousel = ({ Data }) => {

    const settings = {
        dots: false,
        infinite: true,
        speed: 1000,
        slidesToShow: 2,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 3000,

    }

    return (
        <div className='BannerCarousel'>
            <Slider {...settings} >
                {Data.map((url, index) => (
                    <div className='BannerCarousel-img' key={index}>
                        <img src={url} />
                    </div>
                ))}
            </Slider>
        </div>
    )
}

export default BannerCarousel