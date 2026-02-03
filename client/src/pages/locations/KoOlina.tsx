import LocationPage from "../LocationPage";

const koOlinaData = {
  name: "Ko Olina",
  slug: "ko-olina",
  description: "Ko Olina's premium 24/7 towing and roadside assistance service",
  nearbyAreas: ["Kapolei", "Ewa Beach", "Barbers Point", "Campbell Industrial Park", "Makakilo"],
  landmarks: ["Ko Olina Resort", "Aulani Disney Resort", "Ko Olina Golf Club", "Four Seasons Resort"],
  responseTime: "15-25 minutes",
  coordinates: { lat: 21.3389, lng: -158.1228 },
};

export default function KoOlina() {
  return <LocationPage location={koOlinaData} />;
}
