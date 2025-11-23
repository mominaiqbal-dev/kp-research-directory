import { useState } from 'react'
import { useResearchers } from '../../context/ResearcherContext'
import { useNotification } from '../../context/NotificationContext'
import { 
  UserGroupIcon, 
  ArrowUpIcon, 
  ArrowDownIcon, 
  TrashIcon,
  ArrowDownTrayIcon 
} from '@heroicons/react/24/outline'
import Breadcrumbs from '../../components/Breadcrumbs'

export default function ManageUsers() {
  const { researchers } = useResearchers()
  const { showSuccess, showError } = useNotification()
  const [users, setUsers] = useState([
    { id: 1, name: 'Admin User', email: 'admin@test.com', role: 'admin' },
    { id: 2, name: 'Researcher User', email: 'researcher@test.com', role: 'researcher' },
    { id: 3, name: 'Viewer User', email: 'viewer@test.com', role: 'viewer' },
    ...researchers.slice(0, 5).map((r, i) => ({
      id: 100 + i,
      name: r.name,
      email: r.email || `${r.name.toLowerCase().replace(' ', '.')}@example.com`,
      role: 'researcher'
    }))
  ])

  const promoteUser = (userId) => {
    setUsers(users.map(user => {
      if (user.id === userId) {
        const newRole = user.role === 'viewer' ? 'researcher' : user.role === 'researcher' ? 'admin' : 'admin'
        showSuccess(`${user.name} promoted to ${newRole}`)
        return { ...user, role: newRole }
      }
      return user
    }))
  }

  const demoteUser = (userId) => {
    setUsers(users.map(user => {
      if (user.id === userId) {
        const newRole = user.role === 'admin' ? 'researcher' : user.role === 'researcher' ? 'viewer' : 'viewer'
        showSuccess(`${user.name} demoted to ${newRole}`)
        return { ...user, role: newRole }
      }
      return user
    }))
  }

  const deleteUser = (userId) => {
    if (confirm('Are you sure you want to delete this user?')) {
      setUsers(users.filter(user => user.id !== userId))
      showSuccess('User deleted successfully')
    }
  }

  const exportToCSV = () => {
    const csvData = [
      ['Name', 'Email', 'Role'],
      ...users.map(user => [user.name, user.email, user.role])
    ]
    
    const csvContent = csvData.map(row => row.join(',')).join('\n')
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    const url = URL.createObjectURL(blob)
    
    link.setAttribute('href', url)
    link.setAttribute('download', `users_${new Date().toISOString().split('T')[0]}.csv`)
    link.style.visibility = 'hidden'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    
    showSuccess('User data exported successfully!')
  }

  const getRoleBadgeColor = (role) => {
    switch (role) {
      case 'admin':
        return 'bg-red-100 text-red-800'
      case 'researcher':
        return 'bg-blue-100 text-blue-800'
      case 'viewer':
        return 'bg-green-100 text-green-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="space-y-6">
      <Breadcrumbs />
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Manage Users</h1>
          <p className="mt-2 text-sm text-gray-600">
            Manage user roles and permissions across the platform
          </p>
        </div>
        <button
          onClick={exportToCSV}
          className="inline-flex items-center gap-2 btn-primary"
        >
          <ArrowDownTrayIcon className="h-5 w-5" />
          Export CSV
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-red-100 rounded-full">
              <UserGroupIcon className="h-6 w-6 text-red-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Total Admins</p>
              <p className="text-2xl font-bold text-gray-900">
                {users.filter(u => u.role === 'admin').length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-100 rounded-full">
              <UserGroupIcon className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Total Researchers</p>
              <p className="text-2xl font-bold text-gray-900">
                {users.filter(u => u.role === 'researcher').length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-green-100 rounded-full">
              <UserGroupIcon className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Total Viewers</p>
              <p className="text-2xl font-bold text-gray-900">
                {users.filter(u => u.role === 'viewer').length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  User
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Email
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Role
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-10 w-10 flex-shrink-0">
                        <div className="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center">
                          <span className="text-indigo-600 font-medium">
                            {user.name.charAt(0).toUpperCase()}
                          </span>
                        </div>
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{user.name}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{user.email}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getRoleBadgeColor(user.role)}`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex items-center justify-end gap-2">
                      {user.role !== 'admin' && (
                        <button
                          onClick={() => promoteUser(user.id)}
                          className="text-green-600 hover:text-green-900 p-2 hover:bg-green-50 rounded"
                          title="Promote"
                        >
                          <ArrowUpIcon className="h-5 w-5" />
                        </button>
                      )}
                      {user.role !== 'viewer' && (
                        <button
                          onClick={() => demoteUser(user.id)}
                          className="text-yellow-600 hover:text-yellow-900 p-2 hover:bg-yellow-50 rounded"
                          title="Demote"
                        >
                          <ArrowDownIcon className="h-5 w-5" />
                        </button>
                      )}
                      <button
                        onClick={() => deleteUser(user.id)}
                        className="text-red-600 hover:text-red-900 p-2 hover:bg-red-50 rounded"
                        title="Delete"
                      >
                        <TrashIcon className="h-5 w-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
