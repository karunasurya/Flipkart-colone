import React from 'react'
import "./CategoryBanner.css"


const CategoryBanner = ({img,title,price,category}) => {


  return (

    <div className='CategoryBanner'>
        <img src={img} alt='' className='CategoryBanner-img'/>
        <p className='CategoryBanner-title'> {title? (title.length < 25 ? title:title.slice(0,15)+"...") : "no title"}</p>
        <p className='CategoryBanner-ShopNow'> {price} Shop Now!</p>
        <p className='CategoryBanner-Brands'> { category}</p>


    </div>
  )
}

export default CategoryBanner