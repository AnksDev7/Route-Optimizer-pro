import "leaflet/dist/leaflet.css";
import React, { useState, useEffect } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Polyline,
  useMapEvents,
} from "react-leaflet";
import axios from "axios";
import "leaflet/dist/leaflet.css";

// Fix for default marker icons in Leaflet + React
import L from "leaflet";
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

function MapRoute() {
  const [stops, setStops] = useState([]);
  const [optimizedPath, setOptimizedPath] = useState([]);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);

  // Fetch history on load
  useEffect(() => {
    axios
      .get("http://localhost:3000/api/route/history")
      .then((res) => setHistory(res.data));
  }, []);

  const saveCurrentRoute = async () => {
    if (optimizedPath.length === 0) return;
    try {
      const routeData = {
        stops: stops,
        path: optimizedPath.map((p) => ({ lat: p[0], lng: p[1] })),
        name: `Delivery-${Date.now().toString().slice(-4)}`,
      };
      const res = await axios.post(
        "http://localhost:3000/api/route/save",
        routeData,
      );
      setHistory([res.data.route, ...history]);
      alert("Route saved to Database!");
    } catch (err) {
      console.error(err);
    }
  };

  const handleSmartSequence = async () => {
    if (stops.length < 3)
      return alert("Add at least 3 points for smart sequencing!");

    setLoading(true);
    try {
      const response = await axios.post("http://localhost:3000/api/route/tsp", {
        stops: stops,
        startId: stops[0].id, // Assuming the first point clicked is the warehouse
      });

      if (response.data.success) {
        const ordered = response.data.orderedPath;
        const pathCoords = ordered.map((stop) => [stop.lat, stop.lng]);

        setOptimizedPath(pathCoords);
        // Optional: Update the markers on the map to show the new order
        setStops(ordered);
      }
    } catch (err) {
      console.error("TSP optimization failed:", err);
    } finally {
      setLoading(false);
    }
  };

  // Capture clicks to add stops
  const LocationMarker = () => {
    useMapEvents({
      click(e) {
        const newStop = {
          id: `node-${Date.now()}`,
          lat: e.latlng.lat,
          lng: e.latlng.lng,
        };
        setStops((prev) => [...prev, newStop]);
      },
    });
    return null;
  };

  const handleOptimize = async () => {
    if (stops.length < 2) return alert("Add at least 2 points!");

    setLoading(true);
    try {
      const response = await axios.post(
        "http://localhost:3000/api/route/optimize",
        {
          stops: stops,
          startId: stops[0].id,
          endId: stops[stops.length - 1].id,
        },
      );

      if (response.data.success) {
        // The backend returns an ordered array of stop objects
        const pathCoords = response.data.path.map((stop) => [
          stop.lat,
          stop.lng,
        ]);
        setOptimizedPath(pathCoords);
      }
    } catch (err) {
      console.error("Optimization failed:", err);
    } finally {
      setLoading(false);
    }
  };

  const clearMap = () => {
    setStops([]);
    setOptimizedPath([]);
  };

  return (
    <div className="relative h-screen w-full">
      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-[1000] flex gap-4 bg-white p-4 rounded-lg shadow-xl">
        <button
          onClick={handleOptimize}
          disabled={loading}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-md font-bold transition"
        >
          {loading ? "Calculating..." : "🚀 Optimize Route"}
        </button>

        <button
          onClick={handleSmartSequence}
          disabled={loading}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-md font-bold transition"
        >
          {loading ? "Calculating..." : "smart sequence"}
        </button>
        <button
          onClick={saveCurrentRoute}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-md font-bold transition"
        >
          Save Route
        </button>

        <button
          onClick={clearMap}
          className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-2 rounded-md font-bold transition"
        >
          Clear
        </button>
      </div>

      {/* History Panel */}
      {history.length > 0 && (
        <div className="absolute top-20 right-4 z-[1000] bg-white p-4 rounded-lg shadow-xl max-h-60 overflow-y-auto">
          <h3 className="font-bold mb-2">Route History</h3>
          {history.map((route, index) => (
            <div key={index} className="text-sm mb-1">
              {route.name} ({route.stops.length} stops)
            </div>
          ))}
        </div>
      )}

      <MapContainer
        center={[12.9716, 77.5946]}
        zoom={13}
        style={{ height: "90vh", width: "100%" }} // Add this inline style
      >
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <LocationMarker />

        {/* Render individual markers */}
        {stops.map((stop) => (
          <Marker key={stop.id} position={[stop.lat, stop.lng]} />
        ))}

        {/* Render the optimized path line */}
        {optimizedPath.length > 0 && (
          <Polyline
            positions={optimizedPath}
            color="blue"
            weight={5}
            opacity={0.7}
            dashArray="10, 10"
          />
        )}
      </MapContainer>
    </div>
  );
}

export default MapRoute;
