import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { ArrowLeftIcon, UserCircleIcon } from '@heroicons/react/24/outline'
import { useResearchers } from '../context/ResearcherContext'
import { useAuth } from '../context/AuthContext'

const AddResearcher = () => {
  const { register, handleSubmit, formState: { errors } } = useForm()
  const { addResearcher } = useResearchers()
  const { user } = useAuth()
  const navigate = useNavigate()

  const onSubmit = (data) => {
    const created = addResearcher({ ...data, ownerEmail: user?.email || '' })
    navigate(`/researcher/${created.id}`)
  }

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-6">
        <button onClick={() => navigate(-1)} className="inline-flex items-center text-sm text-indigo-600 hover:text-indigo-800">
          <ArrowLeftIcon className="mr-1 h-4 w-4" /> Back to Directory
        </button>
      </div>

      <div className="overflow-hidden rounded-xl bg-white shadow">
        <div className="border-b border-gray-200 px-6 py-5">
          <h2 className="text-2xl font-semibold text-gray-900">Add New Researcher</h2>
          <p className="mt-1 text-sm text-gray-500">Fill in the details below to add a new researcher to the directory.</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 p-6">
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-medium text-gray-900">Personal Information</h3>
              <p className="mt-1 text-sm text-gray-500">Basic information about the researcher.</p>
            </div>

            <div className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-6">
              <div className="sm:col-span-3">
                <label htmlFor="firstName" className="block text-sm font-medium text-gray-700">
                  First name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="firstName"
                  {...register('firstName', { required: 'First name is required' })}
                  className={`form-input ${errors.firstName ? 'border-red-300' : ''}`}
                />
                {errors.firstName && <p className="form-error">{errors.firstName.message}</p>}
              </div>

              <div className="sm:col-span-3">
                <label htmlFor="lastName" className="block text-sm font-medium text-gray-700">
                  Last name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="lastName"
                  {...register('lastName', { required: 'Last name is required' })}
                  className={`form-input ${errors.lastName ? 'border-red-300' : ''}`}
                />
                {errors.lastName && <p className="form-error">{errors.lastName.message}</p>}
              </div>

              <div className="sm:col-span-3">
                <label htmlFor="title" className="block text-sm font-medium text-gray-700">
                  Title <span className="text-red-500">*</span>
                </label>
                <select id="title" {...register('title', { required: 'Title is required' })} className={`form-input ${errors.title ? 'border-red-300' : ''}`}>
                  <option value="">Select a title</option>
                  <option value="Professor">Professor</option>
                  <option value="Associate Professor">Associate Professor</option>
                  <option value="Assistant Professor">Assistant Professor</option>
                  <option value="Lecturer">Lecturer</option>
                  <option value="Research Fellow">Research Fellow</option>
                  <option value="Postdoctoral Researcher">Postdoctoral Researcher</option>
                  <option value="PhD Candidate">PhD Candidate</option>
                </select>
                {errors.title && <p className="form-error">{errors.title.message}</p>}
              </div>

              <div className="sm:col-span-3">
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                  Email address <span className="text-red-500">*</span>
                </label>
                <input
                  id="email"
                  type="email"
                  {...register('email', { required: 'Email is required', pattern: { value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, message: 'Invalid email address' } })}
                  className={`form-input ${errors.email ? 'border-red-300' : ''}`}
                />
                {errors.email && <p className="form-error">{errors.email.message}</p>}
              </div>

              <div className="sm:col-span-3">
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone number</label>
                <input type="tel" id="phone" {...register('phone')} className="form-input" />
              </div>

              <div className="sm:col-span-6">
                <label htmlFor="bio" className="block text-sm font-medium text-gray-700">Biography</label>
                <textarea id="bio" rows={4} {...register('bio')} className="form-input"></textarea>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-8">
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-medium text-gray-900">Institutional Information</h3>
                <p className="mt-1 text-sm text-gray-500">Information about the researcher's institutional affiliation.</p>
              </div>
              <div className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-6">
                <div className="sm:col-span-3">
                  <label htmlFor="department" className="block text-sm font-medium text-gray-700">Department <span className="text-red-500">*</span></label>
                  <input type="text" id="department" {...register('department', { required: 'Department is required' })} className={`form-input ${errors.department ? 'border-red-300' : ''}`} />
                  {errors.department && <p className="form-error">{errors.department.message}</p>}
                </div>
                <div className="sm:col-span-3">
                  <label htmlFor="faculty" className="block text-sm font-medium text-gray-700">Faculty/School</label>
                  <input type="text" id="faculty" {...register('faculty')} className="form-input" />
                </div>
                <div className="sm:col-span-6">
                  <label htmlFor="institution" className="block text-sm font-medium text-gray-700">Institution <span className="text-red-500">*</span></label>
                  <input type="text" id="institution" {...register('institution', { required: 'Institution is required' })} className={`form-input ${errors.institution ? 'border-red-300' : ''}`} />
                  {errors.institution && <p className="form-error">{errors.institution.message}</p>}
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-8">
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-medium text-gray-900">Research Interests</h3>
                <p className="mt-1 text-sm text-gray-500">Add the researcher's areas of expertise and research interests.</p>
              </div>
              <div>
                <label htmlFor="researchInterests" className="block text-sm font-medium text-gray-700">Research Interests <span className="text-red-500">*</span></label>
                <textarea id="researchInterests" rows={3} placeholder="Artificial Intelligence, Machine Learning, Data Science" {...register('researchInterests', { required: 'At least one research interest is required' })} className={`form-input ${errors.researchInterests ? 'border-red-300' : ''}`}></textarea>
                {errors.researchInterests && <p className="form-error">{errors.researchInterests.message}</p>}
              </div>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-8">
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-medium text-gray-900">Profile Image</h3>
                <p className="mt-1 text-sm text-gray-500">Upload a professional photo of the researcher.</p>
              </div>

              <div className="mt-1 flex items-center">
                <span className="h-12 w-12 overflow-hidden rounded-full bg-gray-100">
                  <UserCircleIcon className="h-full w-full text-gray-300" />
                </span>
                <label htmlFor="profileImage" className="ml-5 cursor-pointer rounded-md border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2">
                  Change
                  <input id="profileImage" name="profileImage" type="file" className="sr-only" accept="image/*" />
                </label>
              </div>

              <div className="sm:col-span-6">
                <label htmlFor="image" className="form-label">Profile Image URL</label>
                <input
                  type="url"
                  id="image"
                  placeholder="https://example.com/photo.jpg"
                  {...register('image')}
                  className="form-input"
                />
                <p className="mt-2 text-sm text-gray-500">Leave blank to auto-generate an initials avatar.</p>
              </div>
            </div>
          </div>

          <div className="pt-5">
            <div className="flex justify-end">
              <button type="button" onClick={() => navigate('/directory')} className="btn-secondary">Cancel</button>
              <button type="submit" className="btn-primary ml-3">Save Researcher</button>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AddResearcher
