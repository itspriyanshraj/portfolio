"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import styles from "./Footer.module.css";

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Internship", href: "/internship" },
  { label: "Skills", href: "/skills" },
  { label: "Education", href: "/education" },
  { label: "Projects", href: "/projects" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
  { label: "Sitemap", href: "/sitemap.html" },
];

const Footer = () => {
  return (
    <motion.footer
      className={styles.footer}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45 }}
    >
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.brandSection}>
            <div className={styles.logoGroup}>
              <Image src="/logo1.png.png" alt="logo" width={45} height={45} className={styles.avatar} />
              <span className={styles.brandName}>Portfolio</span>
            </div>

            <p className={styles.brandText}>
              Designed and developed with passion. Building modern, responsive
              and user-friendly web experiences.
            </p>
          </div>

          <div className={styles.column}>
            <h3>Quick Links</h3>
            <ul>
              {footerLinks.slice(0, 5).map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.column}>
            <h3>Pages</h3>
            <ul>
              {footerLinks.slice(5).map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.column}>
            <h3>Skills</h3>
            <ul>
              {["C", "Python", "HTML", "CSS", "JavaScript", "Next.js"].map((skill) => (
                <li key={skill}>
                  <Link href="/skills">{skill}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className={styles.bottomBar}>
          <p>Copyright 2026. All rights reserved</p>
          <p>Designed and developed by Priyansh.</p>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
