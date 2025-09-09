import React, { useState } from 'react'
import './Cart.css'
import { removeCart } from '../../slice/Cartslice'
import { useDispatch, useSelector } from 'react-redux'

const Cart = () => {

  const [active,setActive] = useState(1)
  const dispatch = useDispatch()

  const cartitems = useSelector((state)=>state.cartData.cart)

  const users = useSelector((state)=>state.loginData.user)

  console.log(cartitems)

  const removeFromCart=(id)=>{
     dispatch(removeCart(id))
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
              cartitems.map((item,index)=>(
                <div key={index} className='Cart-item'>
                  <div className='Cart-item-left'>
                    <img src={item.image}/>
                  </div>
                  <div className='Cart-item-right'>
                      <h3>{item.name}</h3>
                      <p>
                        {item.title} , <br/>{item.description}
                      </p>
                      <p>
                        {item.price}₹
                      </p>
                      <button className='Cart-item-button' onClick={()=>removeFromCart(item.id)}>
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