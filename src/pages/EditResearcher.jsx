import { useForm } from 'react-hook-form'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { ArrowLeftIcon, TrashIcon } from '@heroicons/react/24/outline'
import { useResearchers } from '../context/ResearcherContext'
import { useAuth } from '../context/AuthContext'

export default function EditResearcher() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { researchers, updateResearcher, deleteResearcher } = useResearchers()
  const { user } = useAuth()

  const current = researchers.find(r => String(r.id) === String(id))
  const { register, handleSubmit } = useForm({
    defaultValues: current ? {
      name: current.name,
      title: current.title,
      email: current.email,
      phone: current.phone,
      department: current.department,
      institution: current.university,
      bio: current.bio,
      image: current.image,
      researchInterests: (current.researchInterests || []).join(', '),
    } : {}
  })

  if (!current) {
    return (
      <div className="container py-12">
        <div className="mx-auto max-w-xl rounded-xl border border-gray-200 bg-white dark:bg-black p-8 text-center shadow">
          <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">Researcher not found</h1>
          <Link to="/directory" className="btn-primary mt-6 inline-block">Back to Directory</Link>
        </div>
      </div>
    )
  }

  // Check if user has permission to edit this profile
  const canEdit = user?.role === 'admin' || user?.email === current.email
  
  if (!canEdit) {
    return (
      <div className="container py-12">
        <div className="mx-auto max-w-xl rounded-xl border border-gray-200 bg-white dark:bg-black p-8 text-center shadow">
          <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">Access Denied</h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">You can only edit your own profile.</p>
          <Link to="/directory" className="btn-primary mt-6 inline-block">Back to Directory</Link>
        </div>
      </div>
    )
  }

  const onSubmit = (data) => {
    updateResearcher(id, {
      name: data.name,
      title: data.title,
      email: data.email,
      phone: data.phone,
      department: data.department,
      university: data.institution,
      bio: data.bio,
      image: data.image,
      researchInterests: (data.researchInterests || '').split(',').map(s => s.trim()).filter(Boolean),
    })
    navigate(`/researcher/${id}`)
  }

  const onDelete = () => {
    if (!user || user.role !== 'admin') {
      alert('Only admin can delete researchers.')
      return
    }
    if (confirm('Are you sure you want to delete this researcher?')) {
      deleteResearcher(id)
      navigate('/directory')
    }
  }

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-6 flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="inline-flex items-center text-sm text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300">
          <ArrowLeftIcon className="mr-1 h-4 w-4" /> Back
        </button>
        {user?.role === 'admin' && (
          <button onClick={onDelete} className="inline-flex items-center rounded-md bg-red-600 px-3 py-2 text-sm font-medium text-white hover:bg-red-700">
            <TrashIcon className="mr-1 h-4 w-4" /> Delete
          </button>
        )}
      </div>

      <div className="card bg-white dark:bg-black border border-gray-200 dark:border-gray-700">
        <div className="card-header">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">Edit Profile</h2>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Update your details and save.</p>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="card-body space-y-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="form-label" htmlFor="name">Full name</label>
              <input id="name" className="form-input" {...register('name', { required: true })} />
            </div>
            <div>
              <label className="form-label" htmlFor="title">Title</label>
              <input id="title" className="form-input" {...register('title')} />
            </div>
            <div>
              <label className="form-label" htmlFor="email">Email</label>
              <input id="email" type="email" className="form-input" {...register('email')} />
            </div>
            <div>
              <label className="form-label" htmlFor="phone">Phone</label>
              <input id="phone" className="form-input" {...register('phone')} />
            </div>
            <div>
              <label className="form-label" htmlFor="department">Department</label>
              <input id="department" className="form-input" {...register('department')} />
            </div>
            <div>
              <label className="form-label" htmlFor="institution">Institution</label>
              <input id="institution" className="form-input" {...register('institution')} />
            </div>
            <div className="sm:col-span-2">
              <label className="form-label" htmlFor="image">Profile Image URL</label>
              <input id="image" type="url" placeholder="https://example.com/photo.jpg" className="form-input" {...register('image')} />
            </div>
            <div className="sm:col-span-2">
              <label className="form-label" htmlFor="researchInterests">Research Interests</label>
              <input id="researchInterests" className="form-input" placeholder="AI, ML, Data Science" {...register('researchInterests')} />
            </div>
            <div className="sm:col-span-2">
              <label className="form-label" htmlFor="bio">Bio</label>
              <textarea id="bio" rows={4} className="form-input" {...register('bio')} />
            </div>
          </div>
          <div className="flex justify-end">
            <button type="submit" className="btn-primary">Save Changes</button>
          </div>
        </form>
      </div>
    </div>
  )
}
