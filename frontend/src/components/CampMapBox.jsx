import { useEffect, useRef } from "react";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";

mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN;

export default function CampMapBox({ lng, lat, title }) {
  const mapContainer = useRef(null);
  const mapRef = useRef(null);

  useEffect(() => {
    if (!mapContainer.current || !lng || !lat) return;

    mapRef.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: "mapbox://styles/mapbox/streets-v12",
      center: [lng, lat],
      zoom: 12,
    });

    mapRef.current.addControl(new mapboxgl.NavigationControl());

    new mapboxgl.Marker({ color: "#dc3545" })
      .setLngLat([lng, lat])
      .setPopup(new mapboxgl.Popup().setHTML(`<b>${title}</b>`))
      .addTo(mapRef.current);

    return () => mapRef.current?.remove();
  }, [lng, lat, title]);

  return (
    <div
      ref={mapContainer}
      style={{
        width: "100%",
        height: "360px",
        borderRadius: "14px",
        overflow: "hidden",
      }}
    />
  );
}
