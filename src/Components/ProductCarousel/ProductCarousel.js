import React, { useState,useEffect } from 'react'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from 'react-slick';
import './ProductCarousel.css'
// import Data from '../../data';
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

  const [itemBanner,setItemBanner] = useState([])

  const [loading,setLoading] = useState(true)
 
  
    useEffect(()=>{
            fetch('https://fakestoreapi.com/products')
            .then((res)=>res.json())
            .then((data)=>{
              setItemBanner(data)
             setLoading(false)
    })

           
  
    },[])

  return (
    <div className='CatagoryCarousel'>

      <div className='CatagoryCarousel-left'
        style={{ background: `url(${Bgimg})  ` }}
      >

        <p className='CatagoryCarousel-title'>
          {Title}
        </p>
        <button className='CatagoryCarousel-btn'>View All</button>

      </div>

      <div className='CategoryCarousel-right'>{loading ? (
          // Loading Spinner
          <div className="flex justify-center items-center h-60">
            <div className="w-12 h-12 border-4 border-blue-500 border-dashed rounded-full animate-spin"></div>
          </div>
        ) :(

        <Slider {...settings} nextArrow={<Next />} prevArrow={<Prev />}>
          {itemBanner.map((item, index) => (
            <Link key={index} to={"/Products"}  >
              <CategoryBanner
                img={item.image}
                title={item.title}
                price={item.price}
                category={item.category}
              />
            </Link>
          ))}
        </Slider>
        )
      }
      </div>

    </div>
  )
}

export default ProductCarousel