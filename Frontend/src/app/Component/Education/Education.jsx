"use client";

import { motion } from "framer-motion";
import styles from "./Education.module.css";
import { FaGraduationCap } from "react-icons/fa";

const educationData = [
  {
    year: "2023 - 2027",
    level: "Bachelor of Technology",
    school: "R.P Sharma Institute of Technology",
    desc: "Currently pursuing Computer Science and Engineering with a focus on Full-Stack Development and UI/UX design.",
    color: "#f9004d",
  },
  {
    year: "2021 - 2023",
    level: "Intermediate (12th)",
    school: "SGDM College",
    desc: "Completed higher secondary education with a major in Science (PCM), securing a strong foundation in logic and math.",
    color: "#f9004d",
  },
  {
    year: "2020 - 2021",
    level: "Matriculation (10th)",
    school: "Sinha Model High School",
    desc: "Achieved foundational academic excellence with a focus on core subjects and technical interest development.",
    color: "#f9004d",
  },
];

export default function Education() {
  return (
    <section id="Education" className={styles.eduSection}>
      <div className="container">
        <motion.div
          className="text-center mb-4"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.45 }}
        >
          <h2 className={styles.sectionTitle}>
            Academic <span>Journey</span>
          </h2>
          <div className={styles.titleUnderline}></div>
        </motion.div>

        <div className="row justify-content-center">
          <div className="col-lg-10">
            <div className={styles.eduTimeline}>
              {educationData.map((item, index) => (
                <motion.div
                  key={`${item.year}-${item.level}`}
                  className={styles.eduItem}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.42, delay: index * 0.1 }}
                >
                  <div className={styles.eduYear}>
                    <span style={{ color: item.color }}>{item.year}</span>
                  </div>

                  <div className={styles.eduIconWrapper}>
                    <motion.div
                      className={styles.eduIcon}
                      style={{ boxShadow: `0 0 10px ${item.color}` }}
                      whileHover={{ scale: 1.12 }}
                    >
                      <FaGraduationCap style={{ color: item.color }} />
                    </motion.div>
                  </div>

                  <motion.div className={styles.eduCard} whileHover={{ x: 10 }}>
                    <h4 className={styles.level}>{item.level}</h4>
                    <h5 className={styles.school}>{item.school}</h5>
                    <p className={styles.desc}>{item.desc}</p>

                    <div
                      className={styles.cardGlow}
                      style={{ background: item.color }}
                    ></div>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
