"use client";

import { Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { useLanguage } from "../../context/LanguageContext";
import { warrantyRows, plusPrices } from "../../lib/warranty";
import styles from "./page.module.css";

export default function GarancioniPage() {
  const { language } = useLanguage();
  const sq = language === "sq";
  return (
    <>
      <Header />
      <main className={styles.pageWrapper}>
        <Suspense fallback={null}><BackLink /></Suspense>
        <h1 className={styles.pageTitle}>{sq ? "GARANCIA & MBROJTJA E AUTOMJETEVE" : "VEHICLE WARRANTY & PROTECTION"}</h1>
        <p className={styles.pageSubtitle}>
          {sq ? "Bleni me siguri të plotë. Çdo automjet në autosallonin tonë kalon nëpër kontrolle të detajuara teknike përpara dorëzimit. Për t’ju ofruar qetësi maksimale në çdo kilometër, ne ofrojmë tri paketa fleksibile garancie të përshtatura sipas nevojave tuaja." : "Buy with complete confidence. Every vehicle in our showroom undergoes detailed technical checks before delivery. For peace of mind on every journey, we offer three flexible warranty packages tailored to your needs."}
        </p>
        <section aria-labelledby="coverage-title">
          <h2 id="coverage-title" className={styles.sectionTitle}>{sq ? "1. Zgjidhni paketën tuaj të garancisë" : "1. Choose your warranty package"}</h2>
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
          <p className={styles.footnote}>{sq ? "* Sqarim: Në paketat Basic dhe Protect Plus, garancia për motorin dhe transmisionin/kambion mbulon pjesët jo-konsumuese. Në paketën Protect Ultra, mbulimi përfshin pjesët konsumuese dhe jo-konsumuese (përveç vajrave, filtrave dhe gomave), sipas kushteve të garancisë." : "* Clarification: Basic and Protect Plus cover non-consumable engine and transmission/gearbox parts. Protect Ultra includes consumable and non-consumable parts (excluding oils, filters and tyres), subject to the warranty terms."}</p>
        </section>
        <section className={styles.pricingSection} aria-labelledby="pricing-title">
          <h2 id="pricing-title" className={styles.sectionTitle}>{sq ? "2. Çmimet e paketës Protect Plus" : "2. Protect Plus pricing"}</h2>
          <div className={styles.pricingGrid}>
            <div className={styles.tableWrapper}>
              <table className={styles.table}>
                <thead><tr><th scope="col">{sq ? "Vlera e automjetit" : "Vehicle value"}</th><th scope="col">{sq ? "Çmimi i garancisë" : "Warranty price"}</th></tr></thead>
                <tbody>{plusPrices.map(([albanian, english, price]) => <tr key={english}><th scope="row" className={styles.pointName}>{sq ? albanian : english}</th><td className={styles.price}>{price.toLocaleString("de-DE")} €</td></tr>)}</tbody>
              </table>
            </div>
            <aside className={styles.ultraCard}>
              <span className={styles.ultraLabel}>PROTECT ULTRA</span>
              <h3>{sq ? "Mbrojtje e plotë, deri te regjistrimi" : "Complete protection, through to registration"}</h3>
              <p>{sq ? "Për çmimin e paketës Protect Ultra, na kontaktoni për një ofertë sipas automjetit tuaj. Ne kujdesemi për transportin deri në Kosovë, doganimin dhe regjistrimin." : "Contact us for a Protect Ultra quote tailored to your vehicle. We handle transport to Kosovo, customs clearance and registration."}</p>
              <Link href="/contact" className={styles.contactButton}>{sq ? "Na kontaktoni" : "Contact us"}<span aria-hidden="true"> →</span></Link>
            </aside>
          </div>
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
