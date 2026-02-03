import LocationPage from "../LocationPage";

const pearlCityData = {
  name: "Pearl City",
  slug: "pearl-city",
  description: "Pearl City's reliable 24/7 towing and roadside assistance service",
  nearbyAreas: ["Aiea", "Waipahu", "Waimalu", "Pearl Harbor", "Salt Lake"],
  landmarks: ["Pearl City Shopping Center", "Pearlridge Center", "H-1 Freeway", "Pearl Harbor"],
  responseTime: "15-25 minutes",
  coordinates: { lat: 21.3972, lng: -157.9753 },
};

export default function PearlCity() {
  return <LocationPage location={pearlCityData} />;
}
