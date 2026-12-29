"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import styles from "./Breadcrumb.module.css";

export default function Breadcrumb({ page }) {
  return (
    <motion.section
      className={styles.breadcrumbWrap}
      aria-labelledby="breadcrumb-title"
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className={styles.pattern} aria-hidden="true"></div>
      <div className={styles.breadcrumbInner}>
        <h1 id="breadcrumb-title">{page}</h1>
        <nav aria-label="Breadcrumb">
          <ol className={styles.breadcrumbs}>
            <li>
              <Link href="/" className={styles.homeLink}>
                Home
              </Link>
            </li>
            <li className={styles.separator} aria-hidden="true">&gt;</li>
            <li>
              <span className={styles.current} aria-current="page">
                {page}
              </span>
            </li>
          </ol>
        </nav>
      </div>
    </motion.section>
  );
}
