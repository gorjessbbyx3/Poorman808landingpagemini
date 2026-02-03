import LocationPage from "../LocationPage";

const ewaBeachData = {
  name: "Ewa Beach",
  slug: "ewa-beach",
  description: "Ewa Beach's premier 24/7 towing and roadside assistance service",
  nearbyAreas: ["Kapolei", "Ocean Pointe", "Iroquois Point", "Ewa Gentry", "West Loch"],
  landmarks: ["Keahumoa Parkway", "Fort Weaver Road", "Ewa Beach Golf Club"],
  responseTime: "10-20 minutes",
  coordinates: { lat: 21.3156, lng: -158.0072 },
};

export default function EwaBeach() {
  return <LocationPage location={ewaBeachData} />;
}
