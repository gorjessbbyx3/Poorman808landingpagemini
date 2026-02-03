import LocationPage from "../LocationPage";

const kuniaData = {
  name: "Kunia",
  slug: "kunia",
  description: "Kunia's trusted 24/7 towing and roadside assistance service",
  nearbyAreas: ["Waipahu", "Mililani", "Wheeler Army Airfield", "Schofield Barracks", "Village Park"],
  landmarks: ["Kunia Road", "H-2 Freeway", "Dole Plantation"],
  responseTime: "15-25 minutes",
  coordinates: { lat: 21.4339, lng: -158.0325 },
};

export default function Kunia() {
  return <LocationPage location={kuniaData} />;
}
