import React from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import ProductCardList from '../components/ProductCardlist'
export default function Home() {
  return (
    <div>
<Header/>
<div className='row g-2 justify-content-evenly p-3 container-fluid'>
<ProductCardList/>
</div>
<Footer/>

    </div>
  )
}

