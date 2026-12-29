"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import styles from "./Projects.module.css";
import { img } from "framer-motion/client";

const projects = [
  {
    banner: "/portfolio.png",
    title: "Portfolio Website",
    type: "Personal Website",
    description:
      "A responsive portfolio built with Next.js, Bootstrap, animations, and reusable sections.",
    tools: ["Next.js", "CSS", "Bootstrap"],
    live: "#",
    github: "https://github.com/itspriyanshraj",
  },
  {
    banner: "/calculator.png",
    title: "Calculator App",
    type: "Frontend Design",
    description:
      "A clean calculator landing page with modern spacing, responsive cards, and strong call-to-action sections.",
    tools: ["HTML", "CSS", "JavaScript"],
    live: "#",
    github: "https://github.com/itspriyanshraj",
  },
  {
    banner: "/cafe.png",
    title: "Cafe Website",
    type: "UI Practice",
    description:
      "A focused dashboard interface for practicing cards, tables, navigation, and mobile-friendly layouts.",
    tools: ["React", "CSS", "UI/UX"],
    live: "#",
    github: "https://github.com/itspriyanshraj",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

export default function Projects() {
  return (
    <section id="Projects" className={styles.projects}>
      <div className={styles.container}>
        <motion.div
          className={styles.heading}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ staggerChildren: 0.1 }}>
          <motion.p variants={fadeUp}>Work</motion.p>
          <motion.h2 variants={fadeUp}>
            MY <span>PROJECTS</span>
          </motion.h2>
          <motion.div
            className={styles.titleLine}
            variants={fadeUp}></motion.div>
        </motion.div>

        <div className={styles.grid}>
          {projects.map((project, index) => (
            <motion.article
              className={styles.card}
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              whileHover={{ y: -8 }}>
              <div className={styles.preview}>
              <img src={project.banner} alt={project.title} />
              </div>

              <div className={styles.cardBody}>
                <p className={styles.type}>{project.type}</p>
                <h3>{project.title}</h3>
                <p className={styles.description}>{project.description}</p>

                <div className={styles.tools}>
                  {project.tools.map((tool) => (
                    <span key={tool}>{tool}</span>
                  ))}
                </div>

                <div className={styles.actions}>
                  <Link
                    href={project.live}
                    aria-label={`${project.title} live preview`}>
                    <FaExternalLinkAlt /> Live
                  </Link>
                  <Link
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} GitHub`}>
                    <FaGithub /> Code
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
