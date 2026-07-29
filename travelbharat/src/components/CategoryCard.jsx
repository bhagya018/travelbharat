const CategoryCard = ({ category, onClick }) => {
  return (
    <div 
      className="card group cursor-pointer overflow-hidden"
      onClick={onClick}
    >
      <div className={`h-40 bg-gradient-to-br ${category.color} flex items-center justify-center relative overflow-hidden`}>
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
        <span className="text-6xl relative z-10 group-hover:scale-110 transition-transform duration-300">
          {category.icon}
        </span>
      </div>
      <div className="p-5">
        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors">
          {category.name}
        </h3>
        <p className="text-gray-600 text-sm mb-3">{category.description}</p>
        <div className="flex items-center text-primary font-medium">
          <span>Explore</span>
          <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </div>
  )
}

export default CategoryCard
