import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useSocial } from '../context/SocialContext'
import DarkModeToggle from './DarkModeToggle'
import { Bars3Icon, XMarkIcon, ChatBubbleLeftRightIcon, BellIcon } from '@heroicons/react/24/outline'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const { user, logout } = useAuth()
  const { getUnreadCount, getUnreadNotificationsCount } = useSocial()
  
  const unreadMessages = user ? getUnreadCount() : 0
  const unreadNotifications = user ? getUnreadNotificationsCount() : 0

  const navLinkClass = ({ isActive }) =>
    `px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
      isActive ? 'bg-indigo-700 text-white' : 'text-white hover:bg-indigo-700'
    }`

  return (
    <nav className="bg-indigo-600 shadow-lg">
      <div className="container">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-3">
            <Link to="/" className="flex items-center gap-2">
              <span className="text-white text-xl font-bold transition-opacity duration-200 hover:opacity-90">
                KP Research Directory
              </span>
            </Link>
          </div>

          {/* Desktop nav */}
          <div className="hidden md:flex md:items-center md:space-x-2">
            {user && (
              <NavLink to="/" className={navLinkClass} end>
                Dashboard
              </NavLink>
            )}
            <NavLink to="/directory" className={navLinkClass}>
              Directory
            </NavLink>
            
            {/* Only Admin can add new researchers */}
            {user && user.role === 'admin' && (
              <NavLink to="/add-researcher" className={navLinkClass}>
                Add Researcher
              </NavLink>
            )}
            
            {/* Admin and Researcher can add publications */}
            {user && (user.role === 'admin' || user.role === 'researcher') && (
              <NavLink to="/add-publication" className={navLinkClass}>
                Add Publication
              </NavLink>
            )}
            
            {/* Messages Icon with Badge */}
            {user && (
              <NavLink to="/messages" className={({ isActive }) => 
                `relative px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                  isActive ? 'bg-indigo-700 text-white' : 'text-white hover:bg-indigo-700'
                }`
              }>
                <ChatBubbleLeftRightIcon className="h-6 w-6" />
                {unreadMessages > 0 && (
                  <span className="absolute -top-1 -right-1 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white bg-red-600 rounded-full">
                    {unreadMessages}
                  </span>
                )}
              </NavLink>
            )}

            {!user ? (
              <>
                <NavLink to="/login" className={navLinkClass}>Login</NavLink>
                <NavLink to="/register" className={navLinkClass}>Register</NavLink>
              </>
            ) : (
              <div className="flex items-center gap-3 pl-2">
                <DarkModeToggle />
                <span className="rounded-full bg-white/10 px-2 py-1 text-xs text-white capitalize">
                  {user.role}
                </span>
                <button onClick={logout} className="btn-secondary text-sm">Logout</button>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen((v) => !v)}
              className="inline-flex items-center justify-center p-2 rounded-md text-white hover:bg-indigo-700 focus:outline-none"
              aria-label="Toggle navigation"
            >
              {isOpen ? (
                <XMarkIcon className="h-6 w-6" />
              ) : (
                <Bars3Icon className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-indigo-700">
          <div className="space-y-1 px-2 pb-3 pt-2">
            {user && (
              <NavLink to="/" className={({ isActive }) => `block px-3 py-2 rounded-md text-base font-medium ${isActive ? 'bg-indigo-800 text-white' : 'text-white hover:bg-indigo-800'}`} onClick={() => setIsOpen(false)} end>
                Dashboard
              </NavLink>
            )}
            <NavLink to="/directory" className={({ isActive }) => `block px-3 py-2 rounded-md text-base font-medium ${isActive ? 'bg-indigo-800 text-white' : 'text-white hover:bg-indigo-800'}`} onClick={() => setIsOpen(false)}>
              Directory
            </NavLink>
            
            {/* Only Admin can add new researchers */}
            {user && user.role === 'admin' && (
              <NavLink to="/add-researcher" className={({ isActive }) => `block px-3 py-2 rounded-md text-base font-medium ${isActive ? 'bg-indigo-800 text-white' : 'text-white hover:bg-indigo-800'}`} onClick={() => setIsOpen(false)}>
                Add Researcher
              </NavLink>
            )}
            
            {/* Admin and Researcher can add publications */}
            {user && (user.role === 'admin' || user.role === 'researcher') && (
              <NavLink to="/add-publication" className={({ isActive }) => `block px-3 py-2 rounded-md text-base font-medium ${isActive ? 'bg-indigo-800 text-white' : 'text-white hover:bg-indigo-800'}`} onClick={() => setIsOpen(false)}>
                Add Publication
              </NavLink>
            )}
            
            {!user ? (
              <>
                <NavLink to="/login" className={({ isActive }) => `block px-3 py-2 rounded-md text-base font-medium ${isActive ? 'bg-indigo-800 text-white' : 'text-white hover:bg-indigo-800'}`} onClick={() => setIsOpen(false)}>
                  Login
                </NavLink>
                <NavLink to="/register" className={({ isActive }) => `block px-3 py-2 rounded-md text-base font-medium ${isActive ? 'bg-indigo-800 text-white' : 'text-white hover:bg-indigo-800'}`} onClick={() => setIsOpen(false)}>
                  Register
                </NavLink>
              </>
            ) : (
              <button onClick={() => { logout(); setIsOpen(false) }} className="block w-full rounded-md bg-indigo-600 px-3 py-2 text-left text-white capitalize">
                Logout ({user.role})
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar
