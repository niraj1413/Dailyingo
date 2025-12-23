import React from 'react'

import CategoryPage from '../categorypage/CategoryPage'
import Bgseafood from "../../assets/seafood-banner.jpg"

const MeatSeaFood = () => {
  return (
    <div>
      <CategoryPage title ="Meat & SeaFood "  categories={['Seafood','Meat']} bgImage={Bgseafood}/>
    </div>
  )
}

export default MeatSeaFood
