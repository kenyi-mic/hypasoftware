// components/contact/LeafletMap.tsx
"use client";

import { useEffect, useRef } from "react";
import type { Map as LeafletMapInstance } from "leaflet";

const LeafletMap = () => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<LeafletMapInstance | null>(null);

  useEffect(() => {
    const mapInstance = mapInstanceRef;

    const initMap = async () => {
      // Load Leaflet CSS manually
      if (!document.querySelector('link[href*="leaflet/dist/leaflet.css"]')) {
        const linkElement = document.createElement("link");
        linkElement.rel = "stylesheet";
        linkElement.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
        document.head.appendChild(linkElement);
      }

      const L = await import("leaflet");

      if (!mapRef.current || mapInstance.current) return;

      const officePosition: [number, number] = [4.8439, 31.5961];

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

      const map = L.map(mapRef.current).setView(officePosition, 17);

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      }).addTo(map);

      const marker = L.marker(officePosition, { icon: customIcon }).addTo(map);

      marker.bindPopup(`
        <div style="text-align: center; padding: 4px;">
          <strong style="font-size: 14px;">Hypasoftware HQ</strong>
          <br/>
          <span style="font-size: 12px;">
            Kololo, Near American Residence<br/>
            Ahead of Cooperative Bank<br/>
            Juba, South Sudan
          </span>
        </div>
      `);

      mapInstance.current = map;
    };

    initMap();

    // Cleanup
    return () => {
      if (mapInstance.current) {
        mapInstance.current.remove();
        mapInstance.current = null;
      }
    };
  }, []);

  return (
    <div
      ref={mapRef}
      style={{ height: "100%", width: "100%" }}
      className="z-0"
    />
  );
};

export default LeafletMap;
