// India's 28 states and 8 union territories, and where the company has supplied.
// From the owner, December 2026: every state and union territory except the two below.
export const states = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat", "Haryana",
  "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur",
  "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana",
  "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
];

export const unionTerritories = [
  "Andaman and Nicobar Islands", "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu", "Delhi",
  "Jammu and Kashmir", "Ladakh", "Lakshadweep", "Puducherry",
];

export const notSupplied = ["Arunachal Pradesh", "Nagaland"];

export const suppliedStates = states.filter((s) => !notSupplied.includes(s));
export const suppliedTerritories = unionTerritories.filter((s) => !notSupplied.includes(s));
export const suppliedCount = suppliedStates.length + suppliedTerritories.length;
export const regionCount = states.length + unionTerritories.length;

// Map markers for the sites in site.refinerySites and site.shipyards (approximate coordinates).
export const siteMarkers: { name: string; kind: "refinery" | "shipyard"; lat: number; lon: number }[] = [
  { name: "Raman Mandi (Bathinda)", kind: "refinery", lat: 29.95, lon: 75.0 },
  { name: "Panipat", kind: "refinery", lat: 29.47, lon: 76.88 },
  { name: "Pachpadra (Balotra)", kind: "refinery", lat: 25.93, lon: 72.27 },
  { name: "Mathura", kind: "refinery", lat: 27.41, lon: 77.67 },
  { name: "Barauni (Begusarai)", kind: "refinery", lat: 25.46, lon: 85.98 },
  { name: "Paradip (Jagatsinghpur)", kind: "refinery", lat: 20.27, lon: 86.62 },
  { name: "Numaligarh (Golaghat)", kind: "refinery", lat: 26.62, lon: 93.73 },
  { name: "Dahej (Bharuch)", kind: "refinery", lat: 21.7, lon: 72.58 },
  { name: "Bina (Sagar)", kind: "refinery", lat: 24.08, lon: 78.1 },
  { name: "Koyali (Vadodara)", kind: "refinery", lat: 22.37, lon: 73.12 },
  { name: "Manali (Chennai, CPCL)", kind: "refinery", lat: 13.17, lon: 80.27 },
  { name: "Karwar (Karnataka)", kind: "shipyard", lat: 14.81, lon: 74.13 },
  { name: "Cochin (Kerala)", kind: "shipyard", lat: 9.95, lon: 76.27 },
  { name: "Visakhapatnam (Andhra Pradesh)", kind: "shipyard", lat: 17.69, lon: 83.27 },
];
