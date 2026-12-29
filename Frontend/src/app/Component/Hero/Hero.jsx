"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import styles from "./Hero.module.css";
import { FaGithub, FaLinkedin, FaInstagram, FaFacebook } from "react-icons/fa";

const fadeUp = {
  hidden: { opacity: 0, y: 34 },
  visible: { opacity: 1, y: 0 },
};

const socialLinks = {
  github: "https://github.com/itspriyanshraj",
  linkedin: "https://www.linkedin.com/in/priyansh-raj-0bbb3b32b?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
  instagram: "https://www.instagram.com/impiyush_016?igsh=ejE5eWN1aXFuMmVk&utm_source=qr",
  facebook: "https://www.facebook.com/share/1VHSMUaG1v/?mibextid=wwXIfr",
};

export default function Hero() {
  return (
    <motion.section
      id="Home"
      className={`container-fluid ${styles.hero}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      transition={{ staggerChildren: 0.12 }}
    >
      <div className="container">
        <div className="row align-items-center min-vh-100">
          <div className="col-lg-7 order-1 order-lg-1 text-center text-lg-start mb-4 mt-4">
            <div className={styles.left}>
              <motion.p className={styles.desc} variants={fadeUp}>
                WELCOME TO MY PORTFOLIO.
              </motion.p>
              <motion.h1 className="display-3 fw-bold" variants={fadeUp}>
                Hi, I&apos;m <span className={styles.name}>Priyansh</span>
              </motion.h1>

              <motion.div
                className="d-flex justify-content-center justify-content-lg-start"
                variants={fadeUp}
              >
                <h2 className={styles.typing}>a Developer + UI/UX Designer.</h2>
              </motion.div>

              <motion.p className={`lead ${styles.des}`} variants={fadeUp}>
                I create modern, responsive and user-friendly websites.
              </motion.p>

              <motion.div className={styles.actions} variants={fadeUp}>
                <div className={`${styles.socials} justify-content-center justify-content-lg-start`}>
                  <motion.a whileHover={{ y: -5 }} href={socialLinks.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FaGithub /></motion.a>
                  <motion.a whileHover={{ y: -5 }} href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FaLinkedin /></motion.a>
                  <motion.a whileHover={{ y: -5 }} href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><FaInstagram /></motion.a>
                  <motion.a whileHover={{ y: -5 }} href={socialLinks.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"><FaFacebook /></motion.a>
                </div>
              </motion.div>
            </div>
          </div>

          <div className="col-lg-5 order-2 order-lg-2 mb-lg-0 mt-5">
            <div className="d-flex justify-content-center">
              <motion.div
                className={styles.heroImg}
                initial={{ opacity: 0, scale: 0.92, x: 30 }}
                whileInView={{ opacity: 1, scale: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ type: "spring", stiffness: 120, damping: 18 }}
                whileHover={{ y: -10 }}
              >
                <Image
                  src="/pic.form.png"
                  alt="profile"
                  width={450}
                  height={500}
                  priority
                  className="img-fluid"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
