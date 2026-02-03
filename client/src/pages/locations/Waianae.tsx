import LocationPage from "../LocationPage";

const waianaeData = {
  name: "Waianae",
  slug: "waianae",
  description: "Waianae's dependable 24/7 towing and roadside assistance service",
  nearbyAreas: ["Makaha", "Nanakuli", "Maili", "Lualualei", "Makua"],
  landmarks: ["Waianae Mall", "Farrington Highway", "Pokai Bay"],
  responseTime: "20-35 minutes",
  coordinates: { lat: 21.4436, lng: -158.1856 },
};

export default function Waianae() {
  return <LocationPage location={waianaeData} />;
}
