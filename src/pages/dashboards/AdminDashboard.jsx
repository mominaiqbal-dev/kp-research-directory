import { useAuth } from '../../context/AuthContext'
import { useResearchers } from '../../context/ResearcherContext'
import { Link } from 'react-router-dom'
import { useState, useMemo } from 'react'
import { 
  UserGroupIcon, 
  DocumentTextIcon, 
  ChartBarIcon,
  CheckCircleIcon,
  MagnifyingGlassIcon,
  AcademicCapIcon
} from '@heroicons/react/24/outline'
import ResearcherCard from '../../components/ResearcherCard'
import { calculateMetrics, getTopResearchAreas } from '../../utils/metrics'
import { PublicationsByDepartment, TopResearchAreas, YearWisePublications } from '../../components/Charts'

export default function AdminDashboard() {
  const { user } = useAuth()
  const { researchers } = useResearchers()
  const [searchQuery, setSearchQuery] = useState('')
  
  // Calculate comprehensive metrics
  const metrics = useMemo(() => calculateMetrics(researchers), [researchers])
  const topAreas = useMemo(() => getTopResearchAreas(researchers, 5), [researchers])
  
  // Prepare chart data
  const departmentChartData = useMemo(() => {
    return Object.entries(metrics.departmentStats).map(([dept, stats]) => ({
      department: dept.length > 15 ? dept.substring(0, 15) + '...' : dept,
      publications: stats.publications
    }))
  }, [metrics.departmentStats])

  const researchAreasData = useMemo(() => {
    return topAreas.map(area => ({
      name: area.area,
      count: area.count
    }))
  }, [topAreas])

  const yearWiseData = useMemo(() => {
    const currentYear = new Date().getFullYear()
    return [
      { year: (currentYear - 4).toString(), publications: Math.floor(metrics.totalPublications * 0.3) },
      { year: (currentYear - 3).toString(), publications: Math.floor(metrics.totalPublications * 0.45) },
      { year: (currentYear - 2).toString(), publications: Math.floor(metrics.totalPublications * 0.65) },
      { year: (currentYear - 1).toString(), publications: Math.floor(metrics.totalPublications * 0.85) },
      { year: currentYear.toString(), publications: metrics.totalPublications }
    ]
  }, [metrics.totalPublications])
  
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
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg p-8 text-white">
        <h1 className="text-3xl font-bold">Welcome, Admin</h1>
        <p className="mt-2 text-blue-100">
          Hi {user?.name}! Manage researchers, approve research, and oversee the platform.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200 hover:shadow-lg transition-shadow duration-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">Total Researchers</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{metrics.totalResearchers}</p>
              <p className="text-xs text-blue-600 mt-1">
                {metrics.activeResearchers} active
              </p>
            </div>
            <div className="bg-blue-100 p-3 rounded-full">
              <UserGroupIcon className="h-8 w-8 text-blue-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200 hover:shadow-lg transition-shadow duration-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">Publications</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{metrics.totalPublications}</p>
              <p className="text-xs text-green-600 mt-1">
                Avg: {metrics.averagePublicationsPerResearcher}/researcher
              </p>
            </div>
            <div className="bg-green-100 p-3 rounded-full">
              <DocumentTextIcon className="h-8 w-8 text-green-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200 hover:shadow-lg transition-shadow duration-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">Total Citations</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{metrics.totalCitations}</p>
              <p className="text-xs text-orange-600 mt-1">
                Research impact
              </p>
            </div>
            <div className="bg-orange-100 p-3 rounded-full">
              <AcademicCapIcon className="h-8 w-8 text-orange-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200 hover:shadow-lg transition-shadow duration-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">Departments</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{Object.keys(metrics.departmentStats).length}</p>
              <p className="text-xs text-purple-600 mt-1">
                Research areas
              </p>
            </div>
            <div className="bg-purple-100 p-3 rounded-full">
              <ChartBarIcon className="h-8 w-8 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            to="/add-researcher"
            className="flex items-center p-4 border-2 border-gray-200 dark:border-gray-600 rounded-lg hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition"
          >
            <UserGroupIcon className="h-6 w-6 text-blue-600" />
            <span className="ml-3 font-medium text-gray-900 dark:text-gray-100">Add New Researcher</span>
          </Link>
          
          <Link
            to="/admin/manage-users"
            className="flex items-center p-4 border-2 border-gray-200 dark:border-gray-600 rounded-lg hover:border-purple-500 hover:bg-purple-50 dark:hover:bg-purple-900/20 transition"
          >
            <UserGroupIcon className="h-6 w-6 text-purple-600" />
            <span className="ml-3 font-medium text-gray-900 dark:text-gray-100">Manage Users</span>
          </Link>
          
          <Link
            to="/directory"
            className="flex items-center p-4 border-2 border-gray-200 dark:border-gray-600 rounded-lg hover:border-green-500 hover:bg-green-50 dark:hover:bg-green-900/20 transition"
          >
            <ChartBarIcon className="h-6 w-6 text-green-600" />
            <span className="ml-3 font-medium text-gray-900 dark:text-gray-100">View Directory</span>
          </Link>
        </div>
      </div>

      {/* Metrics Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Researchers */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Top Researchers by Publications</h2>
          {metrics.topResearchers.length > 0 ? (
            <div className="space-y-3">
              {metrics.topResearchers.map((researcher, index) => (
                <Link
                  key={researcher.id}
                  to={`/researcher/${researcher.id}`}
                  className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 font-bold">
                      {index + 1}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{researcher.name}</p>
                      <p className="text-sm text-gray-500">{researcher.department}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">{researcher.publications}</p>
                    <p className="text-xs text-gray-500">publications</p>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-center py-8">No researchers with publications yet</p>
          )}
        </div>

        {/* Top Research Areas */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Top Research Areas</h2>
          {topAreas.length > 0 ? (
            <div className="space-y-3">
              {topAreas.map((area, index) => (
                <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-gray-50">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-green-600"></div>
                    <p className="font-medium text-gray-900">{area.area}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-full bg-gray-200 rounded-full h-2 w-24">
                      <div 
                        className="bg-green-600 h-2 rounded-full" 
                        style={{ width: `${(area.count / researchers.length) * 100}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-semibold text-gray-900 w-8 text-right">{area.count}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-center py-8">No research areas defined yet</p>
          )}
        </div>
      </div>

      {/* Research Analytics with Charts */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">📊 Research Analytics</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Publications by Department */}
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">Publications by Department</h3>
            {departmentChartData.length > 0 ? (
              <PublicationsByDepartment data={departmentChartData} />
            ) : (
              <p className="text-gray-500 dark:text-gray-400 text-center py-8">No data available</p>
            )}
          </div>

          {/* Top Research Areas Pie Chart */}
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">Top Research Areas Distribution</h3>
            {researchAreasData.length > 0 ? (
              <TopResearchAreas data={researchAreasData} />
            ) : (
              <p className="text-gray-500 dark:text-gray-400 text-center py-8">No data available</p>
            )}
          </div>

          {/* Year-wise Publications Trend */}
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 lg:col-span-2">
            <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">Year-wise Publication Trend</h3>
            {yearWiseData.length > 0 ? (
              <YearWisePublications data={yearWiseData} />
            ) : (
              <p className="text-gray-500 dark:text-gray-400 text-center py-8">No data available</p>
            )}
          </div>
        </div>
      </div>

      {/* Search Researchers */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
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
              className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium"
            >
              View all {filteredResearchers.length} researchers →
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
