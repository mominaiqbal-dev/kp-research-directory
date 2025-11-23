import { useAuth } from '../../context/AuthContext'
import { useResearchers } from '../../context/ResearcherContext'
import { Link } from 'react-router-dom'
import { useState } from 'react'
import { 
  UserCircleIcon, 
  DocumentPlusIcon, 
  PencilSquareIcon,
  AcademicCapIcon,
  MagnifyingGlassIcon 
} from '@heroicons/react/24/outline'
import ResearcherCard from '../../components/ResearcherCard'

export default function ResearcherDashboard() {
  const { user } = useAuth()
  const { researchers } = useResearchers()
  const [searchQuery, setSearchQuery] = useState('')
  
  // Find current researcher by email
  const myProfile = researchers.find(r => r.email === user?.email)
  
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
      <div className="bg-gradient-to-r from-green-600 to-teal-600 rounded-lg p-8 text-white">
        <h1 className="text-3xl font-bold">Welcome, Researcher</h1>
        <p className="mt-2 text-green-100">
          Hi {user?.name}! Manage your profile and upload your research publications.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-black p-6 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow duration-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">Total Researchers</p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">{researchers.length}</p>
              <p className="text-xs text-green-600 mt-1">
                {researchers.length > 0 ? '↑ In directory' : 'No researchers yet'}
              </p>
            </div>
            <div className="bg-green-100 p-3 rounded-full">
              <DocumentPlusIcon className="h-8 w-8 text-green-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white dark:bg-black p-6 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow duration-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">Total Publications</p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">{totalPublications}</p>
              <p className="text-xs text-blue-600 mt-1">
                {totalPublications > 0 ? '↑ Research papers' : 'No publications'}
              </p>
            </div>
            <div className="bg-blue-100 p-3 rounded-full">
              <AcademicCapIcon className="h-8 w-8 text-blue-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white dark:bg-black p-6 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow duration-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">Your Profile</p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">Active</p>
              <p className="text-xs text-purple-600 mt-1">
                Researcher account
              </p>
            </div>
            <div className="bg-purple-100 p-3 rounded-full">
              <UserCircleIcon className="h-8 w-8 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white dark:bg-black rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {myProfile && (
            <Link
              to={`/researcher/${myProfile.id}`}
              className="flex items-center p-4 border-2 border-gray-200 dark:border-gray-700 rounded-lg hover:border-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-900 transition"
            >
              <UserCircleIcon className="h-6 w-6 text-indigo-600" />
              <span className="ml-3 font-medium text-gray-900 dark:text-white">View My Profile</span>
            </Link>
          )}
          
          <Link
            to="/add-publication"
            className="flex items-center p-4 border-2 border-gray-200 dark:border-gray-700 rounded-lg hover:border-green-500 hover:bg-green-50 dark:hover:bg-green-900 transition"
          >
            <DocumentPlusIcon className="h-6 w-6 text-green-600" />
            <span className="ml-3 font-medium text-gray-900 dark:text-white">Add Publication</span>
          </Link>
        </div>
        
        {!myProfile && (
          <div className="mt-4 p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-700 rounded-lg">
            <p className="text-sm text-yellow-800 dark:text-yellow-200">
              ⚠️ Your profile is not set up yet. Please contact admin to create your researcher profile.
            </p>
          </div>
        )}
      </div>

      {/* Search Researchers */}
      <div className="bg-white dark:bg-black rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Search Researchers</h2>
        <div className="relative mb-6">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            className="block w-full rounded-lg border border-gray-300 bg-white py-3 pl-10 pr-3 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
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
              className="inline-flex items-center text-green-600 hover:text-green-800 font-medium"
            >
              View all {filteredResearchers.length} researchers →
            </Link>
          </div>
        )}
      </div>

      {/* Profile Summary */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Profile Summary</h2>
        <div className="space-y-3">
          <div className="flex justify-between py-2 border-b border-gray-100">
            <span className="text-gray-600">Name:</span>
            <span className="font-medium text-gray-900">{user?.name}</span>
          </div>
          <div className="flex justify-between py-2 border-b border-gray-100">
            <span className="text-gray-600">Email:</span>
            <span className="font-medium text-gray-900">{user?.email}</span>
          </div>
          <div className="flex justify-between py-2 border-b border-gray-100">
            <span className="text-gray-600">Role:</span>
            <span className="font-medium text-gray-900 capitalize">{user?.role}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
