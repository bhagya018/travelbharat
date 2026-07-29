import { Link } from 'react-router-dom'

const StateCard = ({ state }) => {
  return (
    <Link to={`/state/${state.id}`} className="block">
      <div className="card group cursor-pointer">
        <div className="relative h-48 overflow-hidden">
          <img
            src={state.image}
            alt={state.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
          <div className="absolute bottom-4 left-4 text-white">
            <h3 className="text-2xl font-bold">{state.name}</h3>
            <p className="text-sm text-gray-200">{state.capital}</p>
          </div>
        </div>
        <div className="p-4">
          <p className="text-gray-600 text-sm mb-3 line-clamp-2">{state.description}</p>
          <div className="flex items-center justify-between">
            <span className="text-primary font-semibold text-sm">
              {state.touristPlacesCount} Places
            </span>
            <span className="text-gray-400 group-hover:text-primary transition-colors">
              Explore →
            </span>
          </div>
        </div>
      </div>
    </Link>
  )
}

export default StateCard
