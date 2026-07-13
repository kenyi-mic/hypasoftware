// components/contact/OfficeMap.tsx
"use client";

import { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Fix for default marker icons in Next.js
const fixLeafletIcon = () => {
  delete (L.Icon.Default.prototype as any)._getIconUrl;
  L.Icon.Default.mergeOptions({
    iconRetinaUrl:
      "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
    iconUrl:
      "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
    shadowUrl:
      "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
  });
};

// Custom blue marker icon
const createCustomIcon = () => {
  return new L.Icon({
    iconUrl:
      "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
    iconRetinaUrl:
      "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
    shadowUrl:
      "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41],
  });
};

const OfficeMap = () => {
  // Office coordinates for Tongping, Juba, South Sudan
  const officePosition: [number, number] = [4.8535, 31.6075];
  const zoom = 16;

  useEffect(() => {
    fixLeafletIcon();
  }, []);

  const handleOpenInGoogleMaps = () => {
    window.open(
      `https://www.google.com/maps?q=${officePosition[0]},${officePosition[1]}`,
      "_blank",
    );
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 overflow-hidden">
      <div className="p-6 lg:p-8">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Our Location
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Visit our office in Juba, South Sudan
        </p>

        {/* Interactive Map */}
        <div className="rounded-xl overflow-hidden border-2 border-gray-200 dark:border-gray-700 mb-6 shadow-lg">
          <div style={{ height: "400px", width: "100%" }}>
            <MapContainer
              center={officePosition}
              zoom={zoom}
              scrollWheelZoom={false}
              style={{ height: "100%", width: "100%" }}
              className="z-0"
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <Marker position={officePosition} icon={createCustomIcon()}>
                <Popup>
                  <div className="text-center">
                    <strong>Hypasoftware HQ</strong>
                    <br />
                    Tongping Area, Near American Residence
                    <br />
                    Juba, South Sudan
                  </div>
                </Popup>
              </Marker>
            </MapContainer>
          </div>
        </div>

        {/* Open in Google Maps Button */}
        <button
          onClick={handleOpenInGoogleMaps}
          className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0C7.802 0 4 3.403 4 7.602C4 12.8 12 24 12 24s8-11.2 8-16.398C20 3.403 16.199 0 12 0zm0 11a3 3 0 110-6 3 3 0 010 6z" />
          </svg>
          Open in Google Maps
        </button>

        {/* Address Details */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-gray-950 rounded-xl p-4 border border-gray-200 dark:border-gray-800">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
              Office Address
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
              Tongping Area
              <br />
              Near American Residence
              <br />
              Juba, Central Equatoria
              <br />
              South Sudan
            </p>
          </div>
          <div className="bg-white dark:bg-gray-950 rounded-xl p-4 border border-gray-200 dark:border-gray-800">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
              Office Hours
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
              Monday - Friday: 8:00 AM - 6:00 PM
              <br />
              Saturday: 9:00 AM - 2:00 PM
              <br />
              Sunday: Closed
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OfficeMap;
