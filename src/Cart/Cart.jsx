import CartItem from "./CartItem"

export default function Cart({cart, addToCart, removeFromCart}) {

 if (cart.length === 0) {
    return (
      <div className="cart">
        <h2>Cart</h2>
        <p>Your Cart is Empty</p>
      </div>
    );
 }

 return (
    <div className="cart">
        {cart.map((item) => (
        <>
        <h2>Cart</h2>
        <CartItem 
          key={item.id}
          item={item}
          addToCart={addToCart}
          removeFromCart={removeFromCart}
        />
        </>
        ))}
    </div>
 )

}