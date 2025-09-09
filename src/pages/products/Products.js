import React, { useEffect, useState } from 'react'
import './Products.css'
// import ProductsData from '../../ProductsData'
import {  Link } from 'react-router-dom'
import ProductDetailCard from '../../Components/ProductDetailCard/ProductDetailCard'


const Products = () => {
  const [product,setProduct] = useState([])

let  ProductData = "https://fakestoreapi.com/products"

  useEffect(()=>{
     fetch(ProductData)
    .then(res => res.json())
    .then(data=> setProduct(data))
   
  },[])

  return (
    <div className='Products'>
      <div className='Products-filter'>
        <p className='filter-head'> Filters</p>
        <div className='category'>
          <p className='filter-categoryHead'>Categories</p>
          <div className='filter-category'> mobiles </div>
        </div>
        <div className='price'>
          <p className='priceHead'> Price</p>
          <input type='range' name='' id='' className='pricerange' />
          <div className='price-input'>
            <input value={0} className='pricebox' /> <p>to</p>
            <input value={50000} className='pricebox' />
          </div>
        </div>

        <div className='brand'>
          <p>Brand</p>
        </div>
      </div>
      <div className='Products-items'>
        <p className='totel-result'>
          Showing 1-{product.length} of {product.length} results
        </p>
          <div className='sortby'>
        <p>Sort By</p>
        <ul className='sortitems'>
          <li className='sortitem'>Relevence</li>
          <li className='sortitem'>Popularity</li>
          <li className='sortitem'>Price - Low to High</li>
          <li className='sortitem'>Price - High to Low</li>
          <li className='sortitem'>Newest First</li>
        </ul>
      </div>

      
    
   <div>
    { product.map((item,index)=>(
      <Link key={index} to={`/ProductDetail/${item.id}`}>

        <ProductDetailCard Data={item}/>
      
      </Link>
    ))}
   </div>

    </div>
    </div>

  )
}

export default Products