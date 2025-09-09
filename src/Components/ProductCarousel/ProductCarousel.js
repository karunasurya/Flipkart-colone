import React from 'react'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from 'react-slick';
import './ProductCarousel.css'
import Data from '../../data';
import CategoryBanner from '../CategoryBanner/CategoryBanner';
import { Link } from 'react-router-dom';
import { MdOutlineArrowBackIosNew, MdArrowForwardIos } from 'react-icons/md'

const Next = (props) => {

  const { className, onClick } = props
  return (
    <div className={className} onClick={onClick}>
      <MdArrowForwardIos style={{ color: "black", fontSize: 25, fontWeight: 900 }} />

    </div>
  )

}


const Prev = (props) => {
  const { className, onClick } = props

  return (
    <div className={className} onClick={onClick}>
      <MdOutlineArrowBackIosNew style={{ color: "black", fontSize: 25, fontWeight: 900 }} />
    </div>
  )

}

const ProductCarousel = ({ Bgimg, Title, }) => {
  const settings = {
    dots: false,
    speed: 500,
    slidesToShow: 4,
    infinite: false,
    slidesToScroll :1,
    nextArrow : <Next />,
    prevArrow: <Prev />
  }

  return (
    <div className='CatagoryCarousel'>

      <div className='CatagoryCarousel-left'
        style={{ background: `url(${Bgimg}) no-repeat 0px bottom` }}
      >

        <p className='CatagoryCarousel-title'>
          {Title}
        </p>
        <button className='CatagoryCarousel-btn'>View All</button>

      </div>

      <div className='CategoryCarousel-right'>

        <Slider {...settings} nextArrow={<Next />} prevArrow={<Prev />}>
          {Data.products.map((item, index) => (
            <Link key={index} to={"/Products"}  >
              <CategoryBanner
                img={item.img}
                title={item.title}
                price={item.price}
                category={item.category}
              />
            </Link>
          ))}
        </Slider>

      </div>

    </div>
  )
}

export default ProductCarousel