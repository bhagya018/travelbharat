import { useState, useEffect, useRef } from 'react'
import { useSearchParams } from 'react-router-dom'
import CategoryCard from '../components/CategoryCard'
import TouristCard from '../components/TouristCard'
import { categories, getPlacesByCategory } from '../data/dummyData'
import { getTouristPlaces } from '../data/dataManager'

const Categories = () => {
  const [searchParams] = useSearchParams()
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [filteredPlaces, setFilteredPlaces] = useState([])
  const resultsRef = useRef(null)
  const touristPlaces = getTouristPlaces()

  useEffect(() => {
    const categoryParam = searchParams.get('category')
    if (categoryParam) {
      setSelectedCategory(categoryParam)
      setFilteredPlaces(getPlacesByCategory(categoryParam, touristPlaces))
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 100)
    } else {
      setSelectedCategory(null)
      setFilteredPlaces([])
    }
  }, [searchParams, touristPlaces])

  const handleCategoryClick = (categoryId) => {
    setSelectedCategory(categoryId)
    setFilteredPlaces(getPlacesByCategory(categoryId, touristPlaces))
    setTimeout(() => {
      resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 100)
  }

  const handleReset = () => {
    setSelectedCategory(null)
    setFilteredPlaces([])
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="section-title">Explore by Category</h1>
          <p className="section-subtitle">
            Find destinations that match your travel interests
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {categories.map((category) => (
            <div
              key={category.id}
              className={`transition-all duration-300 ${
                selectedCategory === category.id ? 'ring-4 ring-primary scale-105' : ''
              }`}
            >
              <CategoryCard 
                category={category} 
                onClick={() => handleCategoryClick(category.id)}
              />
            </div>
          ))}
        </div>

        {/* Filtered Results */}
        {selectedCategory && (
          <div ref={resultsRef} className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">
                  {categories.find(c => c.id === selectedCategory)?.name}
                </h2>
                <p className="text-gray-600">
                  {filteredPlaces.length} destination{filteredPlaces.length !== 1 ? 's' : ''} found
                </p>
              </div>
              <button
                onClick={handleReset}
                className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg transition-colors"
              >
                Clear Filter
              </button>
            </div>

            {filteredPlaces.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredPlaces.map((place) => (
                  <TouristCard key={place.id} place={place} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-md p-8 text-center">
                <p className="text-gray-600 text-lg">
                  No destinations found in this category.
                </p>
              </div>
            )}
          </div>
        )}

        {/* Info Section */}
        {!selectedCategory && (
          <div className="bg-white rounded-xl shadow-md p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">About Categories</h2>
            <p className="text-gray-600 mb-4">
              India offers diverse travel experiences across multiple categories. Whether you're interested in 
              exploring ancient heritage sites, relaxing on pristine beaches, seeking adventure in the mountains, 
              or finding spiritual peace, there's something for every traveler.
            </p>
            <p className="text-gray-600">
              Click on any category above to discover tourist places that match your interests and plan your 
              perfect trip to Incredible India.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Categories
