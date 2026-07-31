import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import TouristCard from '../components/TouristCard'
import { searchPlaces } from '../data/dummyData'
import { getTouristPlaces } from '../data/dataManager'

const Search = () => {
  const [searchParams] = useSearchParams()
  const [searchQuery, setSearchQuery] = useState('')
  const [filteredResults, setFilteredResults] = useState([])
  const [hasSearched, setHasSearched] = useState(false)
  const touristPlaces = getTouristPlaces()

  useEffect(() => {
    const queryParam = searchParams.get('q')
    if (queryParam) {
      setSearchQuery(queryParam)
      handleSearch(queryParam)
    }
  }, [searchParams, touristPlaces])

  const handleSearch = (query) => {
    const trimmedQuery = query.trim()
    if (trimmedQuery) {
      const results = searchPlaces(trimmedQuery, touristPlaces)
      setFilteredResults(results)
      setHasSearched(true)
    } else {
      setFilteredResults([])
      setHasSearched(false)
    }
  }

  useEffect(() => {
    const queryParam = searchParams.get('q')
    if (queryParam) {
      setSearchQuery(queryParam)
      handleSearch(queryParam)
    }
  }, [searchParams, touristPlaces])

  const handleSubmit = (e) => {
    e.preventDefault()
    handleSearch(searchQuery)
  }

  const handleInputChange = (e) => {
    const value = e.target.value
    setSearchQuery(value)
    if (value.trim()) {
      handleSearch(value)
    } else {
      setFilteredResults([])
      setHasSearched(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="section-title">Search Destinations</h1>
          <p className="section-subtitle">
            Find your perfect destination by name, city, or state
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-12">
          <form onSubmit={handleSubmit} className="relative">
            <input
              type="text"
              placeholder="Search for places, cities, or states..."
              value={searchQuery}
              onChange={handleInputChange}
              className="w-full px-6 py-4 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary shadow-lg"
            />
            <button
              type="submit"
              className="absolute right-2 top-2 btn-primary px-6 py-2"
            >
              Search
            </button>
          </form>
        </div>

        {/* Search Results */}
        {hasSearched && (
          <div>
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                {filteredResults.length} Result{filteredResults.length !== 1 ? 's' : ''} Found
              </h2>
              {searchQuery && (
                <p className="text-gray-600">
                  Showing results for "{searchQuery}"
                </p>
              )}
            </div>

            {filteredResults.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredResults.map((place) => (
                  <TouristCard key={place.id} place={place} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-md p-12 text-center">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">No Results Found</h3>
                <p className="text-gray-600 mb-6">
                  We couldn't find any destinations matching your search. Try different keywords or browse our categories.
                </p>
                <div className="flex gap-4 justify-center">
                  <a href="/categories" className="btn-primary inline-block">
                    Browse Categories
                  </a>
                  <a href="/states" className="btn-secondary inline-block">
                    Explore States
                  </a>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Popular Searches (when no search has been made) */}
        {!hasSearched && (
          <div>
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Popular Destinations</h2>
              <p className="text-gray-600">Explore some of India's most visited tourist places</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {touristPlaces.slice(0, 8).map((place) => (
                <TouristCard key={place.id} place={place} />
              ))}
            </div>

            <div className="mt-12 text-center">
              <a href="/categories" className="btn-primary inline-block">
                Browse All Categories
              </a>
            </div>
          </div>
        )}

        {/* Search Tips */}
        <div className="mt-16 bg-white rounded-xl shadow-md p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Search Tips</h2>
          <ul className="space-y-3 text-gray-600">
            <li className="flex items-start gap-3">
              <span className="text-primary font-bold">•</span>
              <span>Search by destination name (e.g., "Taj Mahal", "Red Fort")</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-primary font-bold">•</span>
              <span>Search by city (e.g., "Jaipur", "Mumbai", "Kerala")</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-primary font-bold">•</span>
              <span>Search by state (e.g., "Rajasthan", "Goa", "Himachal")</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-primary font-bold">•</span>
              <span>Use keywords like "beach", "temple", "fort", "wildlife" to find specific types of places</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default Search
