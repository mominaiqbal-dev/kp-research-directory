import { createContext, useContext, useState, useEffect } from 'react'
import { useAuth } from './AuthContext'
import { useNotification } from './NotificationContext'

const SocialContext = createContext()

export const useSocial = () => {
  const context = useContext(SocialContext)
  if (!context) {
    throw new Error('useSocial must be used within SocialProvider')
  }
  return context
}

export const SocialProvider = ({ children }) => {
  const { user } = useAuth()
  const { showSuccess, showInfo } = useNotification()
  
  // Messages state
  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem('messages')
    return saved ? JSON.parse(saved) : []
  })
  
  // Follows state
  const [follows, setFollows] = useState(() => {
    const saved = localStorage.getItem('follows')
    return saved ? JSON.parse(saved) : {}
  })
  
  // Notifications state
  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem('notifications')
    return saved ? JSON.parse(saved) : []
  })

  // Save to localStorage whenever state changes
  useEffect(() => {
    localStorage.setItem('messages', JSON.stringify(messages))
  }, [messages])

  useEffect(() => {
    localStorage.setItem('follows', JSON.stringify(follows))
  }, [follows])

  useEffect(() => {
    localStorage.setItem('notifications', JSON.stringify(notifications))
  }, [notifications])

  // Send message
  const sendMessage = (toId, toName, message) => {
    const newMessage = {
      id: `msg_${Date.now()}`,
      from: user?.email,
      fromName: user?.name,
      to: toId,
      toName: toName,
      message: message,
      timestamp: new Date().toISOString(),
      read: false
    }
    setMessages([...messages, newMessage])
    showSuccess('Message sent successfully!')
  }

  // Mark message as read
  const markAsRead = (messageId) => {
    setMessages(messages.map(msg => 
      msg.id === messageId ? { ...msg, read: true } : msg
    ))
  }

  // Get conversation between two users
  const getConversation = (userId) => {
    return messages.filter(msg => 
      (msg.from === user?.email && msg.to === userId) ||
      (msg.to === user?.email && msg.from === userId)
    ).sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp))
  }

  // Get all conversations for current user
  const getMyConversations = () => {
    if (!user) return []
    
    const conversationMap = new Map()
    
    messages.forEach(msg => {
      let otherUserId, otherUserName
      
      if (msg.from === user.email) {
        otherUserId = msg.to
        otherUserName = msg.toName
      } else if (msg.to === user.email) {
        otherUserId = msg.from
        otherUserName = msg.fromName
      } else {
        return
      }
      
      if (!conversationMap.has(otherUserId) || 
          new Date(msg.timestamp) > new Date(conversationMap.get(otherUserId).timestamp)) {
        conversationMap.set(otherUserId, {
          userId: otherUserId,
          userName: otherUserName,
          lastMessage: msg.message,
          timestamp: msg.timestamp,
          unread: msg.to === user.email && !msg.read
        })
      }
    })
    
    return Array.from(conversationMap.values()).sort((a, b) => 
      new Date(b.timestamp) - new Date(a.timestamp)
    )
  }

  // Get unread message count
  const getUnreadCount = () => {
    if (!user) return 0
    return messages.filter(msg => msg.to === user.email && !msg.read).length
  }

  // Follow/Unfollow
  const toggleFollow = (userId, userName) => {
    const userFollows = follows[user?.email] || []
    const isFollowing = userFollows.includes(userId)
    
    if (isFollowing) {
      // Unfollow
      setFollows({
        ...follows,
        [user.email]: userFollows.filter(id => id !== userId)
      })
      showInfo(`Unfollowed ${userName}`)
    } else {
      // Follow
      setFollows({
        ...follows,
        [user.email]: [...userFollows, userId]
      })
      
      // Create notification for the followed user
      const notification = {
        id: `notif_${Date.now()}`,
        type: 'follow',
        from: user.email,
        fromName: user.name,
        to: userId,
        message: `${user.name} started following you`,
        timestamp: new Date().toISOString(),
        read: false
      }
      setNotifications([...notifications, notification])
      showSuccess(`You are now following ${userName}!`)
    }
  }

  // Check if following
  const isFollowing = (userId) => {
    if (!user) return false
    const userFollows = follows[user.email] || []
    return userFollows.includes(userId)
  }

  // Get followers count for a user
  const getFollowersCount = (userId) => {
    return Object.values(follows).filter(followList => 
      followList.includes(userId)
    ).length
  }

  // Get following count for current user
  const getFollowingCount = () => {
    if (!user) return 0
    return (follows[user.email] || []).length
  }

  // Get notifications for current user
  const getMyNotifications = () => {
    if (!user) return []
    return notifications
      .filter(notif => notif.to === user.email)
      .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
  }

  // Get unread notifications count
  const getUnreadNotificationsCount = () => {
    if (!user) return 0
    return notifications.filter(notif => notif.to === user.email && !notif.read).length
  }

  // Mark notification as read
  const markNotificationAsRead = (notifId) => {
    setNotifications(notifications.map(notif =>
      notif.id === notifId ? { ...notif, read: true } : notif
    ))
  }

  // Mark all notifications as read
  const markAllNotificationsAsRead = () => {
    setNotifications(notifications.map(notif =>
      notif.to === user?.email ? { ...notif, read: true } : notif
    ))
  }

  const value = {
    // Messages
    messages,
    sendMessage,
    markAsRead,
    getConversation,
    getMyConversations,
    getUnreadCount,
    
    // Follows
    toggleFollow,
    isFollowing,
    getFollowersCount,
    getFollowingCount,
    
    // Notifications
    notifications,
    getMyNotifications,
    getUnreadNotificationsCount,
    markNotificationAsRead,
    markAllNotificationsAsRead
  }

  return (
    <SocialContext.Provider value={value}>
      {children}
    </SocialContext.Provider>
  )
}
