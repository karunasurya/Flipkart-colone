import React, { useEffect, useState } from 'react'
import './ProductDetail.css'
import { useParams } from 'react-router-dom'
import { FaShoppingCart } from 'react-icons/fa'
import { AiFillThunderbolt, AiFillStar } from 'react-icons/ai'
import { useDispatch, useSelector } from 'react-redux'
import { addUser } from '../../slice/Cartslice'
import supabase from '../../supabase'


const ProductDetail =() => {

  const [data, setData] = useState([])

  const dispatch = useDispatch()



  const  users = useSelector((state)=>state.loginData.user)

  const user = users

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

  console.log("Products from data",data)
  


  const supaProduct = async () => {
  if (!users) {
    return alert("Please login first!");
  }

  if (!data) {
    return alert("Product data is missing!");
  }

  try {
    // Check if this product is already in the user's cart
    const { data: existingCartItem, error: fetchError } = await supabase
      .from("cart")
      .select("*")
      .eq("user_id", users.id)
      .eq("product_id", data.id)
      .maybeSingle(); // returns null if not found

    if (fetchError) {
      console.error("Error fetching cart item:", fetchError);
      return;
    }

    if (existingCartItem) {
      // Product exists → increase quantity
      const { error: updateError } = await supabase
        .from("cart")
        .update({ quantity: existingCartItem.quantity + 1 })
        .eq("id", existingCartItem.id);

      if (updateError) {
        console.error("Error updating quantity:", updateError);
      } else {
        console.log("Quantity updated successfully!");
      }
    } else {
      // Product not in cart → insert new row
      const { error: insertError } = await supabase
        .from("cart")
        .insert([
          {
            user_id: users.id,
            product_id: data.id,
            name: data.title,
            price: data.price,
            description: data.description,
            image_url: data.image,
            quantity: 1,
          },
        ]);

      if (insertError) {
        console.error("Error inserting new cart item:", insertError);
      } else {
        console.log("Product added to cart successfully!");
      }
    }
  } catch (err) {
    console.error("Unexpected error:", err);
  }
};


  // console.log(data)


// useEffect(()=>{
//    function addToCart(){
//     dispatch(addUser(data))
//   }
//   addToCart()
// },[data])
  


  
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

            <button className='ProductDetail-btn' onClick={ supaProduct }>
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
          <img className='offers-img' src="/Bannerpics/b10.png" height={20} />
          <b>Bank offer</b> 5% Cashback on Flipkart Axis Bank CardT6C

        </div>

        <div className='offers'>
          <img className='offers-img' src="/Bannerpics/b10.png" height={20} />
          <b>Partner offer</b> Parchese now & get a suprise cashback coupen for january / February 2023 Know More

        </div>
        <div className='offers'>
          <img className='offers-img'  src="/Bannerpics/b10.png" height={20} />
          <b>Partner offer</b> Sign uup for Flipkart pay Later and get Flipkart Gift Card worth up to  ₹500* know more

        </div>

        <div className='offers'>
          <img className='offers-img' src="/Bannerpics/b10.png" height={20} />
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