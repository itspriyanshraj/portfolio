"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { FaChevronDown, FaLightbulb, FaQuestionCircle } from "react-icons/fa";
import styles from "./FAQ.module.css";

const faqs = [
  {
    question: "What kind of websites do you build?",
    answer:
      "I build responsive portfolio sites, landing pages, business websites, and modern frontend interfaces using HTML, CSS, JavaScript, Bootstrap, React, and Next.js.",
  },
  {
    question: "Can you make a website mobile friendly?",
    answer:
      "Yes. I design every section to work smoothly on phones, tablets, and desktop screens with clean spacing, readable text, and easy navigation.",
  },
  {
    question: "Do you work on UI/UX design too?",
    answer:
      "Yes. I can help with layouts, color choices, user flow, and simple interactive design so the website feels clear and comfortable to use.",
  },
  {
    question: "How can someone contact you for a project?",
    answer:
      "They can use the contact section on this website or reach out through email and social links listed in the portfolio.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="FAQ" className={styles.faq}>
      <div className={styles.container}>
         <h2 className={styles.sectionTitle}>
            <span>FAQ</span>
             </h2>
            <motion.div
            className={styles.titleLine}
            variants={fadeUp}></motion.div>
         
        <motion.div
          className={styles.layout}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          transition={{ staggerChildren: 0.12 }}
        >
          <motion.div className={styles.intro} variants={fadeUp}>
            <span className={styles.badge}>
              <FaLightbulb /> Need clarity?
            </span>
            <h2>
              Frequently Asked <span>Questions</span>
            </h2>
            <p>
              Quick answers about my website work, design process, and how to connect for a project.
            </p>
            <div className={styles.stats}>
              <div>
                <strong>4+</strong>
                <span>Common answers</span>
              </div>
              <div>
                <strong>24h</strong>
                <span>Reply goal</span>
              </div>
            </div>
          </motion.div>

          <motion.div className={styles.panel} variants={fadeUp}>
            {faqs.map((item, index) => {
              const isOpen = openIndex === index;

              return (
                <div className={`${styles.item} ${isOpen ? styles.active : ""}`} key={item.question}>
                  <button
                    type="button"
                    className={styles.question}
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                    aria-expanded={isOpen}
                  >
                    <span className={styles.icon}>
                      <FaQuestionCircle />
                    </span>
                    <span>{item.question}</span>
                    <FaChevronDown className={styles.chevron} />
                  </button>

                  <motion.div
                    className={styles.answer}
                    initial={false}
                    animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                    transition={{ duration: 0.28, ease: "easeInOut" }}
                  >
                    <p>{item.answer}</p>
                  </motion.div>
                </div>
              );
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
