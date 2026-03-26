import { useState } from 'react'
import FoodList from './components/FoodList'
import SearchBar from './components/SearchBar'

function App() {
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)

  const handleSearch = (query) => {
    console.log('Searching for:', query)
  }

  return (
    <div>
      <h1>🥗 FoodFacts</h1>
      <SearchBar onSearch={handleSearch} />
      {loading && <p>Loading...</p>}
      <FoodList products={results} />
    </div>
  )
}

export default App