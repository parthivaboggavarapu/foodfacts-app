import FoodCard from './components/FoodCard'
import FoodList from './components/FoodList'

function App() {
  const fakeProducts = [
    {
      code: '123456789',
      product_name: 'Banana',
      brands: 'Chiquita',
      nutriments: {
        'energy-kcal_100g': 89,
        proteins_100g: 1.1,
        carbohydrates_100g: 23,
        fat_100g: 0.3
      },
      image_small_url: 'https://example.com/banana.jpg'
    },
    {
      code: '987654321',
      product_name: 'Apple',
      brands: 'Fuji',
      nutriments: {
        'energy-kcal_100g': 52,
        proteins_100g: 0.3,
        carbohydrates_100g: 14,
        fat_100g: 0.2
      },
      image_small_url: 'https://example.com/apple.jpg'
    }
  ]

  return (
    <div>
      <h1>FoodFacts</h1>
      <FoodList products={fakeProducts} />
    </div>
  )
}

export default App