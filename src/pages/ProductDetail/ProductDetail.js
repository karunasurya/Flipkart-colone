import React, { useEffect, useState } from 'react'
import './ProductDetail.css'
import { useParams } from 'react-router-dom'
import { FaShoppingCart } from 'react-icons/fa'
import { AiFillThunderbolt, AiFillStar } from 'react-icons/ai'
import { useDispatch } from 'react-redux'
import { addUser } from '../../slice/Cartslice'


const ProductDetail = () => {
  const [data, setData] = useState({})

  const dispatch = useDispatch()

  // let  ProductData = []   

  const { id } = useParams()

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(((res) => res.json()))
      .then((Products) => {
        const Ptoduct = Products.find((item) => {
          return item.id.toString() === id
        })
        setData(Ptoduct)
      })
  }, [id])

  console.log(data)

   function addToCart(){
    dispatch(addUser(data))
  }


  return (

    <div className='ProductDetail'>
      <div className='ProductDetail-left'>

        <div className='otherimgs'>
          <img src={data.image} alt='' className='proimg' height={280} />
          <img src={data.image} alt='' className='proimg' height={280} />
          <img src={data.image} alt='' className='proimg' height={280} />
          <img src={data.image} alt='' className='proimg' height={280} />
        </div>
        <div className='ProductDetail-img'>
          <img src={data.image} alt='' className='proim' height={280} />
          <div className='ProductDetail-btns'>

            <button className='ProductDetail-btn' onClick={addToCart}>
              <FaShoppingCart /> Add to Cart
            </button>

            <button className='ProductDetail-btn'>
              <AiFillThunderbolt /> Buy Now
            </button>

          </div>
        </div>

      </div>
      <div className='ProductDetail-right'>
        <p className='ProductName'>{data.category}</p>
        <div className='ratingsreviews'>
          <div className='stars'>
            Rating : {data.rating?.rate} <AiFillStar />
          </div>

          <div className='ratings'>
            {data.rating?.rate} Ratings and {data.rating?.count} Reviews
          </div>
        </div>
        <p className='Price'>{data.price}</p>
        <p className='Packfee'> + ₹50 Secured Pakking fees </p>
        <p className='availableoff'> Available offers</p>
        <div className='offers'>
          <img className='offers-img' src="https://png.cleanpng.com/downloadpng/9459c6b0d36ba10e9dca8f2e8ead0773/L3HoiHF7lQowOGY8Tac9NkmzdIW4hsk6Omg1eqo9ZEm6QYXrUMQ4PGQziNDw.png" height={20} />
          <b>Bank offer</b> 5% Cashback on Flipkart Axis Bank CardT6C

        </div>

        <div className='offers'>
          <img className='offers-img' src="https://png.cleanpng.com/downloadpng/9459c6b0d36ba10e9dca8f2e8ead0773/L3HoiHF7lQowOGY8Tac9NkmzdIW4hsk6Omg1eqo9ZEm6QYXrUMQ4PGQziNDw.png" height={20} />
          <b>Partner offer</b> Parchese now & get a suprise cashback coupen for january / February 2023 Know More

        </div>
        <div className='offers'>
          <img className='offers-img' src="https://png.cleanpng.com/downloadpng/9459c6b0d36ba10e9dca8f2e8ead0773/L3HoiHF7lQowOGY8Tac9NkmzdIW4hsk6Omg1eqo9ZEm6QYXrUMQ4PGQziNDw.png" height={20} />
          <b>Partner offer</b> Sign uup for Flipkart pay Later and get Flipkart Gift Card worth up to  ₹500* know more

        </div>

        <div className='offers'>
          <img className='offers-img' src="https://png.cleanpng.com/downloadpng/9459c6b0d36ba10e9dca8f2e8ead0773/L3HoiHF7lQowOGY8Tac9NkmzdIW4hsk6Omg1eqo9ZEm6QYXrUMQ4PGQziNDw.png" height={20} />
          <b>EMI starting </b> From ₹832/month View Plans

        </div>

        <div className='description'>

          <div className='colors'>
            <p className='color'> Color</p>
            <div className='colorimgs'>
              <img src={data.image} alt='' height={150}   className='colorimg'/>
              <img src={data.image} alt='' height={150}  className='colorimg' />
              <img src={data.image} alt=''  height={150}  className='colorimg'/>
              <img src={data.image} alt=''  height={150}   className='colorimg'/>


            </div>
          </div>
          <div className='highlights'>
            <p className='highlights-title'>Highlights</p>
            <ul>
              <li className='highlights-item'>{data.description}</li>
              <li className='highlights-item'>{data.title}</li>
              <li className='highlights-item'>Price : ₹{data.price}</li>
              <li className='highlights-item'>Product Type : {data.category}</li>
              

            </ul>
          </div>
        </div>

        <div className='RatingsAndReviews'>
          <p className='RatingsAndReviews-title'> Ratings & Reviews</p>
          <div className='RatingsAndReviews-container'>
            <div className='RatingsAndReviews-stars'>
              <p className='RatingsAndReviews-reviews'>
                {data.ratind?.rate} <AiFillStar/>
              </p>
              <p className='RatingsAndReviews-ratings'>
                {data.rating?.rate} Ratings & {data.rating?.count} Reviews
              </p>
            </div>
            <ul className='RatingsAndReviews-charts'>
              
              <li>
                <p className='star'> 5</p>
                <div className='bar'>
                <div className='inner' style={{width:'100%'}}></div>
                </div>
              </li>
              <li>
                <p className='star'> 4</p>
                <div className='bar'>
                <div className='inner' style={{width:'80%'}}></div>
                </div>
              </li>

              <li>
                <p className='star'> 3</p>
                <div className='bar'>
                <div className='inner' style={{width:'50%'}}></div>
                </div>
              </li>

              <li>
                <p className='star'> 2</p>
                <div className='bar'>
                <div className='inner' style={{width:'35%'}}></div>
                </div>
              </li>

              <li>
                <p className='star'> 1</p>
                <div className='bar'>
                <div className='inner' style={{width:'20%'}}></div>
                </div>
              </li>

            </ul>
            </div> 

        </div>

      </div>
    </div>
  )
}

export default ProductDetail