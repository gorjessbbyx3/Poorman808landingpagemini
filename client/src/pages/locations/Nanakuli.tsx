import LocationPage from "../LocationPage";

const nanakuliData = {
  name: "Nanakuli",
  slug: "nanakuli",
  description: "Nanakuli's trusted 24/7 towing and roadside assistance service",
  nearbyAreas: ["Waianae", "Maili", "Ko Olina", "Kapolei", "Makaha"],
  landmarks: ["Nanakuli Beach Park", "Farrington Highway", "Nanakuli High School"],
  responseTime: "20-30 minutes",
  coordinates: { lat: 21.3897, lng: -158.1544 },
};

export default function Nanakuli() {
  return <LocationPage location={nanakuliData} />;
}
