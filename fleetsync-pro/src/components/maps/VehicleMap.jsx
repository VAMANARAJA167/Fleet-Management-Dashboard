// src/components/maps/VehicleMap.jsx
import React from 'react'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'

// Fix for default marker icons
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
})

const VehicleMap = React.memo(({ vehicles = [] }) => {
  const defaultCenter = [12.9716, 77.5946]
  const defaultZoom = 12

  return (
    <div className="h-96 w-full rounded-xl overflow-hidden shadow-lg relative">
      <MapContainer 
        center={defaultCenter} 
        zoom={defaultZoom} 
        style={{ height: '100%', width: '100%' }}
        className="z-0"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {vehicles.map((vehicle) => (
          <Marker 
            key={vehicle.id} 
            position={[vehicle.latitude, vehicle.longitude]}
          >
            <Popup>
              <div className="font-medium text-gray-900">{vehicle.name}</div>
              <div className="text-sm text-gray-600">Driver: {vehicle.driver}</div>
              <div className="text-sm text-gray-600">Status: 
                <span className={`ml-1 px-2 py-1 rounded-full text-xs ${
                  vehicle.status === 'moving' ? 'bg-green-100 text-green-800' :
                  vehicle.status === 'idle' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {vehicle.status}
                </span>
              </div>
              <div className="text-sm text-gray-600">Speed: {vehicle.speed} km/h</div>
              <div className="text-sm text-gray-600">Fuel: {vehicle.fuel}%</div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  )
})

export default VehicleMap