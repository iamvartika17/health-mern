import "mapbox-gl/dist/mapbox-gl.css";
import mapboxgl from "mapbox-gl";
import { useEffect, useRef } from "react";

export default function CampClusterMap({ camps = [] }) {
  const mapContainerRef = useRef(null);
  const mapRef = useRef(null);

  useEffect(() => {
    if (!camps || camps.length === 0) return;

    const token = import.meta.env.VITE_MAPBOX_TOKEN;
    if (!token) {
      console.error("Missing VITE_MAPBOX_TOKEN in frontend/.env");
      return;
    }

    mapboxgl.accessToken = token;

    if (mapRef.current) return;

    mapRef.current = new mapboxgl.Map({
      container: mapContainerRef.current,
      style: "mapbox://styles/mapbox/streets-v12",
      center: [78.9629, 20.5937], // India
      zoom: 4,
    });

    mapRef.current.addControl(new mapboxgl.NavigationControl());

    // Add markers
    camps.forEach((camp) => {
      if (!camp?.location?.coordinates) return;
      const [lng, lat] = camp.location.coordinates;
      if (!lng || !lat) return;

      new mapboxgl.Marker()
        .setLngLat([lng, lat])
        .setPopup(
          new mapboxgl.Popup({ offset: 25 }).setHTML(
            `<b>${camp.title}</b><br/>${camp.address}`
          )
        )
        .addTo(mapRef.current);
    });
    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, [camps]);

  return (
    <div
      ref={mapContainerRef}
      style={{
        width: "100%",
        height: "420px",
        borderRadius: "12px",
        overflow: "hidden",
      }}
    />
  );
}