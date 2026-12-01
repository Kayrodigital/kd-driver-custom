import type { VehicleCatalogEntry } from "@/domain/pricing/vehicle-catalog";

const vehicleLabels: Record<VehicleCatalogEntry["slug"], string> = {
  essential: "Standard",
  premium: "Premium",
  van: "Van",
};

const modelNames: Record<string, string> = {
  "Mercedes Classe E": "Mercedes E-Class",
  "Mercedes Classe V": "Mercedes V-Class",
};

export function getEnglishVehicleLabel(vehicle: VehicleCatalogEntry): string {
  return vehicleLabels[vehicle.slug];
}

const vehicleBenefits: Record<VehicleCatalogEntry["slug"], string> = {
  essential: "Comfort for everyday journeys, solo or in a small group.",
  premium: "More space and comfort for business journeys and transfers.",
  van: "Room for families, groups and extra luggage.",
};

export function getEnglishVehicleBenefit(vehicle: VehicleCatalogEntry): string {
  return vehicleBenefits[vehicle.slug];
}

export function getEnglishVehicleExamples(vehicle: VehicleCatalogEntry): string[] {
  return vehicle.examples.map((model) => modelNames[model] ?? model);
}
