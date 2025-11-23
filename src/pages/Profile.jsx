import { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { 
  EnvelopeIcon, 
  PhoneIcon, 
  AcademicCapIcon, 
  BookOpenIcon,
  ChatBubbleLeftRightIcon,
  UserPlusIcon,
  UserMinusIcon,
  PencilSquareIcon
} from '@heroicons/react/24/outline'
import { useAuth } from '../context/AuthContext'
import { useResearchers } from '../context/ResearcherContext'
import { useSocial } from '../context/SocialContext'
import ChatBox from '../components/ChatBox'
import CommentBox from '../components/CommentBox'

const Profile = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const { researchers, deleteResearcher } = useResearchers()
  const { toggleFollow, isFollowing: checkIsFollowing, getFollowersCount } = useSocial()
  const researcher = researchers.find(r => String(r.id) === String(id))
  
  // Chat and Follow states
  const [chatOpen, setChatOpen] = useState(false)
  const [comments, setComments] = useState({})
  
  const isFollowing = checkIsFollowing(id)
  const followersCount = getFollowersCount(id)

  if (!researcher) {
    return (
      <div className="container py-12">
        <div className="mx-auto max-w-xl rounded-xl border border-gray-200 bg-white p-8 text-center shadow">
          <h1 className="text-2xl font-semibold text-gray-900">Researcher not found</h1>
          <p className="mt-2 text-gray-600">The profile you are looking for does not exist.</p>
          <Link to="/directory" className="btn-primary mt-6 inline-block">Back to Directory</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="overflow-hidden rounded-xl bg-white dark:bg-black shadow">
      <div className="bg-indigo-50 dark:bg-gray-900 px-6 py-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col items-start md:flex-row md:items-center">
            <div className="mb-6 flex-shrink-0 md:mb-0 md:mr-8">
              <img className="h-40 w-40 rounded-full border-4 border-white shadow-lg" src={researcher.image} alt={researcher.name} />
            </div>
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{researcher.name}</h1>
              <p className="text-xl font-medium text-indigo-600 dark:text-indigo-400">{researcher.title}</p>
              <p className="mt-1 text-lg text-gray-700 dark:text-gray-300">{researcher.department}</p>
              <p className="text-gray-600 dark:text-gray-400">{researcher.university}</p>

              <div className="mt-4 flex flex-wrap gap-4">
                <a href={`mailto:${researcher.email}`} className="inline-flex items-center text-sm text-gray-700 hover:text-indigo-600">
                  <EnvelopeIcon className="mr-1.5 h-5 w-5" />
                  {researcher.email}
                </a>
                <a href={`tel:${researcher.phone}`} className="inline-flex items-center text-sm text-gray-700 hover:text-indigo-600">
                  <PhoneIcon className="mr-1.5 h-5 w-5" />
                  {researcher.phone}
                </a>
              </div>

              {/* Follow and Chat Actions for all users */}
              {user && (
                <div className="mt-4 flex flex-wrap gap-3">
                  <button
                    onClick={() => toggleFollow(id, researcher.name)}
                    className={`inline-flex items-center px-4 py-2 rounded-lg font-medium transition ${
                      isFollowing 
                        ? 'bg-gray-200 text-gray-700 hover:bg-gray-300' 
                        : 'bg-indigo-600 text-white hover:bg-indigo-700'
                    }`}
                  >
                    {isFollowing ? (
                      <>
                        <UserMinusIcon className="h-5 w-5 mr-2" />
                        Following
                      </>
                    ) : (
                      <>
                        <UserPlusIcon className="h-5 w-5 mr-2" />
                        Follow
                      </>
                    )}
                    <span className="ml-2">({followersCount})</span>
                  </button>

                  <button
                    onClick={() => setChatOpen(true)}
                    className="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition"
                  >
                    <ChatBubbleLeftRightIcon className="h-5 w-5 mr-2" />
                    Send Message
                  </button>
                </div>
              )}

              {/* Edit Button - Only for own profile OR admin */}
              {user && (
                <div className="mt-4 flex gap-3">
                  {/* Show Edit button if viewing own profile */}
                  {user.email === researcher.email && (
                    <Link 
                      to={`/edit-researcher/${researcher.id}`} 
                      className="inline-flex items-center px-4 py-2 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition"
                    >
                      <PencilSquareIcon className="h-5 w-5 mr-2" />
                      Edit My Profile
                    </Link>
                  )}
                  
                  {/* Admin can delete any profile */}
                  {user.role === 'admin' && (
                    <>
                      {user.email !== researcher.email && (
                        <Link 
                          to={`/edit-researcher/${researcher.id}`} 
                          className="inline-flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition"
                        >
                          <PencilSquareIcon className="h-5 w-5 mr-2" />
                          Edit Profile
                        </Link>
                      )}
                      <button
                        onClick={() => {
                          if (confirm('Are you sure you want to delete this researcher?')) {
                            deleteResearcher(researcher.id)
                            navigate('/directory')
                          }
                        }}
                        className="inline-flex items-center rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-red-700"
                      >
                        Delete
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="space-y-8 lg:col-span-2">
            <section>
              <h2 className="mb-4 flex items-center text-2xl font-bold text-gray-900 dark:text-white">
                <AcademicCapIcon className="mr-2 h-6 w-6 text-indigo-600" />
                About
              </h2>
              <div className="rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-black p-6">
                <p className="leading-relaxed text-gray-700 dark:text-gray-300">{researcher.bio}</p>
              </div>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold text-gray-900 dark:text-white">Research Interests</h2>
              <div className="flex flex-wrap gap-2">
                {researcher.researchInterests?.map((interest, i) => (
                  <span key={i} className="inline-flex items-center rounded-full bg-indigo-100 dark:bg-indigo-900 px-3 py-1 text-sm font-medium text-indigo-800 dark:text-indigo-200">
                    {interest}
                  </span>
                ))}
              </div>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold text-gray-900 dark:text-white">Education</h2>
              <div className="divide-y divide-gray-200 dark:divide-gray-700 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-black">
                {researcher.education?.map((edu, idx) => (
                  <div key={idx} className="p-4 hover:bg-gray-50 dark:hover:bg-gray-900">
                    <h3 className="font-medium text-gray-900 dark:text-white">{edu.degree}</h3>
                    <p className="text-gray-600 dark:text-gray-300">{edu.institution}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{edu.year}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <div className="mb-4 flex items-center justify-between">
                <h2 className="flex items-center text-2xl font-bold text-gray-900 dark:text-white">
                  <BookOpenIcon className="mr-2 h-6 w-6 text-indigo-600" />
                  Publications
                </h2>
                {/* Only Admin and Researcher can add publications */}
                {user && (user.role === 'admin' || user.role === 'researcher') && (
                  <Link
                    to={`/add-publication?researcherId=${id}`}
                    className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                  >
                    Add Publication
                  </Link>
                )}
              </div>
              <div className="divide-y divide-gray-200 dark:divide-gray-700 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-black">
                {researcher.publications && researcher.publications.length > 0 ? (
                  researcher.publications.map((pub) => (
                    <div key={pub.id} className="p-4 hover:bg-gray-50 dark:hover:bg-gray-900">
                      <h3 className="text-lg font-medium text-indigo-600 dark:text-indigo-400">{pub.title}</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-300">{pub.authors}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{pub.journal}, {pub.year}</p>
                      <a href={`https://doi.org/${pub.doi}`} target="_blank" rel="noopener noreferrer" className="text-sm text-indigo-600 hover:underline">
                        DOI: {pub.doi}
                      </a>
                      
                      {/* Comments Section */}
                      <CommentBox 
                        publicationId={pub.id}
                        comments={comments[pub.id] || []}
                        onAddComment={(comment, parentCommentId) => {
                          if (parentCommentId) {
                            // This is a reply
                            setComments({
                              ...comments,
                              [pub.id]: (comments[pub.id] || []).map(c =>
                                c.id === parentCommentId
                                  ? { ...c, replies: [...(c.replies || []), comment] }
                                  : c
                              )
                            })
                          } else {
                            // This is a new comment
                            setComments({
                              ...comments,
                              [pub.id]: [...(comments[pub.id] || []), comment]
                            })
                          }
                        }}
                      />
                    </div>
                  ))
                ) : (
                  <div className="p-8 text-center text-gray-500">
                    No publications yet
                  </div>
                )}
              </div>
            </section>
          </div>

          <div className="space-y-8">
            <section className="rounded-xl bg-indigo-50 dark:bg-gray-900 p-6">
              <h3 className="mb-4 text-lg font-medium text-gray-900 dark:text-white">Contact Information</h3>
              <dl className="space-y-4">
                <div>
                  <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">Email</dt>
                  <dd className="mt-1 text-sm text-gray-900 dark:text-white">
                    <a href={`mailto:${researcher.email}`} className="hover:text-indigo-600">{researcher.email}</a>
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">Phone</dt>
                  <dd className="mt-1 text-sm text-gray-900 dark:text-white">
                    <a href={`tel:${researcher.phone}`} className="hover:text-indigo-600">{researcher.phone}</a>
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">Office</dt>
                  <dd className="mt-1 text-sm text-gray-900 dark:text-white">Room 42, Computer Science Department</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">Office Hours</dt>
                  <dd className="mt-1 text-sm text-gray-900 dark:text-white">Mon & Wed, 2:00 PM - 4:00 PM</dd>
                </div>
              </dl>
            </section>

            <section className="rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-black p-6">
              <h3 className="mb-4 text-lg font-medium text-gray-900 dark:text-white">Research Metrics</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-lg bg-indigo-50 dark:bg-indigo-900 p-3 text-center">
                  <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">42</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">Publications</div>
                </div>
                <div className="rounded-lg bg-indigo-50 dark:bg-indigo-900 p-3 text-center">
                  <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">1,248</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">Citations</div>
                </div>
                <div className="rounded-lg bg-indigo-50 dark:bg-indigo-900 p-3 text-center">
                  <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">32</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">h-index</div>
                </div>
                <div className="rounded-lg bg-indigo-50 dark:bg-indigo-900 p-3 text-center">
                  <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">45</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">i10-index</div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
      
      {/* Chat Box */}
      <ChatBox 
        isOpen={chatOpen} 
        onClose={() => setChatOpen(false)}
        recipientId={researcher.id}
        recipientName={researcher.name}
      />
    </div>
  )
}

export default Profile
