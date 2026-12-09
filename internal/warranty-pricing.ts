// Server-side pricing reference. Never import into client components.
// Bands include their lower bound; €70,000 stays in the final bounded band.
// The vehicle API returns only an eligible car's individual quote.
export const plusPrices: [string, string, number, number][] = [
  ["Nën 10.000 €", "Under €10,000", 300, 10000],
  ["10.000 € – 15.000 €", "€10,000 – €15,000", 350, 15000],
  ["15.000 € – 20.000 €", "€15,000 – €20,000", 450, 20000],
  ["20.000 € – 25.000 €", "€20,000 – €25,000", 550, 25000],
  ["25.000 € – 30.000 €", "€25,000 – €30,000", 650, 30000],
  ["30.000 € – 35.000 €", "€30,000 – €35,000", 750, 35000],
  ["35.000 € – 40.000 €", "€35,000 – €40,000", 850, 40000],
  ["40.000 € – 50.000 €", "€40,000 – €50,000", 950, 50000],
  ["50.000 € – 60.000 €", "€50,000 – €60,000", 2000, 60000],
  ["60.000 € – 70.000 €", "€60,000 – €70,000", 2500, 70000],
  ["Mbi 70.000 €", "Over €70,000", 3000, Infinity],
];

export function getProtectPlusPrice(vehicleValue: number | null): number | null {
  if (vehicleValue == null || !Number.isFinite(vehicleValue) || vehicleValue <= 0) return null;
  return plusPrices.find(([, , , upper]) => vehicleValue < upper || (upper === 70000 && vehicleValue === upper))?.[2] ?? null;
}

export function getProtectPlusQuote(vehicleValue: number | null, mileageKm: number | null): number | null {
  if (mileageKm == null || !Number.isFinite(mileageKm) || mileageKm < 0 || mileageKm >= 140000) return null;
  return getProtectPlusPrice(vehicleValue);
}
