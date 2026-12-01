import React from "react";
import styles from "./PromoSection.module.css";

export default function HeroSection() {
  return (
    <section className={styles.container}>
      <div className={styles.card}>
        <span className={styles.subtitle}>GET PAMPERED</span>

        <h1 className={styles.title}>
          BOOK A TREATMENT
        </h1>

        <p className={styles.description}>
          Why wait? Start your beauty journey today. Reserve an appointment
          and get ready to shine!
        </p>

        <div className={styles.buttonGroup}>
          <button className={`${styles.btn} ${styles.btnPrimary}`}>
            BOOK AN APPOINTMENT
          </button>

          <button className={`${styles.btn} ${styles.btnSecondary}`}>
            BROWSE SERVICES
          </button>
        </div>
      </div>
    </section>
  );
}
