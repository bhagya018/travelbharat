import { useState, useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { states } from '../data/dummyData'
import { getTouristPlaces, saveTouristPlaces } from '../data/dataManager'

const AdminDashboard = () => {
  const [places, setPlaces] = useState([])
  const [showAddForm, setShowAddForm] = useState(false)
  const [editingPlace, setEditingPlace] = useState(null)
  const [newPlace, setNewPlace] = useState({
    id: '',
    name: '',
    state: '',
    city: '',
    category: 'heritage',
    description: '',
    bestTime: '',
    entryFee: '',
    timings: '',
    image: '',
    rating: 4.5
  })
  const navigate = useNavigate()

  useEffect(() => {
    // Load from localStorage or use default data
    try {
      const loadedPlaces = getTouristPlaces()
      console.log('AdminDashboard loaded places:', loadedPlaces.length, 'places')
      setPlaces(loadedPlaces)
    } catch (error) {
      console.error('Error loading places in AdminDashboard:', error)
      // Fallback to empty array if there's an error
      setPlaces([])
    }
  }, [])

  // Save to localStorage whenever places change (but not on initial load)
  const isInitialLoad = useRef(true)
  useEffect(() => {
    if (isInitialLoad.current) {
      isInitialLoad.current = false
      return
    }
    if (places.length >= 0) {  // Changed from > 0 to >= 0 to handle empty arrays
      saveTouristPlaces(places)
    }
  }, [places])

  const handleLogout = () => {
    navigate('/admin')
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setNewPlace(prev => ({ ...prev, [name]: value }))
  }

  const handleAddPlace = (e) => {
    e.preventDefault()
    
    if (!newPlace.name || !newPlace.state || !newPlace.city) {
      alert('Please fill in required fields')
      return
    }

    const placeToAdd = {
      ...newPlace,
      id: newPlace.id || newPlace.name.toLowerCase().replace(/\s+/g, '-'),
      nearbyAttractions: newPlace.nearbyAttractions ? newPlace.nearbyAttractions.split(',').map(s => s.trim()) : []
    }

    setPlaces([...places, placeToAdd])
    setNewPlace({
      id: '',
      name: '',
      state: '',
      city: '',
      category: 'heritage',
      description: '',
      bestTime: '',
      entryFee: '',
      timings: '',
      image: '',
      rating: 4.5
    })
    setShowAddForm(false)
    alert('Place added successfully!')
  }

  const handleDeletePlace = (id) => {
    if (window.confirm('Are you sure you want to delete this place?')) {
      setPlaces(places.filter(place => place.id !== id))
      alert('Place deleted successfully!')
    }
  }

  const handleEditPlace = (place) => {
    setEditingPlace(place)
    setNewPlace({
      ...place,
      nearbyAttractions: place.nearbyAttractions ? place.nearbyAttractions.join(', ') : ''
    })
    setShowAddForm(true)
  }

  const handleUpdatePlace = (e) => {
    e.preventDefault()
    
    const updatedPlace = {
      ...newPlace,
      nearbyAttractions: newPlace.nearbyAttractions ? newPlace.nearbyAttractions.split(',').map(s => s.trim()) : []
    }

    setPlaces(places.map(place => place.id === editingPlace.id ? updatedPlace : place))
    setEditingPlace(null)
    setNewPlace({
      id: '',
      name: '',
      state: '',
      city: '',
      category: 'heritage',
      description: '',
      bestTime: '',
      entryFee: '',
      timings: '',
      image: '',
      rating: 4.5
    })
    setShowAddForm(false)
    alert('Place updated successfully!')
  }

  const handleCancelEdit = () => {
    setEditingPlace(null)
    setNewPlace({
      id: '',
      name: '',
      state: '',
      city: '',
      category: 'heritage',
      description: '',
      bestTime: '',
      entryFee: '',
      timings: '',
      image: '',
      rating: 4.5
    })
    setShowAddForm(false)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-orange-600 text-white py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold">Admin Dashboard</h1>
              <p className="text-white/80 mt-1">Manage tourist places and destinations</p>
            </div>
            <div className="flex items-center space-x-4">
              <Link to="/" className="text-white hover:text-white/80 font-medium">
                View Site
              </Link>
              <button
                onClick={handleLogout}
                className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg font-medium transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Total Places</p>
                <p className="text-3xl font-bold text-gray-900">{places.length}</p>
              </div>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <span className="text-2xl">🏛️</span>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">States Covered</p>
                <p className="text-3xl font-bold text-gray-900">{states.length}</p>
              </div>
              <div className="w-12 h-12 bg-orange-500/10 rounded-lg flex items-center justify-center">
                <span className="text-2xl">🗺️</span>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Categories</p>
                <p className="text-3xl font-bold text-gray-900">6</p>
              </div>
              <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center">
                <span className="text-2xl">📂</span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Bar */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Tourist Places</h2>
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="btn-primary px-6 py-2 rounded-lg font-medium"
          >
            {showAddForm ? 'Cancel' : '+ Add New Place'}
          </button>
        </div>

        {/* Add/Edit Form */}
        {showAddForm && (
          <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
            <h3 className="text-xl font-bold text-gray-900 mb-6">
              {editingPlace ? 'Edit Place' : 'Add New Place'}
            </h3>
            <form onSubmit={editingPlace ? handleUpdatePlace : handleAddPlace} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Place Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={newPlace.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    State *
                  </label>
                  <select
                    name="state"
                    value={newPlace.state}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  >
                    <option value="">Select State</option>
                    {states.map(state => (
                      <option key={state.id} value={state.id}>{state.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    City *
                  </label>
                  <input
                    type="text"
                    name="city"
                    value={newPlace.city}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Category
                  </label>
                  <select
                    name="category"
                    value={newPlace.category}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="heritage">Heritage Sites</option>
                    <option value="nature">Nature & Wildlife</option>
                    <option value="beach">Beaches</option>
                    <option value="adventure">Adventure</option>
                    <option value="spiritual">Spiritual</option>
                    <option value="hill-station">Hill Stations</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description
                  </label>
                  <textarea
                    name="description"
                    value={newPlace.description}
                    onChange={handleInputChange}
                    rows="3"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Best Time to Visit
                  </label>
                  <input
                    type="text"
                    name="bestTime"
                    value={newPlace.bestTime}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Entry Fee
                  </label>
                  <input
                    type="text"
                    name="entryFee"
                    value={newPlace.entryFee}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Timings
                  </label>
                  <input
                    type="text"
                    name="timings"
                    value={newPlace.timings}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Image URL
                  </label>
                  <input
                    type="url"
                    name="image"
                    value={newPlace.image}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="https://example.com/image.jpg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Rating (1-5)
                  </label>
                  <input
                    type="number"
                    name="rating"
                    value={newPlace.rating}
                    onChange={handleInputChange}
                    min="1"
                    max="5"
                    step="0.1"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nearby Attractions (comma-separated)
                  </label>
                  <input
                    type="text"
                    name="nearbyAttractions"
                    value={newPlace.nearbyAttractions}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Attraction 1, Attraction 2, Attraction 3"
                  />
                </div>
              </div>
              <div className="flex space-x-4">
                <button
                  type="submit"
                  className="btn-primary px-6 py-2 rounded-lg font-medium"
                >
                  {editingPlace ? 'Update Place' : 'Add Place'}
                </button>
                {editingPlace && (
                  <button
                    type="button"
                    onClick={handleCancelEdit}
                    className="bg-gray-200 hover:bg-gray-300 px-6 py-2 rounded-lg font-medium transition-colors"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>
        )}

        {/* Places List */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Place
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    State
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    City
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Category
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Rating
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {places.map((place) => (
                  <tr key={place.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="h-10 w-10 flex-shrink-0">
                          <img
                            className="h-10 w-10 rounded-lg object-cover"
                            src={place.image || 'https://via.placeholder.com/40'}
                            alt=""
                          />
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">{place.name}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        {states.find(s => s.id === place.state)?.name || place.state}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{place.city}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-primary/10 text-primary capitalize">
                        {place.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">⭐ {place.rating}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <button
                        onClick={() => handleEditPlace(place)}
                        className="text-primary hover:text-orange-600 mr-4"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeletePlace(place.id)}
                        className="text-red-600 hover:text-red-800"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {places.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500">No places found. Add your first place!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard