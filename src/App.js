
import React, { useEffect } from 'react'
import './App.css'
import Home from './pages/home/Home'
import ProductDetail from './pages/ProductDetail/ProductDetail'
import Products from './pages/products/Products'
import Cart from './pages/Cart/Cart'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navebar from './Components/Navebar/Navebar'
import { useDispatch } from 'react-redux'
import supabase from './supabase'
import { setUser } from './slice/Slice'


const App = () => {
const dispatch = useDispatch()

const getuser = async ()=>{
  const {data,error} = await supabase.auth.getSession()

  if(data.session){
        dispatch(setUser(data.session.user))
  }
}

 useEffect(()=>{
  getuser()
},[])

  return (
    <div>

      <BrowserRouter>
      <Navebar />

        <Routes>
         <Route path='/' element={<Home />} />
         <Route path='/Products' element={<Products />} />
         <Route path='/search'  element={<Products />}/>
         <Route path='/ProductDetail/:id'  element={<ProductDetail/>} />
         <Route path='/Cart' element={<Cart /> }/>
        </Routes>

      </BrowserRouter>
    </div>
  )
}

export default App