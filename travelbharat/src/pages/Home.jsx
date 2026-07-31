import Hero from '../components/Hero'
import StateCard from '../components/StateCard'
import CategoryCard from '../components/CategoryCard'
import TouristCard from '../components/TouristCard'
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import { states, categories } from '../data/dummyData'
import { getTouristPlaces } from '../data/dataManager'

const Home = () => {
  const navigate = useNavigate()
  
  // Get featured states (first 4)
  const featuredStates = states.slice(0, 4)
  
  // Get all categories
  const allCategories = categories
  
  // Get featured tourist places (first 4) - from localStorage
  const touristPlaces = getTouristPlaces()
  const featuredPlaces = touristPlaces.slice(0, 4)

  const handleCategoryClick = (categoryId) => {
    navigate(`/categories?category=${categoryId}`)
  }

  return (
    <div>
      {/* Hero Section */}
      <Hero />

      {/* Popular States Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-title">Popular States</h2>
            <p className="section-subtitle">Explore the most visited states in India</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredStates.map((state) => (
              <StateCard key={state.id} state={state} />
            ))}
          </div>

          <div className="text-center mt-10">
            <Link to="/states" className="btn-primary inline-block">
              View All States
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-title">Explore by Category</h2>
            <p className="section-subtitle">Find destinations based on your interests</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {allCategories.map((category) => (
              <CategoryCard 
                key={category.id} 
                category={category} 
                onClick={() => handleCategoryClick(category.id)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Tourist Places Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-title">Featured Destinations</h2>
            <p className="section-subtitle">Discover top-rated tourist places across India</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredPlaces.map((place) => (
              <TouristCard key={place.id} place={place} />
            ))}
          </div>

          <div className="text-center mt-10">
            <Link to="/search" className="btn-secondary inline-block">
              Explore More Places
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 bg-gradient-to-r from-primary to-orange-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Why Choose TravelBharat?</h2>
            <p className="text-xl text-white/90">Your trusted companion for exploring India</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Verified Information</h3>
              <p className="text-white/90">Accurate details about destinations, timings, and entry fees</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Comprehensive Coverage</h3>
              <p className="text-white/90">Explore destinations across all 28 states and 8 union territories</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Best Time to Visit</h3>
              <p className="text-white/90">Seasonal recommendations for the perfect travel experience</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
