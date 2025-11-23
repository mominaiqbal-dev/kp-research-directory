import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { ChatBubbleLeftIcon, ArrowUturnRightIcon } from '@heroicons/react/24/outline'

export default function CommentBox({ publicationId, comments = [], onAddComment }) {
  const [newComment, setNewComment] = useState('')
  const [showComments, setShowComments] = useState(false)
  const [replyTo, setReplyTo] = useState(null)
  const [replyText, setReplyText] = useState('')
  const { user } = useAuth()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!newComment.trim()) return

    const comment = {
      id: `comment_${Date.now()}`,
      publicationId,
      author: user?.name || 'Anonymous',
      authorEmail: user?.email || '',
      text: newComment,
      timestamp: new Date().toISOString(),
      replies: []
    }

    if (onAddComment) {
      onAddComment(comment)
    }
    setNewComment('')
  }

  const handleReply = (commentId) => {
    if (!replyText.trim()) return

    const reply = {
      id: `reply_${Date.now()}`,
      author: user?.name || 'Anonymous',
      authorEmail: user?.email || '',
      text: replyText,
      timestamp: new Date().toISOString(),
    }

    if (onAddComment) {
      onAddComment(reply, commentId) // Pass commentId as second param
    }
    
    setReplyText('')
    setReplyTo(null)
  }

  return (
    <div className="border-t border-gray-200 dark:border-gray-700 pt-4 mt-4">
      <button
        onClick={() => setShowComments(!showComments)}
        className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400"
      >
        <ChatBubbleLeftIcon className="h-5 w-5" />
        {comments.length} Comments
      </button>

      {showComments && (
        <div className="mt-4 space-y-4">
          {/* Comment List */}
          {comments.length > 0 ? (
            <div className="space-y-3">
              {comments.map((comment) => (
                <div key={comment.id} className="space-y-2">
                  <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-sm text-gray-900 dark:text-white">
                        {comment.author}
                      </span>
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        {new Date(comment.timestamp).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-sm text-gray-700 dark:text-gray-300">{comment.text}</p>
                    
                    {/* Reply Button */}
                    {user && (
                      <button
                        onClick={() => setReplyTo(replyTo === comment.id ? null : comment.id)}
                        className="mt-2 text-xs text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 font-medium flex items-center gap-1"
                      >
                        <ArrowUturnRightIcon className="h-3 w-3" />
                        Reply
                      </button>
                    )}
                  </div>

                  {/* Replies */}
                  {comment.replies && comment.replies.length > 0 && (
                    <div className="ml-8 space-y-2">
                      {comment.replies.map((reply) => (
                        <div
                          key={reply.id}
                          className="bg-gray-100 dark:bg-gray-700 rounded-lg p-3 border-l-2 border-indigo-500"
                        >
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-medium text-sm text-gray-900 dark:text-white">
                              {reply.author}
                            </span>
                            <span className="text-xs text-gray-500 dark:text-gray-400">
                              {new Date(reply.timestamp).toLocaleDateString()}
                            </span>
                          </div>
                          <p className="text-sm text-gray-700 dark:text-gray-300">{reply.text}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Reply Input */}
                  {replyTo === comment.id && user && (
                    <div className="ml-8">
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={replyText}
                          onChange={(e) => setReplyText(e.target.value)}
                          placeholder="Write a reply..."
                          className="flex-1 px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white"
                          onKeyPress={(e) => {
                            if (e.key === 'Enter') handleReply(comment.id)
                          }}
                        />
                        <button
                          onClick={() => handleReply(comment.id)}
                          className="px-4 py-2 bg-indigo-600 text-white text-sm rounded-lg hover:bg-indigo-700"
                        >
                          Reply
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-500 dark:text-gray-400 text-center py-4">
              No comments yet. Be the first to comment!
            </p>
          )}

          {/* Add Comment Form */}
          {user && (
            <form onSubmit={handleSubmit} className="mt-4">
              <textarea
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Write your comment..."
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white resize-none"
                rows={3}
              />
              <button
                type="submit"
                className="mt-2 btn-primary"
                disabled={!newComment.trim()}
              >
                Post Comment
              </button>
            </form>
          )}
        </div>
      )}
    </div>
  )
}
