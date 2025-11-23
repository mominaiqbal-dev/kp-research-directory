import { useAuth } from '../context/AuthContext'
import { Link } from 'react-router-dom'

export default function Footer() {
  const { user } = useAuth()
  return (
    <footer className="mt-12 w-full border-t border-gray-200 bg-white">
      <div className="mx-auto w-full max-w-7xl px-6">
        <div className="grid grid-cols-2 gap-8 py-12 md:grid-cols-4 lg:grid-cols-6">
          <div className="col-span-2 lg:col-span-2">
            <div className="text-lg font-semibold text-gray-900">KP Research Directory</div>
            <p className="mt-2 max-w-sm text-sm text-gray-600">Connecting knowledge, research, and innovation across Khyber Pakhtunkhwa.</p>
          </div>

          <div>
            <div className="text-sm font-semibold text-gray-900">About</div>
            <ul className="mt-3 space-y-2 text-sm text-gray-600">
              <li><Link className="hover:text-indigo-600 transition" to="/">Dashboard</Link></li>
              <li><Link className="hover:text-indigo-600 transition" to="/directory">Researchers</Link></li>
            </ul>
          </div>

          <div>
            <div className="text-sm font-semibold text-gray-900">Resources</div>
            <ul className="mt-3 space-y-2 text-sm text-gray-600">
              {!user ? (
                <>
                  <li><Link className="hover:text-indigo-600 transition" to="/login">Login</Link></li>
                  <li><Link className="hover:text-indigo-600 transition" to="/register">Register</Link></li>
                </>
              ) : (
                <>
                  <li><Link className="hover:text-indigo-600 transition" to="/directory">Directory</Link></li>
                  {user.role === 'admin' && (
                    <li><Link className="hover:text-indigo-600 transition" to="/add-researcher">Add Researcher</Link></li>
                  )}
                  {(user.role === 'admin' || user.role === 'researcher') && (
                    <li><Link className="hover:text-indigo-600 transition" to="/add-publication">Add Publication</Link></li>
                  )}
                </>
              )}
            </ul>
          </div>

          <div>
            <div className="text-sm font-semibold text-gray-900">Legal</div>
            <ul className="mt-3 space-y-2 text-sm text-gray-600">
              <li><Link className="hover:text-indigo-600 transition" to="/terms">Terms & Conditions</Link></li>
              <li><Link className="hover:text-indigo-600 transition" to="/privacy">Privacy Policy</Link></li>
            </ul>
          </div>

          <div>
            <div className="text-sm font-semibold text-gray-900">Contact</div>
            <ul className="mt-3 space-y-2 text-sm text-gray-600">
              <li><a className="hover:text-indigo-600 transition" href="mailto:info@kpresearch.edu.pk">info@kpresearch.edu.pk</a></li>
              <li><a className="hover:text-indigo-600 transition" href="tel:+923001234567">+92 300 1234567</a></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center gap-3 border-t border-gray-200 py-6 text-sm text-gray-600 md:flex-row">
          <div className="text-center">© {new Date().getFullYear()} KP Research Directory. All rights reserved.</div>
          <div className="flex items-center gap-4">
            <a className="hover:text-indigo-600 transition" href="https://twitter.com" target="_blank" rel="noopener noreferrer">Twitter</a>
            <a className="hover:text-indigo-600 transition" href="https://linkedin.com" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a className="hover:text-indigo-600 transition" href="https://github.com" target="_blank" rel="noopener noreferrer">GitHub</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
