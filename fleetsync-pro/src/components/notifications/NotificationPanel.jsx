// src/components/notifications/NotificationPanel.jsx
import React, { useState, useEffect } from 'react'

const NotificationPanel = () => {
  const [notifications, setNotifications] = useState([
    { id: 1, type: 'warning', message: 'Vehicle DL-02-CD-5678 low fuel', time: '2 min ago' },
    { id: 2, type: 'info', message: 'New delivery assigned', time: '5 min ago' },
    { id: 3, type: 'error', message: 'Maintenance due for DL-03-EF-9012', time: '1 hour ago' }
  ])

  return (
    <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-xl z-50">
      <div className="p-4 border-b border-gray-200">
        <h3 className="text-lg font-semibold">Notifications</h3>
      </div>
      <div className="max-h-96 overflow-y-auto">
        {notifications.map(notification => (
          <div key={notification.id} className="p-4 border-b border-gray-100 hover:bg-gray-50">
            <div className="flex items-start">
              <div className={`flex-shrink-0 w-3 h-3 rounded-full mt-1 ${
                notification.type === 'warning' ? 'bg-yellow-400' :
                notification.type === 'error' ? 'bg-red-400' : 'bg-blue-400'
              }`}></div>
              <div className="ml-3">
                <p className="text-sm text-gray-900">{notification.message}</p>
                <p className="text-xs text-gray-500 mt-1">{notification.time}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}