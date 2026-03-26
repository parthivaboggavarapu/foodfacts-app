import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'

function DetailPage({ saved, dispatch }) {
  const { barcode } = useParams()
  const navigate = useNavigate()

  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false

    const fetchProduct = async () => {
      try {
        const response = await axios.get(
          "https://world.openfoodfacts.org/api/v0/product/3017624010701.json"
        )
        if (!cancelled) {
          setProduct(response.data.product)
          setLoading(false)
        }
      } catch (err) {
        if (!cancelled) {
          setError('Could not load product details.')
          setLoading(false)
        }
      }
    }

    fetchProduct()

    return () => {
      cancelled = true
    }
  }, [barcode])

  const isSaved = saved.some(p => p.code === barcode)

  const handleSaveToggle = () => {
    if (isSaved) {
      dispatch({ type: 'REMOVE', code: barcode })
    } else {
      dispatch({ type: 'ADD', product: product })
    }
  }

  if (loading) return <p>Loading product details...</p>
  if (error) return <p>{error}</p>
  if (!product) return <p>Product not found.</p>

  return (
    <div className="detail-page">
      <button onClick={() => navigate(-1)}>← Back</button>

      <div className="detail-header">
        {product.image_small_url && <img src={product.image_small_url} alt={product.product_name} />}
        <h2>{product.product_name || 'Unknown Product'}</h2>
        {product.brands && <p>Brand: {product.brands}</p>}
      </div>

      <div className="nutrition-table">
        <h3>Nutrition per 100g</h3>
        <p>Calories: {product.nutriments?.['energy-kcal_100g']} kcal</p>
        <p>Protein: {product.nutriments?.proteins_100g} g</p>
        <p>Carbs: {product.nutriments?.carbohydrates_100g} g</p>
        <p>Fat: {product.nutriments?.fat_100g} g</p>
        <p>Sugar: {product.nutriments?.sugars_100g} g</p>
        <p>Sodium: {product.nutriments?.sodium_100g} mg</p>
      </div>

      <button onClick={handleSaveToggle}>
        {isSaved ? '★ Remove from Saved' : '☆ Save to My List'}
      </button>
    </div>
  )
}

export default DetailPage