import FoodCard from './components/FoodCard'

function App() {
  const fakeProduct = {
    product_name: 'Banana',
    brands: 'Chiquita',
    nutriments: {
      'energy-kcal_100g': 89,
      proteins_100g: 1.1,
      carbohydrates_100g: 23,
      fat_100g: 0.3
    },
    image_small_url: 'https://example.com/banana.jpg'
  }

  return (
    <div>
      <h1>FoodFacts</h1>
      <FoodCard product={fakeProduct} />
    </div>
  )
}

export default App