// src/hooks/useWebSocket.js
import { useState, useEffect } from 'react'
import WebSocketService from '../services/websocket'

export const useWebSocket = () => {
  const [data, setData] = useState(null)
  const [connected, setConnected] = useState(false)

  useEffect(() => {
    const connect = async () => {
      try {
        await WebSocketService.connect()
        setConnected(true)
        
        WebSocketService.on('vehicleUpdate', (newData) => {
          setData(newData)
        })
      } catch (error) {
        console.error('WebSocket connection failed:', error)
      }
    }

    connect()

    return () => {
      WebSocketService.disconnect()
      setConnected(false)
    }
  }, [])

  return { data, connected }
}

export default useWebSocket