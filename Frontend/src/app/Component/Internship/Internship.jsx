"use client";

import { motion } from "framer-motion";
import styles from "./Internship.module.css";

const experiences = [
  {
    title: "Web Development Internship",
    company: "Internshipwala Careers",
    desc: "Worked on frontend development using HTML, CSS, JavaScript. Built responsive UI.",
    img: "/intern-5.jpg",
  },
  {
    title: "Introduction to Generative AI",
    company: "Google-Cloud",
    desc: "Designed UI components and worked on real-world projects using Bootstrap.",
    img: "/intern-2.jpg",
  },
  {
    title: "Web App Development",
    company: "Web-Tech",
    desc: "Built responsive UI and improved user experience using JavaScript.",
    img: "/intern-1.jpg",
  },
  {
    title: "Java Microservices",
    company: "Google-Cloud",
    desc: "Designed UI components and worked on real-world projects using Bootstrap.",
    img: "/intern-3.jpg",
  },
];

export default function InternshipPage() {
  return (
    <section id="Internship" className={styles.internshipSection}>
      <div className="container mt-5 mb-5">
        <motion.h1
          className={styles.sectionTitle}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.45 }}
        >
          INTERNSHIPS
        </motion.h1>

        <div className={styles.timeline}>
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.title}
              className={styles.timelineItem}
              initial={{ opacity: 0, x: index % 2 === 0 ? -45 : 45 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
            >
              <div className={styles.dot}></div>

              <motion.div className={styles.timelineContent} whileHover={{ y: -5 }}>
                <h3>{exp.title}</h3>
                <span className={styles.company}>{exp.company}</span>
                <p>{exp.desc}</p>

                <div className={styles.buttons}>
                  <a href={exp.img} target="_blank" rel="noreferrer" className={styles.viewBtn}>
                    View Certificate
                  </a>
                  <a href={exp.img} download className={styles.downloadBtn}>
                    Download
                  </a>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
