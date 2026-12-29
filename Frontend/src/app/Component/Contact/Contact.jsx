"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import styles from "./Contact.module.css";
import { FaGithub, FaLinkedin, FaInstagram, FaFacebook } from "react-icons/fa";

const socialLinks = {
  github: "https://github.com/itspriyanshraj",
  linkedin: "https://www.linkedin.com/in/priyansh-raj-0bbb3b32b?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
  instagram: "https://www.instagram.com/impiyush_016?igsh=ejE5eWN1aXFuMmVk&utm_source=qr",
  facebook: "https://www.facebook.com/share/1VHSMUaG1v/?mibextid=wwXIfr",
};

export default function Contact() {
  return (
    <section id="Contact" className={styles.container}>
      <div className="container mt-4 mb-4">
        <div className="row g-4 d-flex align-items-stretch">
          <motion.div
            className="col-lg-6"
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
          >
            <div className={`${styles.left} h-100`}>
              <div className={styles.pic}>
                <Image src="/contact2.png" alt="Contact" width={320} height={260} className="img-fluid" />
              </div>
              <p>We&apos;d love to hear from you! Reach out using the details below.</p>

              <div className={styles.info}>
                <h3>Address:</h3>
                <p>Anisabad-800002, India</p>

                <h3>Email:</h3>
                <p>itspriyansh@gmail.com</p>

                <h3>Phone:</h3>
                <p>+91 9241528865</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="col-lg-6"
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.08 }}
          >
            <div className={`${styles.formBox} h-100`}>
              <h3><span>Contact </span>With Me</h3>

              <form className={styles.form} onSubmit={(event) => event.preventDefault()}>
                <div className="row g-2">
                  <div className="col-md-6">
                    <div className={styles.field}>
                      <label>Full Name</label>
                      <input type="text" placeholder="Enter your name" />
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className={styles.field}>
                      <label>Email Address</label>
                      <input type="email" placeholder="Enter your email" />
                    </div>
                  </div>
                </div>

                <div className={styles.field}>
                  <label>Subject</label>
                  <input type="text" placeholder="Subject" />
                </div>

                <div className={styles.field}>
                  <label>Message</label>
                  <textarea placeholder="Write your message..."></textarea>
                </div>

                <motion.button type="submit" className={styles.submit} whileHover={{ y: -2 }}>
                  Send Message
                </motion.button>
              </form>

              <div className={styles.actions}>
                <div className={styles.socials}>
                  <motion.a whileHover={{ y: -3 }} href={socialLinks.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FaGithub /></motion.a>
                  <motion.a whileHover={{ y: -3 }} href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FaLinkedin /></motion.a>
                  <motion.a whileHover={{ y: -3 }} href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><FaInstagram /></motion.a>
                  <motion.a whileHover={{ y: -3 }} href={socialLinks.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"><FaFacebook /></motion.a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
