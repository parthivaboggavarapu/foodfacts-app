import { useNavigate } from 'react-router-dom'

function FoodCard({ product }) {
  const navigate = useNavigate()
  const { product_name, brands, nutriments, image_small_url, code } = product

  const handleClick = () => {
    navigate(`/product/${code}`)
  }

  return (
    <div className="food-card" onClick={handleClick} style={{ cursor: 'pointer' }}>
      {image_small_url && <img src={image_small_url} alt={product_name || 'Product'} />}
      {product_name ? <h2>{product_name}</h2> : <h2>Unknown Product</h2>}
      {brands && <p>Brand: {brands}</p>}
      <p>Calories: {nutriments?.['energy-kcal_100g']} kcal</p>
      <p>Protein: {nutriments?.proteins_100g} g</p>
      <p>Carbs: {nutriments?.carbohydrates_100g} g</p>
      <p>Fat: {nutriments?.fat_100g} g</p>
    </div>
  )
}

export default FoodCard
