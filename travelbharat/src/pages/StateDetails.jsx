import { useParams, Link } from 'react-router-dom'
import TouristCard from '../components/TouristCard'
import { getStateById, getPlacesByState } from '../data/dummyData'
import { getTouristPlaces } from '../data/dataManager'

const StateDetails = () => {
  const { id } = useParams()
  const state = getStateById(id)
  const allPlaces = getTouristPlaces()
  const touristPlaces = getPlacesByState(id, allPlaces)

  if (!state) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">State Not Found</h1>
          <Link to="/states" className="btn-primary inline-block">
            Back to States
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative h-80 overflow-hidden">
        <img
          src={state.image}
          alt={state.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/30"></div>
        <div className="absolute bottom-8 left-8 right-8 text-white">
          <h1 className="text-4xl md:text-5xl font-bold mb-2">{state.name}</h1>
          <p className="text-xl text-gray-200">Capital: {state.capital}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* State Description */}
        <div className="bg-white rounded-xl shadow-md p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">About {state.name}</h2>
          <p className="text-gray-600 text-lg leading-relaxed">{state.description}</p>
          
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gray-50 rounded-lg p-4 text-center">
              <div className="text-3xl font-bold text-primary">{state.touristPlacesCount}</div>
              <div className="text-gray-600">Tourist Places</div>
            </div>
            <div className="bg-gray-50 rounded-lg p-4 text-center">
              <div className="text-3xl font-bold text-primary">Multiple</div>
              <div className="text-gray-600">Categories</div>
            </div>
            <div className="bg-gray-50 rounded-lg p-4 text-center">
              <div className="text-3xl font-bold text-primary">Year-round</div>
              <div className="text-gray-600">Best Time to Visit</div>
            </div>
          </div>
        </div>

        {/* Tourist Places Section */}
        <div className="mb-8">
          <h2 className="section-title">Tourist Places in {state.name}</h2>
          <p className="section-subtitle">
            Explore the top destinations and attractions
          </p>
        </div>

        {touristPlaces.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {touristPlaces.map((place) => (
              <TouristCard key={place.id} place={place} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-md p-8 text-center">
            <p className="text-gray-600 text-lg">
              No tourist places available for this state at the moment.
            </p>
          </div>
        )}

        {/* Back Button */}
        <div className="mt-12 text-center">
          <Link to="/states" className="btn-secondary inline-block">
            ← Back to All States
          </Link>
        </div>
      </div>
    </div>
  )
}

export default StateDetails
