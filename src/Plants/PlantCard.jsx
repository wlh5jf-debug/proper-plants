export default function PlantCard({plant, addToCart}){
    return(
       <div className="plants">
        <figure className="plants">
            {plant.image}
        </figure>
        <h3>{plant.name}</h3>
      <button onClick={() => addToCart(plant)}>Add to Cart</button>
       </div> 

    )
}