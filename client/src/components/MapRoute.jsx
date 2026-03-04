import React, { useState } from "react";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import "leaflet/dist/leaflet.css";

function MapRoute() {
  const [stops, setStops] = useState([]);

  // This "Prototype" feature allows us to gather coordinates visually
  const LocationMarker = () => {
    useMapEvents({
      click(e) {
        const { lat, lng } = e.latlng;
        setStops([...stops, { lat, lng, id: Date.now() }]);
      },
    });
    return null;
  };

  return (
    <div className="h-screen w-full">
      <h2 className="p-4 bg-gray-800 text-white text-center">
        Logistics Optimizer Prototype (RAD Phase 2)
      </h2>
      <MapContainer center={[12.9716, 77.5946]} zoom={13} className="h-full">
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <LocationMarker />
        {stops.map((stop) => (
          <Marker key={stop.id} position={[stop.lat, stop.lng]} />
        ))}
      </MapContainer>
      <div className="absolute bottom-10 left-10 z-[1000] bg-white p-4 rounded shadow">
        <p>Stops Collected: **{stops.length}**</p>
        <button className="bg-blue-600 text-white px-4 py-2 mt-2 rounded">
          Calculate Optimal Route (C++ Engine)
        </button>
      </div>
    </div>
  );
}

export default MapRoute;
