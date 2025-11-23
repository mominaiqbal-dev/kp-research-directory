import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { ArrowLeftIcon, DocumentTextIcon, ArrowUpTrayIcon } from '@heroicons/react/24/outline'
import { useNotification } from '../context/NotificationContext'

const AddPublication = () => {
  const [searchParams] = useSearchParams()
  const researcherId = searchParams.get('researcherId')
  const { register, handleSubmit, formState: { errors } } = useForm()
  const navigate = useNavigate()
  const { showSuccess, showError } = useNotification()
  const [pdfFile, setPdfFile] = useState(null)
  const [pdfUrl, setPdfUrl] = useState('')

  const handleFileUpload = (e) => {
    const file = e.target.files[0]
    if (file && file.type === 'application/pdf') {
      if (file.size > 10 * 1024 * 1024) {
        showError('File size should not exceed 10MB')
        return
      }
      setPdfFile(file)
      // Simulate upload - in real app, upload to server
      const simulatedUrl = `https://storage.example.com/papers/${file.name}`
      setPdfUrl(simulatedUrl)
      showSuccess('PDF uploaded successfully!')
    } else {
      showError('Please upload a valid PDF file')
    }
  }

  const onSubmit = (data) => {
    const payload = {
      ...data,
      authors: data.authors ? data.authors.split(',').map((a) => a.trim()) : [],
      keywords: data.keywords ? data.keywords.split(',').map((k) => k.trim()) : [],
      pdfUrl: pdfUrl || data.url,
      researcherId,
    }
    console.log(payload)
    showSuccess('Publication added successfully!')
    setTimeout(() => {
      if (researcherId) navigate(`/researcher/${researcherId}`)
      else navigate('/directory')
    }, 1000)
  }

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-6">
        <button onClick={() => navigate(-1)} className="inline-flex items-center text-sm text-indigo-600 hover:text-indigo-800">
          <ArrowLeftIcon className="mr-1 h-4 w-4" /> {researcherId ? 'Back to Profile' : 'Back to Directory'}
        </button>
      </div>

      <div className="overflow-hidden rounded-xl bg-white shadow">
        <div className="border-b border-gray-200 px-6 py-5">
          <h2 className="text-2xl font-semibold text-gray-900">Add New Publication</h2>
          <p className="mt-1 text-sm text-gray-500">Fill in the details below to add a new publication.</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 p-6">
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-medium text-gray-900">Publication Details</h3>
              <p className="mt-1 text-sm text-gray-500">Basic information about the publication.</p>
            </div>

            <div className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-6">
              <div className="sm:col-span-6">
                <label htmlFor="title" className="form-label">Title <span className="text-red-500">*</span></label>
                <input type="text" id="title" {...register('title', { required: 'Title is required' })} className={`form-input ${errors.title ? 'border-red-300' : ''}`} />
                {errors.title && <p className="form-error">{errors.title.message}</p>}
              </div>

              <div className="sm:col-span-6">
                <label htmlFor="abstract" className="form-label">Abstract</label>
                <textarea id="abstract" rows={4} {...register('abstract')} className="form-input" />
              </div>

              <div className="sm:col-span-6">
                <label htmlFor="authors" className="form-label">Authors <span className="text-red-500">*</span></label>
                <textarea id="authors" rows={2} placeholder="John Doe, Jane Smith, Ali Khan" {...register('authors', { required: 'At least one author is required' })} className={`form-input ${errors.authors ? 'border-red-300' : ''}`} />
                <p className="mt-2 text-sm text-gray-500">Separate multiple authors with commas</p>
                {errors.authors && <p className="form-error">{errors.authors.message}</p>}
              </div>

              <div className="sm:col-span-3">
                <label htmlFor="publicationType" className="form-label">Publication Type <span className="text-red-500">*</span></label>
                <select id="publicationType" {...register('publicationType', { required: 'Publication type is required' })} className={`form-input ${errors.publicationType ? 'border-red-300' : ''}`}>
                  <option value="">Select a type</option>
                  <option value="journal-article">Journal Article</option>
                  <option value="conference-paper">Conference Paper</option>
                  <option value="book">Book</option>
                  <option value="book-chapter">Book Chapter</option>
                  <option value="thesis">Thesis</option>
                  <option value="preprint">Preprint</option>
                  <option value="report">Technical Report</option>
                  <option value="other">Other</option>
                </select>
                {errors.publicationType && <p className="form-error">{errors.publicationType.message}</p>}
              </div>

              <div className="sm:col-span-3">
                <label htmlFor="publicationDate" className="form-label">Publication Date <span className="text-red-500">*</span></label>
                <input type="date" id="publicationDate" {...register('publicationDate', { required: 'Publication date is required' })} className={`form-input ${errors.publicationDate ? 'border-red-300' : ''}`} />
                {errors.publicationDate && <p className="form-error">{errors.publicationDate.message}</p>}
              </div>

              <div className="sm:col-span-6">
                <label htmlFor="journal" className="form-label">Journal/Conference/Book Title</label>
                <input type="text" id="journal" {...register('journal')} className="form-input" />
              </div>

              <div className="sm:col-span-3">
                <label htmlFor="volume" className="form-label">Volume</label>
                <input type="text" id="volume" {...register('volume')} className="form-input" />
              </div>
              <div className="sm:col-span-3">
                <label htmlFor="issue" className="form-label">Issue</label>
                <input type="text" id="issue" {...register('issue')} className="form-input" />
              </div>

              <div className="sm:col-span-3">
                <label htmlFor="pageStart" className="form-label">Page Start</label>
                <input type="text" id="pageStart" {...register('pageStart')} className="form-input" />
              </div>
              <div className="sm:col-span-3">
                <label htmlFor="pageEnd" className="form-label">Page End</label>
                <input type="text" id="pageEnd" {...register('pageEnd')} className="form-input" />
              </div>

              <div className="sm:col-span-6">
                <label htmlFor="doi" className="form-label">DOI</label>
                <input type="text" id="doi" placeholder="10.xxxx/xxxxx" {...register('doi')} className="form-input" />
              </div>

              <div className="sm:col-span-6">
                <label htmlFor="url" className="form-label">URL</label>
                <input type="url" id="url" placeholder="https://" {...register('url')} className="form-input" />
              </div>

              <div className="sm:col-span-6">
                <label htmlFor="keywords" className="form-label">Keywords</label>
                <input type="text" id="keywords" placeholder="machine learning, artificial intelligence, data analysis" {...register('keywords')} className="form-input" />
                <p className="mt-2 text-sm text-gray-500">Separate keywords with commas</p>
              </div>

              <div className="sm:col-span-6">
                <label htmlFor="file-upload" className="form-label">Upload Full Text (PDF)</label>
                <div className="mt-2">
                  <div className="flex items-center justify-center w-full">
                    <label htmlFor="file-upload" className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100">
                      <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        <ArrowUpTrayIcon className="w-10 h-10 mb-3 text-gray-400" />
                        <p className="mb-2 text-sm text-gray-500">
                          <span className="font-semibold">Click to upload</span> or drag and drop
                        </p>
                        <p className="text-xs text-gray-500">PDF (MAX. 10MB)</p>
                      </div>
                      <input 
                        id="file-upload" 
                        type="file" 
                        className="hidden" 
                        accept=".pdf"
                        onChange={handleFileUpload}
                      />
                    </label>
                  </div>
                  {pdfFile && (
                    <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-lg flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <DocumentTextIcon className="h-5 w-5 text-green-600" />
                        <span className="text-sm text-green-800 font-medium">{pdfFile.name}</span>
                      </div>
                      <span className="text-xs text-green-600">Uploaded ✓</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="pt-5">
            <div className="flex justify-end">
              <button type="button" onClick={() => navigate(-1)} className="btn-secondary">Cancel</button>
              <button type="submit" className="btn-primary ml-3">
                <DocumentTextIcon className="-ml-1 mr-2 h-5 w-5" />
                Save Publication
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AddPublication
