import { Link } from 'react-router-dom'

const TouristCard = ({ place }) => {
  return (
    <Link to={`/place/${place.id}`} className="block">
      <div className="card group cursor-pointer">
        <div className="relative h-56 overflow-hidden">
          <img
            src={place.image}
            alt={place.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
            <span className="text-yellow-500">★</span>
            <span className="font-semibold text-gray-900">{place.rating}</span>
          </div>
          <div className="absolute bottom-4 left-4 bg-primary/90 backdrop-blur-sm px-3 py-1 rounded-full">
            <span className="text-white text-sm font-medium capitalize">
              {place.category.replace('-', ' ')}
            </span>
          </div>
        </div>
        <div className="p-4">
          <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors">
            {place.name}
          </h3>
          <p className="text-gray-500 text-sm mb-3 flex items-center">
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            {place.city}, {place.state}
          </p>
          <p className="text-gray-600 text-sm mb-4 line-clamp-2">{place.description}</p>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-500">
              <span className="font-semibold text-gray-900">{place.entryFee.split(' ')[0]}</span> Entry
            </span>
            <span className="text-primary font-medium group-hover:underline">
              View Details →
            </span>
          </div>
        </div>
      </div>
    </Link>
  )
}

export default TouristCard
