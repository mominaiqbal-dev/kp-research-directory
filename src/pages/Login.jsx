import { useForm } from 'react-hook-form'
import { useLocation, useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const { register, handleSubmit } = useForm()
  const { login } = useAuth()
  const navigate = useNavigate()

  const onSubmit = async (data) => {
    // Login returns user with role from backend
    const user = await login({ email: data.email, password: data.password })
    
    // Redirect based on role
    if (user.role === 'admin') {
      navigate('/admin/dashboard', { replace: true })
    } else if (user.role === 'researcher') {
      navigate('/researcher/dashboard', { replace: true })
    } else if (user.role === 'viewer') {
      navigate('/viewer/dashboard', { replace: true })
    }
  }

  return (
    <div className="relative min-h-screen">
      <div
        className="pointer-events-none fixed inset-0 -z-10 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/background.jpg')" }}
      />
      <div className="mx-auto flex min-h-screen max-w-6xl items-center justify-center px-4 py-10">
        <div className="w-full max-w-md">
          <div className="mx-auto w-full max-w-md rounded-3xl bg-white p-8 shadow-2xl ring-1 ring-black/5 transition hover:shadow-[0_30px_60px_rgba(0,0,0,0.25)]">
            <div className="mb-6 text-center">
              <h2 className="text-2xl font-semibold text-gray-900">Sign in</h2>
              <p className="mt-1 text-sm text-gray-500">Continue to KP Research Directory</p>
            </div>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="form-label" htmlFor="email">Email</label>
                <input id="email" type="email" className="form-input" {...register('email', { required: true })} />
              </div>
              <div>
                <label className="form-label" htmlFor="password">Password</label>
                <input id="password" type="password" className="form-input" {...register('password', { required: true })} />
              </div>
              <button
                type="submit"
                className="w-full transform rounded-md bg-blue-600 py-2 font-medium text-white transition duration-200 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-lg"
              >
                Sign in
              </button>
              <p className="text-center text-sm text-gray-600">No account? <Link to="/register" className="text-indigo-600 hover:text-indigo-800">Register</Link></p>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
