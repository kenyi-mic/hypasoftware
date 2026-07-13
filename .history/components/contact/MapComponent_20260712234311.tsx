// components/contact/MapComponent.tsx
"use client";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Create custom icon once (outside component for performance)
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

// Office coordinates
const OFFICE_POSITION: [number, number] = [4.8535, 31.6075];
const DEFAULT_ZOOM = 17;

const MapComponent = () => {
  return (
    <MapContainer
      center={OFFICE_POSITION}
      zoom={DEFAULT_ZOOM}
      scrollWheelZoom={true}
      zoomControl={true}
      style={{ height: "100%", width: "100%" }}
      className="z-0"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        // Preload tiles for faster rendering
        keepBuffer={4}
      />
      <Marker position={OFFICE_POSITION} icon={customIcon}>
        <Popup>
          <div className="text-center p-1">
            <strong className="text-sm">Hypasoftware HQ</strong>
            <br />
            <span className="text-xs">
              Tongping Area, Near American Residence
              <br />
              Juba, South Sudan
            </span>
          </div>
        </Popup>
      </Marker>
    </MapContainer>
  );
};

export default MapComponent;
