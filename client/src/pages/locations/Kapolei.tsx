import LocationPage from "../LocationPage";

const kapoleiData = {
  name: "Kapolei",
  slug: "kapolei",
  description: "Kapolei's premier 24/7 towing and roadside assistance service",
  nearbyAreas: ["Ewa Beach", "Ko Olina", "Makakilo", "Barbers Point", "Campbell Industrial Park"],
  landmarks: ["Kapolei Commons", "Ka Makana Alii", "H-1 Freeway", "Ocean Pointe"],
  responseTime: "10-20 minutes",
  coordinates: { lat: 21.3350, lng: -158.0589 },
};

export default function Kapolei() {
  return <LocationPage location={kapoleiData} />;
}
