import { useState } from 'react'
import { MagnifyingGlassIcon, FunnelIcon } from '@heroicons/react/24/outline'
import ResearcherCard from '../components/ResearcherCard'
import { useResearchers } from '../context/ResearcherContext'

const Directory = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [filters, setFilters] = useState({ department: '', specialization: '' })
  const [showFilters, setShowFilters] = useState(false)
  const { researchers } = useResearchers()

  const filtered = researchers.filter((r) => {
    const q = searchQuery.toLowerCase()
    const matchesSearch =
      r.name.toLowerCase().includes(q) ||
      r.department.toLowerCase().includes(q) ||
      r.specialization.toLowerCase().includes(q)

    const matchesDepartment = !filters.department || r.department === filters.department
    const matchesSpecialization = !filters.specialization || r.specialization === filters.specialization

    return matchesSearch && matchesDepartment && matchesSpecialization
  })

  const departments = [...new Set(researchers.map((r) => r.department))]
  const specializations = [...new Set(researchers.map((r) => r.specialization))]

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Researcher Directory</h1>
          <p className="mt-1 text-gray-600">Browse through our network of distinguished researchers</p>
        </div>
        <button
          onClick={() => setShowFilters((v) => !v)}
          className="inline-flex items-center rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
        >
          <FunnelIcon className="mr-2 h-4 w-4" />
          {showFilters ? 'Hide Filters' : 'Show Filters'}
        </button>
      </div>

      <div className="space-y-4">
        <div className="relative">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            className="block w-full rounded-lg border border-gray-300 bg-white py-3 pl-10 pr-3 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="Search researchers by name, department, or specialization..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {showFilters && (
          <div className="rounded-lg border border-gray-200 bg-white p-4 shadow">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              <div>
                <label htmlFor="department" className="mb-1 block text-sm font-medium text-gray-700">
                  Department
                </label>
                <select
                  id="department"
                  className="w-full rounded-md border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                  value={filters.department}
                  onChange={(e) => setFilters({ ...filters, department: e.target.value })}
                >
                  <option value="">All Departments</option>
                  {departments.map((dept) => (
                    <option key={dept} value={dept}>
                      {dept}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="specialization" className="mb-1 block text-sm font-medium text-gray-700">
                  Specialization
                </label>
                <select
                  id="specialization"
                  className="w-full rounded-md border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                  value={filters.specialization}
                  onChange={(e) => setFilters({ ...filters, specialization: e.target.value })}
                >
                  <option value="">All Specializations</option>
                  {specializations.map((spec) => (
                    <option key={spec} value={spec}>
                      {spec}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-end">
                <button
                  onClick={() => setFilters({ department: '', specialization: '' })}
                  className="rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                >
                  Clear Filters
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="text-sm text-gray-500">
        {filtered.length} {filtered.length === 1 ? 'researcher' : 'researchers'} found
      </div>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((r) => (
            <ResearcherCard key={r.id} researcher={r} />
          ))}
        </div>
      ) : (
        <div className="rounded-xl bg-white py-12 text-center shadow">
          <p className="text-gray-500">No researchers found matching your criteria.</p>
          <button
            onClick={() => {
              setSearchQuery('')
              setFilters({ department: '', specialization: '' })
            }}
            className="mt-4 font-medium text-indigo-600 hover:text-indigo-800"
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  )
}

export default Directory
