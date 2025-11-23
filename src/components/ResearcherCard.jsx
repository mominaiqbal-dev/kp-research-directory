import { Link } from 'react-router-dom'

const ResearcherCard = ({ researcher }) => {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <div className="p-6">
        <div className="flex flex-col items-center text-center">
          <div className="relative w-24 h-24 mb-4">
            <img
              className="w-full h-full rounded-full object-cover border-4 border-indigo-100"
              src={researcher.image}
              alt={researcher.name}
            />
            <div className="absolute bottom-0 right-0 w-5 h-5 bg-green-400 rounded-full border-2 border-white"></div>
          </div>
          <h3 className="text-lg font-semibold text-gray-900">{researcher.name}</h3>
          <p className="text-indigo-600 text-sm font-medium">{researcher.department}</p>
          <p className="text-gray-500 text-sm mt-1">{researcher.specialization}</p>

          <div className="mt-4 w-full">
            <Link
              to={`/researcher/${researcher.id}`}
              className="block w-full px-4 py-2 bg-indigo-50 text-indigo-700 text-sm font-medium rounded-lg hover:bg-indigo-100 transition-colors duration-200 text-center"
            >
              View Profile
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ResearcherCard
