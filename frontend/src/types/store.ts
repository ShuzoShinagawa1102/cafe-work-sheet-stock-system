export type CrowdLevel = "low" | "normal" | "high" | "full";

export interface Plan {
  minutes: number;
  price: number;
}

export interface MapPosition {
  top: string;
  left: string;
}

export interface Store {
  id: number;
  name: string;
  category: string;
  area: string;
  distance: string;
  lat: number;
  lng: number;
  mapPosition: MapPosition;
  isWorkAvailable: boolean;
  availableSeats: number;
  maxWorkSeats: number;
  crowdLevel: CrowdLevel;
  crowdLabel: string;
  availableUntil: string;
  minStayMinutes: number;
  maxStayMinutes: number;
  plans: Plan[];
  atmosphere: string[];
  features: string[];
  rules: string[];
  minOrder: string;
  description: string;
  aiMessage: string;
  aiLoad: string;
  aiRecommendedMinutes: number;
  aiForecast: string;
}
