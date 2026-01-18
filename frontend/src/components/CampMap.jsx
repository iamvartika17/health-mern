import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";

export default function CampMap({ lat, lng, title }) {
  return (
    <div style={{ height: "350px", width: "100%", marginTop: "15px" }}>
      <MapContainer center={[lat, lng]} zoom={13} style={{ height: "100%" }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <Marker position={[lat, lng]}>
          <Popup>
            <b>{title}</b>
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}
