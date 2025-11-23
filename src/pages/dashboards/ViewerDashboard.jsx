import { useAuth } from '../../context/AuthContext'
import { useResearchers } from '../../context/ResearcherContext'
import { Link } from 'react-router-dom'
import { useState } from 'react'
import { 
  MagnifyingGlassIcon, 
  UserGroupIcon, 
  BookOpenIcon,
  EyeIcon 
} from '@heroicons/react/24/outline'
import ResearcherCard from '../../components/ResearcherCard'

export default function ViewerDashboard() {
  const { user } = useAuth()
  const { researchers } = useResearchers()
  const [searchQuery, setSearchQuery] = useState('')
  
  // Calculate stats
  const totalPublications = researchers.reduce((sum, r) => sum + (r.publications?.length || 0), 0)
  
  // Search functionality
  const filteredResearchers = researchers.filter((r) => {
    const q = searchQuery.toLowerCase()
    return (
      r.name.toLowerCase().includes(q) ||
      r.department?.toLowerCase().includes(q) ||
      r.specialization?.toLowerCase().includes(q) ||
      r.university?.toLowerCase().includes(q)
    )
  })

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg p-8 text-white">
        <h1 className="text-3xl font-bold">Welcome, Viewer</h1>
        <p className="mt-2 text-purple-100">
          Hi {user?.name}! Explore and search through KP researchers and their publications.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200 hover:shadow-lg transition-shadow duration-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">Total Researchers</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{researchers.length}</p>
              <p className="text-xs text-purple-600 mt-1">
                {researchers.length > 0 ? '↑ Available to view' : 'No researchers'}
              </p>
            </div>
            <div className="bg-purple-100 p-3 rounded-full">
              <UserGroupIcon className="h-8 w-8 text-purple-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200 hover:shadow-lg transition-shadow duration-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">Publications</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{totalPublications}</p>
              <p className="text-xs text-blue-600 mt-1">
                {totalPublications > 0 ? '↑ Research papers' : 'No publications'}
              </p>
            </div>
            <div className="bg-blue-100 p-3 rounded-full">
              <BookOpenIcon className="h-8 w-8 text-blue-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200 hover:shadow-lg transition-shadow duration-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">Your Access</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">Viewer</p>
              <p className="text-xs text-green-600 mt-1">
                Read-only mode
              </p>
            </div>
            <div className="bg-green-100 p-3 rounded-full">
              <EyeIcon className="h-8 w-8 text-green-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Search Researchers */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Search Researchers</h2>
        <div className="relative mb-6">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            className="block w-full rounded-lg border border-gray-300 bg-white py-3 pl-10 pr-3 shadow-sm focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
            placeholder="Search by name, department, specialization..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        
        <div className="text-sm text-gray-500 mb-4">
          {filteredResearchers.length} {filteredResearchers.length === 1 ? 'researcher' : 'researchers'} found
        </div>

        {filteredResearchers.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredResearchers.slice(0, 6).map((r) => (
              <ResearcherCard key={r.id} researcher={r} />
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-center py-8">No researchers found</p>
        )}
        
        {filteredResearchers.length > 6 && (
          <div className="mt-6 text-center">
            <Link
              to="/directory"
              className="inline-flex items-center text-purple-600 hover:text-purple-800 font-medium"
            >
              View all {filteredResearchers.length} researchers →
            </Link>
          </div>
        )}
      </div>

      {/* Information */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-blue-900 mb-2">About Your Access</h3>
        <p className="text-blue-800">
          As a viewer, you can search and view researcher profiles and their publications. 
          To add or edit content, contact an administrator for researcher access.
        </p>
      </div>
    </div>
  )
}
