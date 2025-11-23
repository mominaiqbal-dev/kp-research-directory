import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Directory from './pages/Directory'
import Profile from './pages/Profile'
import AddResearcher from './pages/AddResearcher'
import AddPublication from './pages/AddPublication'
import { ResearcherProvider } from './context/ResearcherContext'
import { AuthProvider } from './context/AuthContext'
import { ThemeProvider } from './context/ThemeContext'
import { NotificationProvider } from './context/NotificationContext'
import { SocialProvider } from './context/SocialContext'
import RequireAuth from './components/RequireAuth'
import LandingRedirect from './components/LandingRedirect'
import Login from './pages/Login'
import Register from './pages/Register'
import EditResearcher from './pages/EditResearcher'
import AdminDashboard from './pages/dashboards/AdminDashboard'
import ResearcherDashboard from './pages/dashboards/ResearcherDashboard'
import ViewerDashboard from './pages/dashboards/ViewerDashboard'
import ManageUsers from './pages/admin/ManageUsers'
import Messages from './pages/Messages'
import Terms from './pages/Terms'
import Privacy from './pages/Privacy'
import Footer from './components/Footer'
import './App.css'

function AppShell() {
  const location = useLocation()
  const isAuthPage = location.pathname === '/login' || location.pathname === '/register'
  return (
    <ThemeProvider>
      <NotificationProvider>
        <AuthProvider>
          <SocialProvider>
            <ResearcherProvider>
              <div className={`min-h-screen flex flex-col ${isAuthPage ? '' : 'bg-gray-50 dark:bg-black'}`}>
            {!isAuthPage && <Navbar />}
            <main className={`${isAuthPage ? 'flex-1' : 'container flex-1 py-8'} dark:bg-black`}>
              <Routes>
                <Route path="/" element={<LandingRedirect />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                
                {/* Public pages */}
                <Route path="/terms" element={<Terms />} />
                <Route path="/privacy" element={<Privacy />} />

                {/* Role-specific dashboards */}
                <Route element={<RequireAuth roles={["admin"]} />}> 
                  <Route path="/admin/dashboard" element={<AdminDashboard />} />
                  <Route path="/admin/manage-users" element={<ManageUsers />} />
                </Route>
                <Route element={<RequireAuth roles={["researcher"]} />}> 
                  <Route path="/researcher/dashboard" element={<ResearcherDashboard />} />
                </Route>
                <Route element={<RequireAuth roles={["viewer"]} />}> 
                  <Route path="/viewer/dashboard" element={<ViewerDashboard />} />
                </Route>

                {/* All authenticated users can view directory */}
                <Route element={<RequireAuth roles={["admin","researcher","viewer"]} />}> 
                  <Route path="/directory" element={<Directory />} />
                  <Route path="/researcher/:id" element={<Profile />} />
                  <Route path="/messages" element={<Messages />} />
                </Route>

                {/* Only admin can add researchers */}
                <Route element={<RequireAuth roles={["admin"]} />}> 
                  <Route path="/add-researcher" element={<AddResearcher />} />
                </Route>
                
                {/* Admin and Researcher can edit profiles */}
                <Route element={<RequireAuth roles={["admin","researcher"]} />}> 
                  <Route path="/edit-researcher/:id" element={<EditResearcher />} />
                </Route>
                
                {/* Admin and Researcher can add publications */}
                <Route element={<RequireAuth roles={["admin","researcher"]} />}> 
                  <Route path="/add-publication" element={<AddPublication />} />
                </Route>
              </Routes>
            </main>
            <Footer />
              </div>
            </ResearcherProvider>
          </SocialProvider>
        </AuthProvider>
      </NotificationProvider>
    </ThemeProvider>
  )
}

function App() {
  return (
    <Router>
      <AppShell />
    </Router>
  )
}

export default App
