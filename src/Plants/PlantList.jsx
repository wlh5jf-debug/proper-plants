import PlantCard from "./PlantCard"

export default function PlantsList({plants, addToCart}) {
    return (
        <div className="plants">
            {plants.map((plant) => (
                <PlantCard 
                key={plant.id}
                plant={plant}
                addToCart={addToCart}
                />

            ))}

        </div>
    )
}