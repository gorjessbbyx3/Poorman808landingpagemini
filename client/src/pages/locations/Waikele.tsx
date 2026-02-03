import LocationPage from "../LocationPage";

const waikeleData = {
  name: "Waikele",
  slug: "waikele",
  description: "Waikele's reliable 24/7 towing and roadside assistance service",
  nearbyAreas: ["Waipahu", "Pearl City", "Village Park", "Royal Kunia", "Kunia"],
  landmarks: ["Waikele Premium Outlets", "Waikele Center", "H-1 Freeway"],
  responseTime: "15-25 minutes",
  coordinates: { lat: 21.4008, lng: -158.0031 },
};

export default function Waikele() {
  return <LocationPage location={waikeleData} />;
}
