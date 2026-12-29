"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import styles from "./About.module.css";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

export default function About() {
  return (
    <motion.section
      id="About"
      className={styles.about}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      transition={{ staggerChildren: 0.12 }}
    >
      <div className="container">
        <div className="row align-items-center gy-5">
          <div className={`col-lg-7 order-2 order-lg-1 ${styles.left}`}>
            <motion.h2 className={styles.title} variants={fadeUp}>
              About <span>Me</span>
            </motion.h2>

            <motion.h3 className={styles.subtitle} variants={fadeUp}>
              Crafting modern digital experiences
            </motion.h3>

            <motion.p className={styles.text} variants={fadeUp}>
              Hi, I&apos;m <strong>Priyansh</strong> - a passionate developer who builds modern websites.
            </motion.p>

            <motion.p className={styles.text} variants={fadeUp}>
              My toolkit includes <span>HTML</span>, <span>CSS</span>,{" "}
              <span>JavaScript</span>, <span>Bootstrap</span>, and{" "}
              <span>Next.js</span>.
            </motion.p>

            <motion.div className={styles.education} variants={fadeUp}>
              Currently studying at <strong>R.P Sharma Institute of Technology</strong>
            </motion.div>

            <motion.div className={styles.skills} variants={fadeUp}>
              {["HTML", "CSS", "JavaScript", "Bootstrap", "Next.js"].map((skill) => (
                <motion.span key={skill} whileHover={{ y: -4 }}>
                  {skill}
                </motion.span>
              ))}
            </motion.div>
          </div>

          <div className={`col-lg-5 order-1 order-lg-2 d-flex justify-content-center ${styles.right}`}>
            <motion.div
              className={styles.card}
              initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ type: "spring", stiffness: 120, damping: 16 }}
            >
              <Image src="/pic2.png" alt="profile" width={300} height={380} />
            </motion.div>

            <div className={styles.glow}></div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
