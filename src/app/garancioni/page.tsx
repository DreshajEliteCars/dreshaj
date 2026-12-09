"use client";

import { Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { useLanguage } from "../../context/LanguageContext";
import { warrantyRows } from "../../lib/warranty";
import styles from "./page.module.css";

export default function GarancioniPage() {
  const { language } = useLanguage();
  const sq = language === "sq";
  const plans = [
    { name: "Basic", description: sq ? "Siguri në kilometrat e parë." : "Confidence for your first journeys.", features: sq ? ["Motor dhe kambio: pjesë jo-konsumuese", "Mbrojtje nga dëmtimet gjatë transportit", "Çelësi primar i automjetit"] : ["Engine and gearbox: non-consumable parts", "Protection against transport damage", "Primary vehicle key"] },
    { name: "Protect Plus", description: sq ? "Më shumë mbrojtje, për më gjatë." : "More protection, for longer.", features: sq ? ["Motor dhe kambio: pjesë jo-konsumuese", "Turbinë, diferencial, ECU dhe reduktor", "Dëmtimet gjatë transportit dhe çelësi primar"] : ["Engine and gearbox: non-consumable parts", "Turbo, differential, ECU and reduction gear", "Transport damage and primary vehicle key"] },
    { name: "Protect Ultra", description: sq ? "Mbulimi ynë më i plotë." : "Our most comprehensive coverage.", features: sq ? ["Pjesë konsumuese dhe jo-konsumuese*", "Sistemet mekanike, elektrike dhe të ftohjes", "Transport, doganim dhe regjistrim nga ne"] : ["Consumable and non-consumable parts*", "Mechanical, electrical and cooling systems", "Transport, customs clearance and registration by us"] },
  ];
  return (
    <>
      <Header />
      <main className={styles.pageWrapper}>
        <Suspense fallback={null}><BackLink /></Suspense>
        <h1 className={styles.pageTitle}>{sq ? "Garancia & mbrojtja e automjeteve" : "Vehicle warranty & protection"}</h1>
        <p className={styles.pageSubtitle}>
          {sq ? "Bleni me siguri të plotë. Çdo automjet në autosallonin tonë kalon nëpër kontrolle të detajuara teknike përpara dorëzimit. Për t’ju ofruar qetësi maksimale në çdo kilometër, ne ofrojmë tri paketa fleksibile garancie të përshtatura sipas nevojave tuaja." : "Buy with complete confidence. Every vehicle in our showroom undergoes detailed technical checks before delivery. For peace of mind on every journey, we offer three flexible warranty packages tailored to your needs."}
        </p>
        <section className={styles.planGrid} aria-label={sq ? "Paketat e garancisë" : "Warranty packages"}>
          {plans.map((plan, index) => {
            const duration = warrantyRows[0].coverage[index];
            const mileage = warrantyRows[1].coverage[index];
            return <article key={plan.name} className={`${styles.planCard} ${index === 1 ? styles.recommended : ""}`}>
              <div className={styles.planTop}>
                <span className={styles.shield} aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m8.5 12 2.5 2.5 4.5-5"/></svg></span>
                {index === 1 && <span className={styles.popular}>{sq ? "Më e kërkuara" : "Most popular"}</span>}
              </div>
              <h2 className={styles.planName}>{plan.name}</h2>
              <p className={styles.planDescription}>{plan.description}</p>
              <div className={styles.planLimit}>
                <strong>{typeof duration !== "boolean" && duration[language]}</strong>
                <span>{typeof mileage !== "boolean" && mileage[language]}</span>
              </div>
              <ul className={styles.featureList}>{plan.features.map(feature => <li key={feature}><span aria-hidden="true">✓</span>{feature}</li>)}</ul>
              <Link href="/contact" className={`${styles.planButton} ${index === 1 ? styles.primaryButton : ""}`}>{sq ? "Na kontaktoni" : "Contact us"}<span aria-hidden="true">↗</span></Link>
            </article>;
          })}
        </section>
        <details id="coverage-title" className={styles.comparison}>
          <summary><span>{sq ? "Krahaso mbulimin e plotë" : "Compare full coverage"}</span><span className={styles.expandHint}>{sq ? "Të gjitha komponentët" : "All components"}<span className={styles.chevron} aria-hidden="true">⌄</span></span></summary>
          <p className={styles.scrollHint}>{sq ? "Në ekran të vogël, rrëshqitni tabelën për të parë të gjitha paketat." : "On smaller screens, swipe the table to see all packages."}</p>
          <div className={styles.tableWrapper} tabIndex={0} role="region" aria-label={sq ? "Krahasimi i paketave të garancisë" : "Warranty package comparison"}>
            <table className={`${styles.table} ${styles.comparisonTable}`}>
              <thead><tr>
                <th scope="col">{sq ? "Komponenti / Shërbimi" : "Component / Service"}</th>
                <th scope="col">{sq ? "Basic (Bazë)" : "Basic"}</th>
                <th scope="col" className={styles.featuredColumn}><span className={styles.popular}>{sq ? "Më e kërkuara" : "Most popular"}</span>Protect Plus</th>
                <th scope="col">Protect Ultra</th>
              </tr></thead>
              <tbody>{warrantyRows.map(row => <tr key={row.label.en}>
                <th scope="row" className={styles.pointName}>{row.label[language]}</th>
                {row.coverage.map((value, i) => <td key={i} className={i === 1 ? styles.featuredColumn : undefined}>
                  {typeof value === "boolean" ? <span className={value ? styles.covered : styles.notCovered} aria-label={value ? (sq ? "Mbulohet" : "Covered") : (sq ? "Nuk mbulohet" : "Not covered")}>{value ? "✓" : "✗"}</span> : value[language]}
                </td>)}
              </tr>)}</tbody>
            </table>
          </div>
        </details>
          <p className={styles.footnote}>{sq ? "* Sqarim: Në paketat Basic dhe Protect Plus, garancia për motorin dhe transmisionin/kambion mbulon pjesët jo-konsumuese. Në paketën Protect Ultra, mbulimi përfshin pjesët konsumuese dhe jo-konsumuese (përveç vajrave, filtrave dhe gomave), sipas kushteve të garancisë." : "* Clarification: Basic and Protect Plus cover non-consumable engine and transmission/gearbox parts. Protect Ultra includes consumable and non-consumable parts (excluding oils, filters and tyres), subject to the warranty terms."}</p>
        <section className={styles.pricingSection} id="warranty-contact" aria-label={sq ? "Kontakti për garancinë" : "Warranty enquiries"}>
            <aside className={styles.ultraCard}>
              <span className={styles.ultraLabel}>PROTECT ULTRA</span>
              <h3>{sq ? "Mbrojtje e plotë, deri te regjistrimi" : "Complete protection, through to registration"}</h3>
              <p>{sq ? "Për çmimin e paketës Protect Ultra, na kontaktoni për një ofertë sipas automjetit tuaj. Ne kujdesemi për transportin deri në Kosovë, doganimin dhe regjistrimin." : "Contact us for a Protect Ultra quote tailored to your vehicle. We handle transport to Kosovo, customs clearance and registration."}</p>
              <Link href="/contact" className={styles.contactButton}>{sq ? "Na kontaktoni" : "Contact us"}<span aria-hidden="true"> →</span></Link>
            </aside>
        </section>
      </main>
      <Footer />
    </>
  );
}

/**
 * Smart "Kthehu mbrapa" button.
 *
 * - If we arrived from a specific car (the warranty CTA on /cars/[id]
 *   passes ?from=<source_id>), navigate straight back to that car.
 *   This is robust even if the page was opened in a new tab — there's
 *   no router history but we still know where to go.
 * - Otherwise, prefer the browser back button so the user lands on
 *   whatever page they came from (footer link, direct link, etc.).
 * - If there's no history at all (direct visit / fresh tab), fall
 *   back to the cars listing.
 */
function BackLink() {
  const { t } = useLanguage();
  const router = useRouter();
  const searchParams = useSearchParams();
  const from = searchParams.get("from");

  const handleClick = () => {
    if (from) {
      router.push(`/cars/${encodeURIComponent(from)}`);
      return;
    }
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
      return;
    }
    router.push("/cars");
  };

  return (
    <button type="button" className={styles.backLink} onClick={handleClick}>
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="15 18 9 12 15 6" />
      </svg>
      {t("back")}
    </button>
  );
}
