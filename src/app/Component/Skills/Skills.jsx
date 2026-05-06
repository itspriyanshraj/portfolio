"use client";

import { motion } from "framer-motion";
import styles from "./Skills.module.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

const skills = [
  { icon: "bi-copy", title: "C" },
  { icon: "bi-printer", title: "PYTHON" },
  { icon: "bi-keyboard", title: "HTML" },
  { icon: "bi-laptop", title: "CSS" },
  { icon: "bi-code", title: "JAVA SCRIPT" },
  { icon: "bi-mouse", title: "NEXT JS" },
];

export default function SkillsPage() {
  return (
    <section id="Skills" className={styles.skillsSection}>
      <div className={styles.container}>
        <div className="row mt-5 mb-5">
          <motion.h2
            className={styles.head}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.45 }}
          >
            SKILLS
          </motion.h2>

          {skills.map((item, index) => (
            <motion.div
              key={item.title}
              className="col-lg-4 col-md-6 col-sm-6 mt-4"
              initial={{ opacity: 0, y: 30, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.07 }}
            >
              <motion.div className={styles.skillCard} whileHover={{ y: -6 }}>
                <div className={`${styles.icon} text-center`}>
                  <i className={`bi ${item.icon}`}></i>
                </div>

                <h3 className="text-center">{item.title}</h3>
                <p className="text-center">
                  I build clean, responsive interfaces with practical development tools.
                </p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      <motion.div
        className={styles.badgeContainer}
        initial={{ x: 45, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.35, duration: 0.35 }}
      >
        <span className={styles.text}>PORTFOLIO</span>
      </motion.div>
    </section>
  );
}
