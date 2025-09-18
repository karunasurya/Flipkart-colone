import React, { useEffect, useState } from 'react'
import './Navebar.css'
import { Link, useNavigate } from 'react-router-dom'
import { IoSearch } from 'react-icons/io5'
import { MdKeyboardArrowDown } from 'react-icons/md'
import { FaShoppingCart } from 'react-icons/fa'
import LoginModel from '../Loginmodel/LoginModel'
import { useDispatch, useSelector } from 'react-redux'
import supabase from '../../supabase'
import { deleteuser } from '../../slice/Slice'


const Navebar = () => {
const [isOpen,setIsOpen] = useState(false)

// search bar details for search item

const [searchitem,setSearchitem ] = useState('')

const navigate = useNavigate()
console.log(searchitem)

const searchProduct= (e)=>{
   const value =  e.target.value
   setSearchitem(value)


    if(value.trim()===''){
        navigate('/Products')
    }
  
    else{navigate (`/search?query=${searchitem}`)}

}


const user = useSelector((state)=>state.loginData.user)
const dispatch = useDispatch()

console.log(user)

useEffect(()=>{
      if(user){
        setIsOpen(false)
      }
},[user])

const signOut = async ()=>{

    const {error} = await supabase.auth.signOut()

    if(!error){
        dispatch(deleteuser());
    }

}

    return (
        <>
            <div className='navebar-container'>
                <div className='navebar'>
                    <Link to={'/'} style={{ textDecoration: 'none' }}>
                        <img className='navebar-logo' src="https://static-assets-web.flixcart.com/fk-p-linchpin-web/fk-cp-zion/img/flipkart-plus_8d85f4.png" alt='Flipkart Log' />
                    </Link>


                    <div className='navebar-search'>
                        <input type='text' placeholder='Search for Products' className='navebar-searchbox' value={searchitem} onChange={searchProduct} />
                        <button className=' navebar-searchbtn' onClick={searchProduct} >  <IoSearch />  </button>

                        {user ?( 
                        <button className='navebar-loginbtn' onClick={signOut}>Logout</button> ): <button className='navebar-loginbtn' onClick={()=>setIsOpen(true)}> Login </button>}
                       
              
                    </div>
                    <div className='navebar-bcs'>
                        <h3> Became a Seller</h3>
                    </div>

                    <div className='nave-more'>
                        <h3>  More <i className='more-down'> <MdKeyboardArrowDown />  </i>  </h3>
                    </div>

                    <div className='navebar-cart'>
                        <div className='cart-icon'> 
                            <FaShoppingCart /> 
                            </div>
                            <Link to={'/Cart'} className='Cart' style={{ textDecoration: 'none' }}>Cart</Link>
                    </div>
                         
                       <div>
                        <h3 >{user ?.email.slice(0,15)}</h3>
                        </div>
                </div>
                <LoginModel isOpen={isOpen} setIsOpen={setIsOpen} />
            </div>

        </>
    )
}

export default Navebar