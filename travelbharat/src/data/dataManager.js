// Import dummy data for defaults
import { states, touristPlaces as defaultTouristPlaces } from './dummyData'

// Get tourist places from localStorage or use default data
export const getTouristPlaces = () => {
  try {
    const savedPlaces = localStorage.getItem('touristPlaces')
    if (savedPlaces) {
      const parsed = JSON.parse(savedPlaces)
      console.log('Loaded from localStorage:', parsed.length, 'places')
      return parsed
    }
    console.log('Using default data:', defaultTouristPlaces.length, 'places')
    return defaultTouristPlaces
  } catch (error) {
    console.error('Error loading places from localStorage:', error)
    return defaultTouristPlaces
  }
}

// Save tourist places to localStorage
export const saveTouristPlaces = (places) => {
  try {
    localStorage.setItem('touristPlaces', JSON.stringify(places))
    console.log('Saved to localStorage:', places.length, 'places')
  } catch (error) {
    console.error('Error saving places to localStorage:', error)
  }
}

// Get states (currently only using default data)
export const getStates = () => {
  return states
}

// Add a new place
export const addPlace = (newPlace) => {
  const currentPlaces = getTouristPlaces()
  const updatedPlaces = [...currentPlaces, newPlace]
  saveTouristPlaces(updatedPlaces)
  return updatedPlaces
}

// Update a place
export const updatePlace = (updatedPlace) => {
  const currentPlaces = getTouristPlaces()
  const updatedPlaces = currentPlaces.map(place => 
    place.id === updatedPlace.id ? updatedPlace : place
  )
  saveTouristPlaces(updatedPlaces)
  return updatedPlaces
}

// Delete a place
export const deletePlace = (placeId) => {
  const currentPlaces = getTouristPlaces()
  const updatedPlaces = currentPlaces.filter(place => place.id !== placeId)
  saveTouristPlaces(updatedPlaces)
  return updatedPlaces
}