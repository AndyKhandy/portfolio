export interface VisitedPlace {
  id: string;
  name: string;
  memory: string;
  latitude: number;
  longitude: number;
}

// Add a memory when you are ready. Coordinates use decimal degrees.
export const visitedPlaces: VisitedPlace[] = [
  {
    id: "san-francisco",
    name: "San Francisco, California",
    memory: "Visisted my relatives and saw Golden Bridge :)",
    latitude: 37.7749,
    longitude: -122.4194,
  },
  {
    id: "las-vegas",
    name: "Las Vegas, Nevada",
    memory: "Most frequented Travel Spot",
    latitude: 36.1699,
    longitude: -115.1398,
  },
  {
    id: "houston",
    name: "Houston, Texas",
    memory: "Beaches and Road Trips",
    latitude: 29.7604,
    longitude: -95.3698,
  },
  {
    id: "new-york-city",
    name: "New York City, New York",
    memory: "First Taste of the Big City",
    latitude: 40.7128,
    longitude: -74.006,
  },
  {
    id: "columbus",
    name: "Columbus, Ohio",
    memory: "JPMorgan Code for Good :)",
    latitude: 39.9622,
    longitude: -83.0006,
  },
  {
    id: "chicago",
    name: "Chicago, Illinois",
    memory: "First ship ride and Big Bean",
    latitude: 41.8781,
    longitude: -87.6298,
  },
  {
    id: "tampa",
    name: "Tampa, Florida",
    memory: "Universal Studio and Family",
    latitude: 27.9475,
    longitude: -82.4584,
  },
  {
    id: "aspen",
    name: "Aspen, Colorado",
    memory: "First Road Trip with the Boys",
    latitude: 39.1911,
    longitude: -106.8175,
  },
  {
    id: "honolulu",
    name: "Honolulu, Hawaii",
    memory: "Amazing Scneario and Elvis Show",
    latitude: 21.3069,
    longitude: -157.8583,
  },
];
