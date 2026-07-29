import StateCard from '../components/StateCard'
import { states } from '../data/dummyData'

const States = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="section-title">Explore Indian States</h1>
          <p className="section-subtitle">
            Discover the diverse culture, heritage, and landscapes across India's states
          </p>
        </div>

        {/* States Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {states.map((state) => (
            <StateCard key={state.id} state={state} />
          ))}
        </div>

        {/* Info Section */}
        <div className="mt-16 bg-white rounded-xl shadow-md p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">About Indian States</h2>
          <p className="text-gray-600 mb-4">
            India is a diverse country with 28 states and 8 union territories, each with its own unique culture, 
            traditions, cuisine, and tourist attractions. From the snow-capped Himalayas in the north to the 
            pristine beaches in the south, from the deserts of Rajasthan to the lush green forests of the Northeast, 
            every state offers a unique travel experience.
          </p>
          <p className="text-gray-600">
            Explore our comprehensive guide to discover the best tourist destinations, historical monuments, 
            natural wonders, and cultural experiences that each state has to offer.
          </p>
        </div>
      </div>
    </div>
  )
}

export default States
