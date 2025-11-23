import { useState } from 'react'
import { Link } from 'react-router-dom'
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline'
import ResearcherCard from '../components/ResearcherCard'
import { useResearchers } from '../context/ResearcherContext'

const Home = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const { researchers } = useResearchers()
  const featuredResearchers = [...researchers].slice(-3).reverse()

  return (
    <div className="space-y-16">
      <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-700 via-indigo-600 to-blue-600 p-8 text-white shadow-2xl md:p-14">
        <div className="mx-auto max-w-5xl text-center">
          <h1 className="mb-4 text-4xl font-extrabold tracking-tight md:text-5xl">KP Research Directory</h1>
          <p className="mx-auto mb-8 max-w-3xl text-lg text-indigo-100 md:text-xl">
            Discover leading researchers, explore expertise across institutions, and collaborate on impactful projects in Khyber Pakhtunkhwa.
          </p>

          <div className="mx-auto mb-6 max-w-2xl">
            <div className="relative rounded-xl bg-white/10 p-[2px] shadow-lg backdrop-blur-sm">
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                  <MagnifyingGlassIcon className="h-5 w-5 text-indigo-100" />
                </div>
                <input
                  type="text"
                  className="block w-full rounded-xl border border-transparent bg-white/10 py-4 pl-10 pr-3 text-white placeholder-indigo-200 focus:outline-none focus:ring-2 focus:ring-white/70 focus:ring-offset-2 focus:ring-offset-indigo-600"
                  placeholder="Search researchers, departments, or publications..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            <Link to="/directory" className="rounded-lg bg-white px-5 py-3 font-medium text-indigo-700 shadow hover:bg-indigo-50">
              Explore Directory
            </Link>
            <Link to="/add-researcher" className="rounded-lg bg-indigo-500/90 px-5 py-3 font-medium text-white shadow hover:bg-indigo-500">
              Add Researcher
            </Link>
          </div>
        </div>
      </div>

      <section className="mx-auto max-w-7xl">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-800">Featured Researchers</h2>
          <Link to="/directory" className="font-medium text-indigo-600 hover:text-indigo-800">
            View All →
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredResearchers.map((r) => (
            <ResearcherCard key={r.id} researcher={r} />
          ))}
        </div>
      </section>

      <section className="rounded-3xl bg-white p-8 shadow-xl md:p-12">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-10 text-center text-2xl font-bold text-gray-900 md:text-3xl">KP Research at a Glance</h2>
          <div className="grid grid-cols-2 gap-6 text-center md:grid-cols-4">
            <div className="rounded-2xl border border-gray-200 p-6 shadow-sm">
              <div className="text-4xl font-extrabold text-indigo-600">250+</div>
              <div className="mt-2 text-sm text-gray-600">Researchers</div>
            </div>
            <div className="rounded-2xl border border-gray-200 p-6 shadow-sm">
              <div className="text-4xl font-extrabold text-indigo-600">1,200+</div>
              <div className="mt-2 text-sm text-gray-600">Publications</div>
            </div>
            <div className="rounded-2xl border border-gray-200 p-6 shadow-sm">
              <div className="text-4xl font-extrabold text-indigo-600">50+</div>
              <div className="mt-2 text-sm text-gray-600">Institutions</div>
            </div>
            <div className="rounded-2xl border border-gray-200 p-6 shadow-sm">
              <div className="text-4xl font-extrabold text-indigo-600">15+</div>
              <div className="mt-2 text-sm text-gray-600">Research Fields</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
