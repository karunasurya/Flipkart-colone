import React, { useEffect, useState } from 'react'
import './Cart.css'
import { removeCart } from '../../slice/Cartslice'
import { useDispatch, useSelector } from 'react-redux'
import supabase from '../../supabase'

const Cart = () => {

  const [active,setActive] = useState(0)
  const dispatch = useDispatch()

  const Cartitems = useSelector((state)=>state.cartData.cart)
  
  const users = useSelector((state)=>state.loginData.user)

  // console.log(Cartitems)

  // const removeFromCart=(id)=>{
  //    dispatch(removeCart(id))
  // }

  const [cart,setCart] = useState([])

  console.log(cart)

  // const id = cart.id

//   
    const fetchCart = async () => {
      if(!users)return;
  const { data: cartItems, error } = await supabase
    .from("cart")
    .select("*")
    .eq("user_id", users.id);

  if (error) {
    console.error(error);
  } else {
    setCart(cartItems);
  }
};

useEffect(()=>{

  fetchCart()

},[users])



// 

console.log("cart items",cart)


const removeFromCart = async (id) => {
  
  if (!users) {
    return alert("Please login first!");
  }

  try {
    // 1️⃣ Check if product exists in cart
    const { data:existingCartItem, error: fetchError } = await supabase
      .from("cart")  // ✅ use cart table
      .select("*")
      .eq("user_id", users.id)
      .eq("product_id", id)
      .maybeSingle(); // get one item or null

    if (fetchError) {
      console.error(fetchError);
      return alert("Error fetching cart item");
    }

    if (!existingCartItem) {
      return alert("Item not in cart");
    }
    // const existingCartItem = cartItem[0]

    // 2️⃣ If quantity > 1, decrease by 1
    if (existingCartItem.quantity > 1) {
      const { error: updateError } = await supabase
        .from("cart")
        .update({ quantity: existingCartItem.quantity - 1 })
        .eq("id", existingCartItem.id);

      if (updateError) console.error(updateError);
      else alert("Quantity decreased by 1");
    } else {
      // 3️⃣ Quantity is 1 → remove row completely
      const { error: deleteError } = await supabase
        .from("cart")
        .delete()
        .eq("id", existingCartItem.id);

      if (deleteError) console.error(deleteError);
      else alert("Item removed from cart");
    }

    // 4️⃣ Update Redux or local state if needed
    dispatch(removeCart(id));
    // Also update local state
    setCart(cart.filter(item =>item.product_id !== id));

  } catch (err) {
    console.error("Unexpected error:", err);
    alert("Something went wrong");
  }
}



  return (
    <div className='cart'>
      <div className='Cart-tabs'>
          <p className={`flipkart ${active=== 0 ? 'active' : ''}` } onClick={()=>setActive(0)}>Flipkart</p>

           <p className={`grocery ${ active=== 1 ? 'active' : ''}` } onClick={()=>setActive(1)}>Grocery</p>

      </div>
    {
      users ? (
        <div className='Cart-items'>
          <div className='Cart-container'>
            {
              cart.map((item,index)=>(
                <div key={item.id} className='Cart-item'>
                  <div className='Cart-item-left'>
                    <img src={item.image_url}/>
                  </div>
                  <div className='Cart-item-right'>
                      <h3>{item.title}</h3>
                      <p>
                        {item.description}
                      </p>
                      <p>
                        ₹{item.price}
                      </p>
                      <button className='Cart-item-button' onClick={() => removeFromCart(item.product_id)}>
                        Remove From Cart
                      </button>
                  </div>
                </div>
              ))
            }
          </div>
        </div>

      ):( <div className='Cart-items'>
        <div className='CartitemNull'>
          <img
          alt=''
          className='CartitemNull-img' 
           src='https://static-assets-web.flixcart.com/fk-p-linchpin-web/fk-cp-zion/img/login_img_c4a81e.png' />
           <p className='CartitemNull-title'>Missing Cart items</p>
           <p className='CartitemNull-des'>
            Login to see items you added previously
           </p>
           <button className='CartitemNull-btn'>Login</button>


        </div>
      </div>)
    }
    </div>
  )
}

export default Cart