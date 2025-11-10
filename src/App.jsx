import { useState } from "react";
import  PLANTS  from "./data"
import  Cart from "./Cart/Cart"
import PlantList from "./Plants/PlantList"
import "./index.css"


export default function App() {
  const [cart, setCart] = useState([]);

  function addToCart(plant){
    setCart((pastCart) => {
      const currentItem = pastCart.find((item) => item.id === plant.id);
      if (currentItem) {
        return pastCart.map((item) =>
          item.id === plant.id ? { ...item, quantity: item.quantity + 1 }
         : item
        );
      } else {
        return [...pastCart, {...plant, quantity: 1 }]
      }
      
    });
  }

  function removeFromCart(plant){
if (!plant) return;


    setCart((pastCart) =>
    pastCart
    .map((item) =>
          item.id === plant.id ?
    {...item, quantity: item.quantity - 1 }
   
    :item   
  
  )
  .filter((item) => item.quantity > 0)
  )}


return (
  <div>
  <PlantList plants={PLANTS} addToCart={addToCart} />
  <Cart cart={cart} addToCart={addToCart} removeFromCart={removeFromCart} />
  </div>
)
}