import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'



function ProductCard({name, price, category, brand, inStock}){
  return (
    <div>
      <h2>{name}</h2>
      <p>Category: {category}</p>
      <p>Brand: {brand}</p>
      <p>Price: {price}$</p>
      {inStock ? (<p>in stock</p>) : (<p>out of stock</p>)}
      <button disabled={!inStock}>Add to Cart</button>
    </div>
  )

}

function App() {
  
  return (
    <div>
      <ProductCard name="Wireless Mouse" price="25.99" category="Electronics" brand="Logitech" inStock={true} />
      <ProductCard name="Bluetooth Headphones" price="79.99" category="Electronics" brand="Sony" inStock={false} />
      <ProductCard name="Mechanical Keyboard" price="89.99" category="Electronics" brand="Corsair" inStock={true} />
    </div>

    


  );
} 
export default App;