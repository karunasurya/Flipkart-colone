import React from 'react'
import "./Home.css"
import data from'../../data'
import CategorieBar from '../../Components/categories/CategorieBar'
import BannerCarousel from '../../Components/BannerCarousel/BannerCarousel'
import ProductCarousel from '../../Components/ProductCarousel/ProductCarousel'



const Home = () => {
  return (
    <div className='home'>
      <div className='home-categorycontainer'>
        <div className='home-categorybar'>
      {
        data.categories.map((item,index)=>{
          return(
            <CategorieBar key={index} img={item.img} name={item.name} />
          )
        })
      }
        </div>

      </div>
      <div className='Home-Container' >
        <div className='Home-Carousel'>
          
         <BannerCarousel Data={data.banners} />
            
               </div>
      </div>

      <div className='ProductCarousel-comp'>
        
        <ProductCarousel
        Bgimg="/Bannerpics/businessman-2521703.jpg"
        Title="Watercan,Toys,Foods"
        data ={data.products}
        />

      </div>
       </div>
  )
}

export default Home