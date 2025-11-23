import { useForm } from 'react-hook-form'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Register() {
  const { register: formRegister, handleSubmit } = useForm()
  const { register: authRegister } = useAuth()
  const navigate = useNavigate()

  const onSubmit = async (data) => {
    // Register as researcher by default (professional like LinkedIn)
    const user = await authRegister({ 
      name: data.name, 
      email: data.email, 
      password: data.password, 
      role: 'researcher' 
    })
    
    // Redirect to researcher dashboard
    navigate('/researcher/dashboard', { replace: true })
  }

  return (
    <div
      className="min-h-screen w-screen bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: "url('/background.jpg')",
      }}
    >
      <div className="mx-auto flex min-h-screen max-w-6xl items-center justify-center px-4 py-10">
        <div className="w-full max-w-md">
          <div className="mx-auto w-full max-w-md rounded-3xl bg-white p-8 shadow-2xl ring-1 ring-black/5 transition hover:shadow-[0_30px_60px_rgba(0,0,0,0.25)]">
            <div className="mb-6 text-center">
              <h2 className="text-2xl font-semibold text-gray-900">Create account</h2>
              <p className="mt-1 text-sm text-gray-500">Register to start using the directory</p>
            </div>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="form-label" htmlFor="name">Full name</label>
                <input 
                  id="name" 
                  type="text" 
                  className="form-input" 
                  placeholder="Enter your full name"
                  {...formRegister('name', { required: true })} 
                />
              </div>
              <div>
                <label className="form-label" htmlFor="email">Email address</label>
                <input 
                  id="email" 
                  type="email" 
                  className="form-input" 
                  placeholder="name@example.com"
                  {...formRegister('email', { required: true })} 
                />
              </div>
              <div>
                <label className="form-label" htmlFor="password">Password</label>
                <input 
                  id="password" 
                  type="password" 
                  className="form-input" 
                  placeholder="Create a strong password"
                  {...formRegister('password', { required: true, minLength: 6 })} 
                />
                <p className="mt-1 text-xs text-gray-500">Minimum 6 characters</p>
              </div>
              <button 
                type="submit" 
                className="w-full transform rounded-md bg-indigo-600 py-2.5 font-medium text-white transition duration-200 hover:-translate-y-0.5 hover:bg-indigo-700 hover:shadow-lg"
              >
                Create Account
              </button>
              <p className="text-center text-sm text-gray-600">
                Already have an account? <Link to="/login" className="text-indigo-600 hover:text-indigo-800 font-medium">Sign in</Link>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
