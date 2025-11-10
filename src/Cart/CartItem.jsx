

export default function CartItem({item, addToCart, removeFromCart}){
return(
    <div className="cart-item">
        <span>{item.image}</span>
        <span>{item.name}</span>
        <span>{item.quantity}</span>
        <button onClick={() => addToCart(item)}>+</button>
        <button onClick={() => removeFromCart(item)}>-</button>

    </div>
)
}