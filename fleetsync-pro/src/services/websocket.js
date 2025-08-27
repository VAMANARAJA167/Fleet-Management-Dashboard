// src/services/websocket.js
class WebSocketService {
  constructor() {
    this.listeners = {}
    this.isConnected = false
    this.simulationInterval = null
  }

  connect() {
    console.log('Connecting to WebSocket server...')
    this.isConnected = true
    
    // Start simulation
    this.startSimulation()
    
    return Promise.resolve()
  }

  startSimulation() {
    this.simulationInterval = setInterval(() => {
      if (this.listeners['vehicleUpdate']) {
        const mockData = this.generateMockVehicleData()
        this.listeners['vehicleUpdate'](mockData)
      }
    }, 5000)
  }

  generateMockVehicleData() {
    const vehicles = [
      { 
        id: 1, 
        name: 'DL-01-AB-1234', 
        status: Math.random() > 0.7 ? 'moving' : (Math.random() > 0.5 ? 'idle' : 'offline'), 
        latitude: 12.9716 + (Math.random() - 0.5) * 0.1, 
        longitude: 77.5946 + (Math.random() - 0.5) * 0.1, 
        speed: Math.floor(Math.random() * 60) + 20,
        driver: 'Raj Kumar',
        fuel: Math.floor(Math.random() * 100),
        lastUpdate: new Date()
      },
      { 
        id: 2, 
        name: 'DL-02-CD-5678', 
        status: Math.random() > 0.7 ? 'moving' : (Math.random() > 0.5 ? 'idle' : 'offline'), 
        latitude: 12.9716 + (Math.random() - 0.5) * 0.1, 
        longitude: 77.5946 + (Math.random() - 0.5) * 0.1, 
        speed: Math.random() > 0.8 ? Math.floor(Math.random() * 60) + 20 : 0,
        driver: 'Priya Sharma',
        fuel: Math.floor(Math.random() * 100),
        lastUpdate: new Date()
      },
      { 
        id: 3, 
        name: 'DL-03-EF-9012', 
        status: Math.random() > 0.8 ? 'moving' : (Math.random() > 0.6 ? 'idle' : 'offline'), 
        latitude: 12.9716 + (Math.random() - 0.5) * 0.1, 
        longitude: 77.5946 + (Math.random() - 0.5) * 0.1, 
        speed: Math.random() > 0.7 ? Math.floor(Math.random() * 60) + 20 : 0,
        driver: 'Vikash Patel',
        fuel: Math.floor(Math.random() * 100),
        lastUpdate: new Date()
      }
    ]
    
    return {
      type: 'vehicleUpdate',
      timestamp: new Date().toISOString(),
      vehicles: vehicles
    }
  }

  on(event, callback) {
    this.listeners[event] = callback
  }

  disconnect() {
    if (this.simulationInterval) {
      clearInterval(this.simulationInterval)
    }
    this.isConnected = false
    console.log('Disconnected from WebSocket server')
  }
}

export default new WebSocketService()