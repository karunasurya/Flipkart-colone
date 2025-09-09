import React from 'react'
import './CategorieBar.css'

const CategorieBar = ({img,name}) => {
  return (
    <div className='CategorieBars' >

        <div className='CategorieBar-img'>

            <img src={img} alt={name} />
        </div>
        <p className='CategorieBar-name'>
            {name}
        </p>

    </div>
  )
}

export default CategorieBar