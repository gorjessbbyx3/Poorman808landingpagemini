import LocationPage from "../LocationPage";

const waipahuData = {
  name: "Waipahu",
  slug: "waipahu",
  description: "Waipahu's trusted 24/7 towing and roadside assistance service",
  nearbyAreas: ["Pearl City", "Ewa Beach", "Waikele", "Village Park", "Royal Kunia"],
  landmarks: ["Waipahu Town Center", "H-1 Freeway", "Farrington Highway", "Hawaii's Plantation Village"],
  responseTime: "15-25 minutes",
  coordinates: { lat: 21.3867, lng: -158.0092 },
};

export default function Waipahu() {
  return <LocationPage location={waipahuData} />;
}
