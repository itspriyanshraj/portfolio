"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { FaBars, FaTimes } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
import styles from "./Header.module.css";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Internship", href: "/internship" },
  { label: "Skills", href: "/skills" },
  { label: "Education", href: "/education" },
  { label: "Projects", href: "/projects" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`navbar navbar-expand-lg fixed-top ${styles.header}`}>
      <div className="container-fluid">
        <Link href="/" className={styles.brand} onClick={closeMenu}>
          <Image src="/logo1.png.png" alt="Portfolio logo" width={40} height={45} />
          <span>ortfolio</span>
        </Link>

        <button
          className={styles.toggle}
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

        <nav className={styles.desktopNav} aria-label="Main navigation">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
          <button className={styles.cvButton}>Download CV</button>
        </nav>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.button
              className={styles.backdrop}
              aria-label="Close navigation menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={closeMenu}
            />
            <motion.nav
              className={styles.mobileNav}
              aria-label="Mobile navigation"
              initial={{ x: "-100%", opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: "-100%", opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 28 }}
            >
              <div className={styles.mobileBrand}>
                <Image src="/logo1.png.png" alt="Portfolio logo" width={38} height={42} />
                <span>Portfolio</span>
              </div>

              {navLinks.map((link, index) => (
                <motion.div
                  key={link.href}
                  initial={{ x: -18, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.06 * index, duration: 0.25 }}
                >
                  <Link href={link.href} onClick={closeMenu}>
                    {link.label}
                  </Link>
                </motion.div>
              ))}

              <motion.button
                className={styles.mobileCv}
                initial={{ y: 12, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.35, duration: 0.25 }}
              >
                Download CV
              </motion.button>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
