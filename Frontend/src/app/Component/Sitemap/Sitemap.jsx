"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  FaBriefcase,
  FaCode,
  FaEnvelope,
  FaGraduationCap,
  FaHome,
  FaQuestionCircle,
  FaRegCompass,
  FaUser,
} from "react-icons/fa";
import styles from "./Sitemap.module.css";

const pageGroups = [
  {
    title: "Start Here",
    intro: "Begin with the main portfolio sections.",
    links: [
      {
        label: "Home",
        href: "/",
        icon: FaHome,
        text: "Hero, overview, projects, FAQ, and contact in one flow.",
      },
      {
        label: "About",
        href: "/about",
        icon: FaUser,
        text: "A quick look at Priyansh, tools, and development journey.",
      },
      {
        label: "Contact",
        href: "/contact",
        icon: FaEnvelope,
        text: "Reach out for project work, collaboration, or questions.",
      },
    ],
  },
  {
    title: "Work & Growth",
    intro: "Explore experience, skills, education, and projects.",
    links: [
      {
        label: "Internship",
        href: "/internship",
        icon: FaBriefcase,
        text: "Training, learning highlights, and real-world practice.",
      },
      {
        label: "Skills",
        href: "/skills",
        icon: FaCode,
        text: "Frontend tools, programming languages, and technologies.",
      },
      {
        label: "Education",
        href: "/education",
        icon: FaGraduationCap,
        text: "Academic path and current institute details.",
      },
      {
        label: "Projects",
        href: "/projects",
        icon: FaRegCompass,
        text: "Portfolio builds, UI practice, and frontend experiments.",
      },
    ],
  },
  {
    title: "Help",
    intro: "Common answers and navigation support.",
    links: [
      {
        label: "FAQ",
        href: "/faq",
        icon: FaQuestionCircle,
        text: "Answers to common questions about services and workflow.",
      },
    ],
  },
];

const routeTrail = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Internship", href: "/internship" },
  { label: "Skills", href: "/skills" },
  { label: "Education", href: "/education" },
  { label: "Projects", href: "/projects" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export default function Sitemap() {
  return (
    <section className={styles.sitemap}>
      <div className={styles.container}>
        <motion.div
          className={styles.heading}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
          transition={{ staggerChildren: 0.1 }}
        >
          <motion.p variants={fadeUp}>Website Guide</motion.p>
          <motion.h2 variants={fadeUp}>
            Explore the <span>Portfolio</span>
          </motion.h2>
          <motion.div className={styles.titleLine} variants={fadeUp}></motion.div>
        </motion.div>

        <div className={styles.routeTrail} aria-label="Sitemap route overview">
          {routeTrail.map((item, index) => (
              <motion.div
                key={item.href}
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.25, delay: index * 0.04 }}
              >
                <Link href={item.href}>{item.label}</Link>
              </motion.div>
          ))}
        </div>

        <div className={styles.grid}>
          {pageGroups.map((group, groupIndex) => (
            <motion.article
              className={styles.group}
              key={group.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.38, delay: groupIndex * 0.08 }}
            >
              <div className={styles.groupHeader}>
                <p>{group.title}</p>
                <span>{group.intro}</span>
              </div>

              <div className={styles.links}>
                {group.links.map((link) => {
                  const Icon = link.icon;

                  return (
                    <Link className={styles.linkCard} href={link.href} key={link.href}>
                      <span className={styles.iconWrap} aria-hidden="true">
                        <Icon />
                      </span>
                      <span>
                        <strong>{link.label}</strong>
                        <small>{link.text}</small>
                      </span>
                    </Link>
                  );
                })}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
