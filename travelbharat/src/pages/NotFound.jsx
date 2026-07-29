import { Link } from 'react-router-dom'

const NotFound = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
      <div className="text-center max-w-lg">
        <div className="text-9xl font-bold text-primary mb-4">404</div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Page Not Found</h1>
        <p className="text-xl text-gray-600 mb-8">
          Oops! The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="flex gap-4 justify-center">
          <Link to="/" className="btn-primary inline-block">
            Go to Home
          </Link>
          <Link to="/states" className="btn-secondary inline-block">
            Explore States
          </Link>
        </div>

        <div className="mt-12">
          <img
            src="https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=600"
            alt="India Landscape"
            className="w-full h-48 object-cover rounded-xl shadow-lg"
          />
        </div>
      </div>
    </div>
  )
}

export default NotFound
