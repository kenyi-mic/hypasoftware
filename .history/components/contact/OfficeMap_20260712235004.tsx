// components/contact/OfficeMap.tsx
"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Leaf from "leaflet/dist/leaflet.css"; // Import CSS for Leaflet

// Dynamically import the entire map with SSR disabled for fast loading
const MapContainer = dynamic(
  () =>
    import("react-leaflet").then((mod) => {
      // Import CSS only on client side
      import("leaflet/dist/leaflet.css");
      return {
        default: () => {
          const L = Leaf;

          // Create custom blue marker icon
          const customIcon = new L.Icon({
            iconUrl:
              "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png",
            shadowUrl:
              "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
            iconSize: [25, 41],
            iconAnchor: [12, 41],
            popupAnchor: [1, -34],
            shadowSize: [41, 41],
          });

          const officePosition: [number, number] = [4.8535, 31.6075];

          return (
            <mod.MapContainer
              center={officePosition}
              zoom={17}
              scrollWheelZoom={true}
              zoomControl={true}
              style={{ height: "100%", width: "100%" }}
              className="z-0"
            >
              <mod.TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                keepBuffer={4}
              />
              <mod.Marker position={officePosition} icon={customIcon}>
                <mod.Popup>
                  <div className="text-center p-1">
                    <strong className="text-sm">Hypasoftware HQ</strong>
                    <br />
                    <span className="text-xs">
                      Tongping Area, Near American Residence
                      <br />
                      Juba, South Sudan
                    </span>
                  </div>
                </mod.Popup>
              </mod.Marker>
            </mod.MapContainer>
          );
        },
      };
    }),
  {
    ssr: false,
    loading: () => (
      <div className="h-full w-full flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950/30 dark:to-purple-950/30">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-600 dark:text-gray-400 font-medium">
            Loading map...
          </p>
        </div>
      </div>
    ),
  },
);

const OfficeMap = () => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleOpenInGoogleMaps = () => {
    window.open("https://www.google.com/maps?q=4.8535,31.6075", "_blank");
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 overflow-hidden">
      {/* Full-frame Map */}
      <div className="relative h-[500px] w-full">
        {isMounted ? (
          <MapContainer />
        ) : (
          <div className="h-full w-full flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950/30 dark:to-purple-950/30">
            <div className="text-center">
              <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4" />
              <p className="text-gray-600 dark:text-gray-400 font-medium">
                Loading map...
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Info bar below map */}
      <div className="bg-white dark:bg-gray-950 border-t border-gray-200 dark:border-gray-800 p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center flex-shrink-0">
            <svg
              className="w-5 h-5 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white">
              Hypasoftware HQ
            </h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              Tongping Area, Near American Residence, Juba, South Sudan
            </p>
            <p className="text-gray-400 dark:text-gray-500 text-xs mt-1">
              Mon-Fri: 8AM-6PM • Sat: 9AM-2PM • Sun: Closed
            </p>
          </div>
        </div>

        <button
          onClick={handleOpenInGoogleMaps}
          className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-semibold rounded-xl hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 whitespace-nowrap flex-shrink-0"
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0C7.802 0 4 3.403 4 7.602C4 12.8 12 24 12 24s8-11.2 8-16.398C20 3.403 16.199 0 12 0zm0 11a3 3 0 110-6 3 3 0 010 6z" />
          </svg>
          Open in Google Maps
        </button>
      </div>
    </div>
  );
};

export default OfficeMap;
