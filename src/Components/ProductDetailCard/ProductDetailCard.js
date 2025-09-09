import React from 'react'
import "./ProductDetailCard.css"

const ProductDetailCard = ({Data}) => {
  return (
    <div className='ProductDetailCard'>
        <div className='ProductDetailCard-img'>
            <img src={Data.image}  alt={Data.title}/>
        </div>
        <div className='ProductDetailCard-details'>
            <p className='ProductDetailCard-name'>{Data.category}</p>
           <div className='ratingsAndreviews'> 
            <div className='stars'>{Data.rating?.rate}/5  Ratings &  Reviews{Data.rating?.count}</div>

        </div>
        
        <ul className='ProductDetailCard-ProductDetails'>
          <li className='ProductDetailCard-detail'>{Data.description}</li>
          {/* <li className='ProductDetailCard-detail'></li>
          <li className='ProductDetailCard-detail'></li>
          <li className='ProductDetailCard-detail'></li>
           */}
        </ul>
        </div>
        <div className='ProductDetailCard-PriceandDelivery'>
          <div className='pricecontainer'>
            <p className='ProductDetailCard-price'> {Data.price} ₹ Rs </p>

            <img alt='' src='Bannerpics/flipkartassured.png'  height={22}/>

            </div>
            
            <p className='freedel'>Free delivery</p>
            <p className='discount'> 
              Upto <b>17,500 ₹</b> off on Exchange no cost EMI from 23,317/month
            </p>
          
        </div>
    </div>

  ) 
}

export default ProductDetailCard