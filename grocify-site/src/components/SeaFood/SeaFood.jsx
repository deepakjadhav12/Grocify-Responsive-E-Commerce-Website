import React from 'react'
import CategoryPage from '../CategoryPage/CategoryPage'
import BgSeafood from '../../assets/seafood-banner.jpg'
const SeaFood = () => {
  return (
    <div>
      <CategoryPage title="Meat & Seafood" bgImage={BgSeafood} categories={['Meat', 'Seafood']} />
    </div>
  )
}

export default SeaFood
