"use client";

import Link from "next/link";
import { useLanguage } from "../context/LanguageContext";
import styles from "./WarrantyPlans.module.css";

export default function WarrantyPlans({ carId, protectPlusPrice }: { carId: string; protectPlusPrice?: number | null }) {
  const { language } = useLanguage();
  const sq = language === "sq";
  const href = `/garancioni?from=${encodeURIComponent(carId)}`;
  const plans = [
    { name: "Basic", duration: sq ? "30 ditë ose 1.000 km" : "30 days or 1,000 km", price: sq ? "Detajet" : "Details", featured: false, hash: "coverage-title" },
    { name: "Protect Plus", duration: sq ? "12 muaj · 10.000 km" : "12 months · 10,000 km", price: protectPlusPrice != null ? `+ €${protectPlusPrice.toLocaleString("en-US")}` : (sq ? "Na kontaktoni" : "Contact us"), featured: true, hash: "warranty-contact" },
    { name: "Protect Ultra", duration: sq ? "6 muaj · Pa kufizim km*" : "6 months · Unlimited km*", price: sq ? "Na kontaktoni" : "Contact us", featured: false, hash: "warranty-contact" },
  ];
  return (
    <section className={styles.plans} aria-label={sq ? "Paketat e garancisë" : "Warranty packages"}>
      <div className={styles.heading}>
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></svg>
        <h2>{sq ? "Mbrojtje për makinën tuaj" : "Protection for your car"}</h2>
      </div>
      <div className={styles.options}>
        {plans.map(plan => <Link key={plan.name} href={`${href}#${plan.hash}`} className={`${styles.plan} ${plan.featured ? styles.featured : ""}`}>
          <span className={styles.planCopy}>
            <span className={styles.name}>{plan.name}{plan.featured && <span className={styles.badge}>{sq ? "Më e kërkuara" : "Most popular"}</span>}</span>
            <span className={styles.duration}>{plan.duration}</span>
          </span>
          <span className={styles.planPrice}>{plan.price}<span aria-hidden="true"> ↗</span></span>
        </Link>)}
      </div>
      <p className={styles.note}>{protectPlusPrice != null
        ? (sq ? "Garancia tarifohet veçmas çmimit të automjetit. Mbulimi sipas kushteve të garancisë." : "Warranty is charged separately from the vehicle price. Coverage is subject to warranty terms.")
        : (sq ? "Na kontaktoni për çmimet e paketave. Mbulimi sipas kushteve të garancisë." : "Contact us for package pricing. Coverage is subject to warranty terms.")}</p>
    </section>
  );
}
