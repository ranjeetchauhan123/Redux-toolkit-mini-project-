import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Product from './Product'
import './App.css'
import  {BrowserRouter , Routes , Route} from 'react-router-dom'
import CartList from './CartList'


function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Product />}></Route>
          <Route path="/cartList" element={<CartList />}></Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
