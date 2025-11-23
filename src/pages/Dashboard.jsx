import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useResearchers } from '../context/ResearcherContext'
import { UsersIcon, BookmarkSquareIcon, BuildingOfficeIcon } from '@heroicons/react/24/outline'

export default function Dashboard() {
  const { user } = useAuth()
  const { researchers } = useResearchers()
  const recent = [...researchers].slice(-5).reverse()

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Sidebar */}
      <aside className="order-2 rounded-2xl border border-gray-200 bg-white p-6 shadow lg:order-1 lg:col-span-3">
        <div className="mb-4 text-sm font-semibold text-gray-700">Quick Links</div>
        <nav className="space-y-2 text-sm">
          <Link className="block rounded-md px-3 py-2 hover:bg-gray-50" to="/dashboard">Overview</Link>
          <Link className="block rounded-md px-3 py-2 hover:bg-gray-50" to="/directory">Directory</Link>
          <Link className="block rounded-md px-3 py-2 hover:bg-gray-50" to="/add-researcher">Add Researcher</Link>
          <Link className="block rounded-md px-3 py-2 hover:bg-gray-50" to="/add-publication">Add Publication</Link>
        </nav>
        <div className="mt-6 rounded-lg bg-indigo-50 p-4 text-xs text-indigo-800">
          Logged in as <span className="font-semibold">{user?.name || user?.email}</span>
          <div className="mt-1">Role: <span className="font-semibold capitalize">{user?.role}</span></div>
        </div>
      </aside>

      {/* Main */}
      <section className="order-1 space-y-6 lg:order-2 lg:col-span-9">
        <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-700 via-indigo-600 to-blue-600 p-8 text-white shadow">
          <h1 className="text-2xl font-bold md:text-3xl">Welcome{user?.name ? `, ${user.name}` : ''}</h1>
          <p className="mt-2 text-indigo-100">Manage researchers, publications and explore the directory.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link to="/directory" className="rounded-lg bg-white px-4 py-2 text-sm font-medium text-indigo-700 hover:bg-indigo-50">Open Directory</Link>
            <Link to="/add-researcher" className="rounded-lg bg-indigo-500/90 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500">Add Researcher</Link>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <StatCard icon={UsersIcon} label="Researchers" value={researchers.length} />
          <StatCard icon={BookmarkSquareIcon} label="Publications" value={1200} />
          <StatCard icon={BuildingOfficeIcon} label="Institutions" value={50} />
        </div>

        {/* Recent */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">Recent Researchers</h2>
            <Link to="/directory" className="text-sm font-medium text-indigo-600 hover:text-indigo-800">View all</Link>
          </div>
          {recent.length === 0 ? (
            <div className="text-sm text-gray-500">No researchers yet. Add your first researcher.</div>
          ) : (
            <ul className="divide-y divide-gray-200">
              {recent.map((r) => (
                <li key={r.id} className="flex items-center justify-between py-3">
                  <div className="flex items-center gap-3">
                    <img src={r.image} alt={r.name} className="h-10 w-10 rounded-full object-cover" />
                    <div>
                      <div className="text-sm font-medium text-gray-900">{r.name}</div>
                      <div className="text-xs text-gray-500">{r.department || '—'}</div>
                    </div>
                  </div>
                  <Link to={`/researcher/${r.id}`} className="text-sm font-medium text-indigo-600 hover:text-indigo-800">Open</Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  )
}

function StatCard({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-gray-200 bg-white p-6 shadow">
      <div className="rounded-xl bg-indigo-50 p-3">
        <Icon className="h-6 w-6 text-indigo-600" />
      </div>
      <div>
        <div className="text-2xl font-bold text-gray-900">{value}</div>
        <div className="text-sm text-gray-500">{label}</div>
      </div>
    </div>
  )
}
