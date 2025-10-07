import React from 'react'
import Book from './Book'
import './App.css'

const App = () => {
  return (
    <div className='container'>
      <Book title="လက်ကျန်လရောင်" author= "ပုညခင်" price="10000"/>
      <Book title="ပန်းတွေပွင့်ဖို့စောင့်ရချိန်" author = "ပုညခင်" price = "15000"/>
      <Book/>
    </div>
  )
}

export default App