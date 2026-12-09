export type Localized = { sq: string; en: string };
export type Coverage = boolean | Localized;
const t = (sq: string, en: string): Localized => ({ sq, en });
const nonConsumable = t("Pjesët jo-konsumuese", "Non-consumable parts");
const allParts = t("Pjesët konsumuese & jo-konsumuese", "Consumable & non-consumable parts");

export const warrantyRows: { label: Localized; coverage: [Coverage, Coverage, Coverage] }[] = [
  { label: t("Kohëzgjatja / Kufiri", "Duration / Limit"), coverage: [t("30 ditë ose 1.000 km", "30 days or 1,000 km"), t("12 muaj (1 vit)", "12 months (1 year)"), t("6 muaj", "6 months")] },
  { label: t("Kufizimi i kilometrazhit", "Mileage limit"), coverage: [t("Deri në 1.000 km", "Up to 1,000 km"), t("10.000 km", "10,000 km"), t("Pa kufizim*", "Unlimited*")] },
  { label: t("Motori", "Engine"), coverage: [nonConsumable, nonConsumable, allParts] },
  { label: t("Transmisioni / Kambio", "Transmission / Gearbox"), coverage: [nonConsumable, nonConsumable, allParts] },
  { label: t("Dëmtimet gjatë transportit", "Transport damage"), coverage: [true, true, true] },
  { label: t("Çelësi primar i automjetit", "Primary vehicle key"), coverage: [true, true, true] },
  { label: t("Turbinë, diferencial, ECU dhe reduktor (individuale)", "Turbo, differential, ECU and reduction gear (individual components)"), coverage: [false, true, true] },
  { label: t("Kompleti i motorit dhe njësia e fuqisë (pistona, boshte, valvula etj.)", "Engine assembly and power unit (pistons, shafts, valves, etc.)"), coverage: [false, false, true] },
  { label: t("Sistemi i plotë Turbocharger (turbo, kompresor, intercooler, wastegate)", "Complete turbocharger system (turbo, compressor, intercooler, wastegate)"), coverage: [false, false, true] },
  { label: t("Sistemi i plotë elektrik (alternator, starter, bobina, instalimi, sensorë)", "Complete electrical system (alternator, starter, coils, wiring, sensors)"), coverage: [false, false, true] },
  { label: t("Sistemi i karburantit dhe kontrollit (pompa, ECU, sensorë ajri/presioni)", "Fuel and control system (pumps, ECU, air/pressure sensors)"), coverage: [false, false, true] },
  { label: t("Transmisioni, diferenciali, torque converter dhe sistemi ABS", "Transmission, differential, torque converter and ABS system"), coverage: [false, false, true] },
  { label: t("Sistemi i plotë i ftohjes (termostat, pompë, radiator, ftohës i vajit)", "Complete cooling system (thermostat, pump, radiator, oil cooler)"), coverage: [false, false, true] },
  { label: t("Kompleti i veturës dhe pjesët konsumuese (përveç vajrave dhe gomave)", "Vehicle assembly and consumable parts (excluding oils and tyres)"), coverage: [false, false, true] },
  { label: t("Asistencë e plotë, doganim dhe regjistrim (nga ana jonë)", "Full assistance, customs clearance and registration (handled by us)"), coverage: [false, false, true] },
];
